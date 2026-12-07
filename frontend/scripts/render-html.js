const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const { prerenderPaths } = require("./routes");

const root = path.join(__dirname, "..");
const buildDir = path.join(root, "build");
const FALLBACK = "Apollo Builders | Renovations & Custom Homes, Melbourne VIC";

function outputFile(urlPath) {
  if (urlPath === "/") return path.join(buildDir, "index.html");
  return path.join(buildDir, ...urlPath.split("/").filter(Boolean), "index.html");
}

function titleText(html) {
  const match = html.match(/<title>([^<]*)<\/title>/i);
  return match ? match[1].replace(/&amp;/g, "&").trim() : "";
}

async function bundle() {
  const outfile = path.join(root, "node_modules", ".cache", "apollo-ssr.cjs");
  fs.mkdirSync(path.dirname(outfile), { recursive: true });
  await esbuild.build({
    entryPoints: [path.join(__dirname, "ssr-entry.jsx")],
    bundle: true,
    platform: "node",
    format: "cjs",
    jsx: "automatic",
    outfile,
    alias: { "@": path.join(root, "src") },
    loader: {
      ".js": "jsx",
      ".css": "empty",
      ".png": "empty",
      ".jpg": "empty",
      ".jpeg": "empty",
      ".webp": "empty",
      ".svg": "empty",
      ".gif": "empty",
    },
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.PUBLIC_URL": '""',
    },
    logLevel: "warning",
  });
  return require(outfile);
}

function stripFallback(template) {
  return template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/\s*<meta\b[^>]*data-apollo-fallback[^>]*\/?>/g, "")
    .replace(/\s*<link\b[^>]*data-apollo-fallback[^>]*\/?>/g, "")
    .replace(/\s*<script\b[^>]*data-apollo-fallback[\s\S]*?<\/script>/g, "");
}

function applyHelmet(template, body) {
  const marker = body.indexOf('<div class="App');
  if (marker < 0) {
    throw new Error("Rendered page did not include the app markup");
  }
  const head = body.slice(0, marker);
  const app = body.slice(marker);
  let html = stripFallback(template);
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${app}</div>`);
  html = html.replace("</head>", `${head}</head>`);
  return html;
}

async function main() {
  const templatePath = path.join(buildDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("build/index.html is missing. Run the CRA build first.");
  }
  const template = fs.readFileSync(templatePath, "utf8");
  if (!template.includes('<div id="root"></div>')) {
    throw new Error("build/index.html root is not empty. Run the client build before rendering routes.");
  }
  const { renderRoute } = await bundle();
  const paths = prerenderPaths();
  for (const urlPath of paths) {
    const { html: body } = await renderRoute(urlPath);
    const page = applyHelmet(template, body);
    const title = titleText(page);
    if (!title || page.includes("data-apollo-fallback")) {
      throw new Error(`Fallback shell left in ${urlPath}`);
    }
    if (urlPath !== "/" && title === FALLBACK) {
      throw new Error(`Fallback title left on ${urlPath}`);
    }
    if (!page.includes("<h1")) {
      throw new Error(`No H1 rendered for ${urlPath}`);
    }
    const file = outputFile(urlPath);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, page);
    console.log("rendered", urlPath, title);
  }
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : error);
  process.exit(1);
});
