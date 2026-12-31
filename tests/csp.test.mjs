import assert from "node:assert";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

const read = (p) => readFileSync(p, "utf8");

test("CSP headers: external scripts only, no unsafe-inline", () => {
  assert.ok(existsSync("public/_headers"), "public/_headers exists so Vite copies it to dist/");
  const h = read("public/_headers");
  assert.match(h, /script-src 'self' https:\/\/auth\.productbyronee\.me/);
  assert.doesNotMatch(h, /unsafe-inline/);
  assert.match(h, /object-src 'none'/);
  assert.match(h, /frame-ancestors 'none'/);
  // Only the font and stock-photo hosts the page already used are allowed.
  assert.match(h, /style-src 'self' https:\/\/fonts\.googleapis\.com/);
  assert.match(h, /font-src 'self' data: https:\/\/fonts\.gstatic\.com/);
  assert.match(h, /img-src 'self' data: blob: https:\/\/images\.unsplash\.com/);
});

test("theme script is external and pre-paint", () => {
  assert.ok(existsSync("public/theme.js"));
  const html = read("index.html");
  assert.match(html, /<script src="\/theme\.js"><\/script>/);
  assert.ok(html.indexOf("/theme.js") < html.indexOf("/src/main.tsx"), "theme runs before the app");
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/, "no inline script");
  assert.doesNotMatch(html, /\son\w+=/, "no inline event handlers");
  const theme = read("public/theme.js");
  assert.match(theme, /template-construction-company-site:theme/);
  assert.match(theme, /prefers-color-scheme: dark/);
});

test("favicon referenced by index.html exists", () => {
  assert.match(read("index.html"), /href="\/favicon\.svg"/);
  assert.ok(existsSync("public/favicon.svg"));
});
