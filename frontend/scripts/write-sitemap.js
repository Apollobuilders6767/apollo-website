const fs = require("fs");
const path = require("path");
const { indexablePaths } = require("./routes");

const LASTMOD = "2026-12-06";
const origin = "https://www.apollobuilders.com.au";

const urls = indexablePaths();
const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (urlPath) =>
      `  <url><loc>${origin}${urlPath}</loc><lastmod>${LASTMOD}</lastmod></url>`
  ),
  "</urlset>",
  "",
].join("\n");

const target = path.join(__dirname, "..", "public", "sitemap.xml");
fs.writeFileSync(target, body);
console.log(`sitemap: ${urls.length} urls -> ${target}`);
