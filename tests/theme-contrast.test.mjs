import assert from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

function lum([r, g, b]) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const blend = (fg, a, bg) => fg.map((v, i) => v * a + bg[i] * (1 - a));
function ratio(fg, bg) {
  const a = lum(fg), b = lum(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test("light theme text pairings meet WCAG AA", () => {
  const ink = hex("#1C1C1E"), dove = hex("#D8D5CF"), cobalt = hex("#10316B"), white = [255, 255, 255];
  assert.ok(ratio(ink, dove) >= 4.5, "ink on dove");
  assert.ok(ratio(blend(ink, 0.75, dove), dove) >= 4.5, "ink/75 muted on dove");
  assert.ok(ratio(blend(ink, 0.7, white), white) >= 4.5, "ink/70 muted on white");
  assert.ok(ratio(cobalt, dove) >= 4.5, "cobalt eyebrow on dove");
  assert.ok(ratio(white, cobalt) >= 4.5, "white on cobalt");
  assert.ok(ratio(blend(white, 0.6, cobalt), cobalt) >= 4.5, "white/60 footer on cobalt");
  assert.ok(ratio(hex("#DC2626"), white) >= 4.5, "red-600 error on white");
  assert.ok(ratio(white, [0, 0, 0]) >= 4.5, "white hero text on black/90 panel over photo");
});

test("dark theme text pairings meet WCAG AA", () => {
  const surfaces = ["#0E1626", "#1B2638", "#1E2A3F", "#0F1A2C"].map(hex);
  for (const bg of surfaces) {
    assert.ok(ratio(hex("#F8FAFC"), bg) >= 4.5, "headings on dark surface");
    assert.ok(ratio(hex("#CBD5E1"), bg) >= 4.5, "muted text on dark surface");
    assert.ok(ratio(hex("#93C5FD"), bg) >= 4.5, "cobalt accents become blue-300 on dark");
    assert.ok(ratio(hex("#FCA5A5"), bg) >= 4.5, "error text becomes red-300 on dark");
  }
  assert.ok(ratio([255, 255, 255], hex("#16407F")) >= 4.5, "white on dark-theme cobalt buttons");
  assert.ok(ratio(blend([255,255,255], 0.6, hex("#16407F")), hex("#16407F")) >= 4.5, "white/60 footer text on dark-theme cobalt");
  assert.ok(ratio(hex("#10316B"), [255, 255, 255]) >= 4.5, "cobalt text on light header/hero buttons");
});

test("no sub-AA ink/60 muted text remains, toggle is wired", () => {
  const files = readdirSync("src/components").map((f) => readFileSync(`src/components/${f}`, "utf8")).join("\n");
  assert.doesNotMatch(files, /text-ink\/60/);
  assert.match(files, /theme-toggle/);
  assert.match(files, /aria-pressed=\{theme === 'dark'\}/);
  assert.match(readFileSync("src/index.css", "utf8"), /\[data-theme='dark'\] body/);
});
