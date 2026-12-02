// The rules behind scripts/check.mjs, kept here so they can be unit tested.
const VIEWPORT_BREAKPOINTS = { mobile: "640px", tablet: "1024px", desktop: "1200px" };

export function validateLocale({ reference, strings, html, css, locale, viewport }) {
  const problems = [];
  for (const key of Object.keys(reference)) {
    if (!(key in strings)) problems.push(`${locale}: missing key ${key}`);
    else if (!strings[key].trim()) problems.push(`${locale}: empty value for ${key}`);
  }
  for (const key of Object.keys(strings)) {
    if (!(key in reference)) problems.push(`${locale}: extra key ${key}`);
  }
  if (!html.includes(`lang="${locale}"`) && locale === "en") problems.push("index.html must declare lang=\"en\"");
  const breakpoint = VIEWPORT_BREAKPOINTS[viewport];
  if (!css.includes(breakpoint)) problems.push(`styles.css has no ${breakpoint} breakpoint for ${viewport}`);
  return problems;
}
