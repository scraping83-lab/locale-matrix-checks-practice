import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLocale } from "../src/locales.mjs";

const reference = { "nav.pricing": "Pricing" };
const html = '<html lang="en">';
const css = "@media (min-width: 640px) {} @media (min-width: 1024px) {} @media (min-width: 1200px) {}";

test("a complete locale passes on every viewport", () => {
  for (const viewport of ["mobile", "tablet", "desktop"]) {
    assert.deepEqual(validateLocale({ reference, strings: { "nav.pricing": "Preise" }, html, css, locale: "de", viewport }), []);
  }
});

test("missing and empty keys are reported", () => {
  const problems = validateLocale({ reference: { a: "A", b: "B" }, strings: { a: "  " }, html, css, locale: "de", viewport: "mobile" });
  assert.deepEqual(problems, ["de: empty value for a", "de: missing key b"]);
});

test("a missing breakpoint fails the viewport", () => {
  const problems = validateLocale({ reference, strings: { "nav.pricing": "Preise" }, html, css: "@media (min-width: 640px) {}", locale: "de", viewport: "desktop" });
  assert.deepEqual(problems, ["styles.css has no 1200px breakpoint for desktop"]);
});
