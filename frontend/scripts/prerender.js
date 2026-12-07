const fs = require("fs");
const http = require("http");
const path = require("path");
const { prerenderPaths } = require("./routes");

const buildDir = path.join(__dirname, "..", "build");
const spaShell = path.join("/tmp", "apollo-spa-index.html");

function contentType(filePath) {
  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".txt": "text/plain",
    ".xml": "application/xml",
    ".map": "application/json",
  };
  return types[path.extname(filePath)] || "application/octet-stream";
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split("?")[0]);
      const relative = urlPath.replace(/^\/+/, "");
      let filePath = path.join(buildDir, relative);
      if (urlPath.endsWith("/")) filePath = path.join(filePath, "index.html");
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = spaShell;
      }
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end("not found");
          return;
        }
        res.writeHead(200, { "Content-Type": contentType(filePath) });
        res.end(data);
      });
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

function outputFile(urlPath) {
  if (urlPath === "/") return path.join(buildDir, "index.html");
  const parts = urlPath.split("/").filter(Boolean);
  return path.join(buildDir, ...parts, "index.html");
}

async function launchWith(puppeteer, executablePath, extraArgs) {
  console.log("chrome", executablePath);
  return puppeteer.launch({
    headless: true,
    executablePath,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu", ...(extraArgs || [])],
  });
}

async function launchBrowser() {
  if (process.env.VERCEL) {
    try {
      const chromium = require("@sparticuz/chromium");
      const puppeteer = require("puppeteer-core");
      chromium.setGraphicsMode = false;
      return await launchWith(puppeteer, await chromium.executablePath(), chromium.args);
    } catch (error) {
      console.error("serverless chrome failed:", error && error.message ? error.message : error);
    }
  }

  const puppeteer = require("puppeteer");
  const system = ["/usr/local/bin/google-chrome", "/usr/bin/google-chrome"].find((candidate) =>
    fs.existsSync(candidate)
  );
  return launchWith(puppeteer, system || puppeteer.executablePath());
}

async function capture(page, origin, urlPath, { requireCanonical = true } = {}) {
  await page.goto(origin + urlPath, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForFunction(
    (mustHaveCanonical) => {
      const h1 = document.querySelector("h1");
      const text = h1 ? (h1.textContent || "").replace(/\s+/g, " ").trim() : "";
      const canonical = document.querySelector('link[rel="canonical"]');
      return (document.title || "").length > 8 && text.length > 0 && (!mustHaveCanonical || !!canonical);
    },
    { timeout: 30000 },
    requireCanonical
  );
  await page.evaluate((path) => {
    if (path !== "/") {
      const hero = document.getElementById("static-hero");
      if (hero) hero.remove();
    }
    const injected = document.querySelectorAll(
      [
        'script[src*="googletagmanager"]',
        'script[src*="google-analytics"]',
        'script[src*="googleadservices"]',
        'script[src*="doubleclick"]',
        'script[src*="facebook.net"]',
        'script[src*="facebook.com"]',
        'script[src*="emergent.sh"]',
        'script[src*="posthog"]',
      ].join(",")
    );
    injected.forEach((node) => node.remove());
  }, urlPath);
  return page.content();
}

async function main() {
  if (!fs.existsSync(path.join(buildDir, "index.html"))) {
    throw new Error("build/index.html is missing. Run the CRA build first.");
  }
  fs.copyFileSync(path.join(buildDir, "index.html"), spaShell);
  const server = await startServer();
  const { port } = server.address();
  const origin = `http://127.0.0.1:${port}`;
  const browser = await launchBrowser();
  const paths = process.env.PRERENDER_ONLY
    ? process.env.PRERENDER_ONLY.split(",").map((path) => path.trim())
    : prerenderPaths();
  const failures = [];

  try {
    const concurrency = process.env.VERCEL ? 1 : 2;
    for (let i = 0; i < paths.length; i += concurrency) {
      const batch = paths.slice(i, i + concurrency);
      await Promise.all(
        batch.map(async (urlPath) => {
          const page = await browser.newPage();
          await page.setRequestInterception(true);
          page.on("request", (request) => {
            const url = request.url();
            if (/googletagmanager|google-analytics|googleadservices|doubleclick|facebook|connect\.facebook|posthog|emergent\.sh|fonts\.googleapis|fonts\.gstatic/.test(url)) {
              request.abort();
              return;
            }
            request.continue();
          });
          try {
            const html = await capture(page, origin, urlPath);
            const file = outputFile(urlPath);
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, html);
            console.log("prerendered", urlPath);
          } catch (error) {
            failures.push(`${urlPath}: ${error.message}`);
            console.error("failed", urlPath, error.message);
          } finally {
            await page.close();
          }
        })
      );
    }

    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on("request", (request) => {
      const url = request.url();
      if (/googletagmanager|google-analytics|facebook|posthog|emergent\.sh/.test(url)) {
        request.abort();
        return;
      }
      request.continue();
    });
    const notFound = await capture(page, origin, "/this-page-does-not-exist/", {
      requireCanonical: false,
    });
    fs.writeFileSync(path.join(buildDir, "404.html"), notFound);
    await page.close();
    console.log("prerendered 404.html");
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length) {
    console.error(failures.join("\n"));
    console.error("prerender incomplete; publishing the app shell for missing routes");
  }
  publishShells(paths);
  console.log(`prerendered ${paths.length} routes`);
}

function publishShells(paths) {
  const shellPath = path.join(buildDir, "index.html");
  if (!fs.existsSync(shellPath)) return;
  const shell = fs.readFileSync(shellPath, "utf8");
  for (const urlPath of paths) {
    if (urlPath === "/") continue;
    const file = outputFile(urlPath);
    if (!fs.existsSync(file)) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, shell);
      console.log("shell", urlPath);
    }
  }
}

main().catch((error) => {
  console.error("prerender skipped:", error && error.stack ? error.stack : error);
  try {
    publishShells(require("./routes").prerenderPaths());
  } catch (shellError) {
    console.error("shell publish failed:", shellError && shellError.message ? shellError.message : shellError);
  }
  process.exit(0);
});
