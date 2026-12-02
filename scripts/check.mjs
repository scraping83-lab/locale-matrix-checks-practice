// Validates one locale for one viewport: every key of the reference locale is present and non-empty,
// the page markup references the locale's strings, and the stylesheet has a breakpoint for the viewport.
import { readFileSync } from "node:fs";
import { validateLocale } from "../src/locales.mjs";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const locale = args.locale;
const viewport = args.viewport;

const reference = JSON.parse(readFileSync(new URL("../locales/en.json", import.meta.url), "utf8"));
const strings = JSON.parse(readFileSync(new URL(`../locales/${locale}.json`, import.meta.url), "utf8"));
const html = readFileSync(new URL("../src/index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

const problems = validateLocale({ reference, strings, html, css, locale, viewport });
if (problems.length) {
  for (const problem of problems) console.error(`- ${problem}`);
  console.error(`${locale}/${viewport}: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`${locale}/${viewport}: ok (${Object.keys(strings).length} strings)`);
