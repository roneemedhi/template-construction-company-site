import assert from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

// This template has no numeric inputs and does no arithmetic on user
// input, so the usual 0..1,000,000 numeric clamp does not apply here.
// The phone field is type="tel" (a contact detail, never parsed as a
// number). What does apply: every free-text field is length-bounded so
// pasted extremes cannot break the layout, and nothing can render
// NaN or Infinity.
const components = readdirSync("src/components")
  .map((f) => readFileSync(`src/components/${f}`, "utf8")).join("\n");

test("no numeric inputs, so no numeric clamp is needed", () => {
  assert.doesNotMatch(components, /type="number"/);
  assert.doesNotMatch(components, /parseFloat|Number\(/);
});

test("contact fields are length-bounded with autocomplete", () => {
  for (const bound of ["maxLength={100}", "maxLength={254}", "maxLength={30}", "maxLength={2000}"]) {
    assert.ok(components.includes(bound), `missing ${bound}`);
  }
  assert.match(components, /autoComplete="email"/);
  assert.match(components, /aria-invalid/);
});

test("touch targets are at least 44px in the changed components", () => {
  assert.doesNotMatch(components, /h-10 w-10/, "lightbox close was 40px");
  assert.match(components, /min-h-\[44px\]/);
  assert.match(components, /min-h-\[48px\]/);
});
