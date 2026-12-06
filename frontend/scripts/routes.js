const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "src");

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function keysOfObject(source) {
  return [...source.matchAll(/^\s{2}(?:"([^"]+)"|([a-z0-9-]+))\s*:/gm)].map(
    (match) => match[1] || match[2]
  );
}

function suburbSlugs() {
  const seo = read("lib/seoContent.js");
  const suburbBlock = seo.split("export const resourceArticles")[0];
  const extra = read("lib/suburbAdditions.js");
  const extraBlock = extra.split("export const suburbAdditions")[1] || extra;
  const extraKeys = keysOfObject(extraBlock.split("export const suburbSlugs")[0]);
  return [...new Set([...keysOfObject(suburbBlock), ...extraKeys])];
}

function resourceSlugs() {
  const seo = read("lib/seoContent.js");
  const block = seo.split("export const resourceArticles")[1] || "";
  return [...block.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
}

function blogSlugs() {
  const posts = read("lib/blogPosts.js");
  return [...posts.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
}

function projectSlugs() {
  const data = read("lib/data.js").split("export const services")[0];
  return [...data.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
}

const staticPages = [
  "/",
  "/about-us/",
  "/services/",
  "/new-home-builds/",
  "/bathroom-renovations/",
  "/kitchen-renovations/",
  "/contact-us/",
  "/our-projects/",
  "/privacy-policy/",
  "/cookie-policy/",
  "/terms-of-use/",
  "/builders-clayton/",
  "/melbourne-home-builders/",
  "/home-renovations-melbourne/",
  "/house-extensions-melbourne/",
  "/custom-home-builders-melbourne/",
  "/new-home-builders-melbourne/",
  "/knock-down-rebuild-melbourne/",
  "/design-build-melbourne/",
  "/second-storey-extensions-melbourne/",
  "/outdoor-living-melbourne/",
  "/our-building-process/",
  "/suburbs/",
  "/blog/",
  "/faq/",
];

const noindexPages = [
  "/kitchen-renovation-landing/",
  "/renovation-quote/",
  "/consult/",
  "/burnt-by-builders/",
  "/thank-you/",
  "/thanks/",
];

function indexablePaths() {
  const suburbs = suburbSlugs().map((slug) => `/suburbs/${slug}/`);
  const projects = projectSlugs().map((slug) => `/our-projects/${slug}/`);
  const posts = [...new Set([...blogSlugs(), ...resourceSlugs()])].map(
    (slug) => `/blog/${slug}/`
  );
  return [...staticPages, ...suburbs, ...projects, ...posts];
}

function prerenderPaths() {
  return [...indexablePaths(), ...noindexPages];
}

module.exports = {
  indexablePaths,
  prerenderPaths,
  noindexPages,
};
