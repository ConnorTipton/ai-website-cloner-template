// Generates src/components/icons.tsx from extracted SVGs.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const icons = JSON.parse(await readFile("/tmp/nv-icons.json", "utf8"));
const logoSvg = await readFile(path.join(ROOT, "public/images/Logo-footer.svg"), "utf8");

// HTML svg attr -> JSX attr
function toJsx(s) {
  return s
    .replace(/\bclass=/g, "className=")
    .replace(/\bfill-rule=/g, "fillRule=")
    .replace(/\bclip-rule=/g, "clipRule=")
    .replace(/\bstroke-width=/g, "strokeWidth=")
    .replace(/\bstroke-linecap=/g, "strokeLinecap=")
    .replace(/\bstroke-linejoin=/g, "strokeLinejoin=")
    .replace(/\bstroke-miterlimit=/g, "strokeMiterlimit=")
    .replace(/\bfill-opacity=/g, "fillOpacity=")
    .replace(/\bstroke-opacity=/g, "strokeOpacity=")
    .replace(/currentcolor/g, "currentColor")
    .replace(/\bxmlns:xlink="[^"]*"/g, "")
    .replace(/\bxlink:href=/g, "xlinkHref=");
}

// extract viewBox + inner content from an <svg> string, rewrap with spread props
function makeComponent(name, svg) {
  const viewBox = (svg.match(/viewBox="([^"]*)"/) || [])[1] || "0 0 24 24";
  let inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  // strip <title> for action icons (keep accessibility via aria on usage)
  inner = inner.replace(/<title>[\s\S]*?<\/title>/g, "");
  inner = toJsx(inner).trim();
  return `export function ${name}(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      ${inner}
    </svg>
  );
}`;
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const parts = [`import * as React from "react";

// Auto-generated from the NV Gallery site via scripts/gen-icons.mjs.
// SVG icons use currentColor so they inherit text color.
`];

// Header / utility icons
const nameMap = {
  search: "SearchIcon",
  wishlist: "WishlistIcon",
  account: "AccountIcon",
  cart: "CartIcon",
  chevronRight: "ChevronRightIcon",
};
for (const [key, comp] of Object.entries(nameMap)) {
  if (icons.icons[key]) parts.push(makeComponent(comp, icons.icons[key]));
}

// Hamburger (extracted separately / fallback)
parts.push(`export function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 15H21" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}`);

// Chevrons left/right for carousels
parts.push(`export function ArrowLeftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path d="M11 5L7 9L11 13" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}`);
parts.push(`export function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path d="M7 5L11 9L7 13" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}`);

// Value-bar icons
for (const [key, svg] of Object.entries(icons.valueIcons || {})) {
  const idx = key.replace("value", "");
  parts.push(makeComponent(`Value${idx}Icon`, svg));
}

// Social icons
for (const [key, svg] of Object.entries(icons.socials || {})) {
  parts.push(makeComponent(`${cap(key)}Icon`, svg));
}

// Logo wordmark
parts.push(makeComponent("LogoWordmark", logoSvg));

await writeFile(path.join(ROOT, "src/components/icons.tsx"), parts.join("\n\n") + "\n");
console.log("Wrote src/components/icons.tsx with components:");
console.log([...Object.values(nameMap), "MenuIcon", "ArrowLeftIcon", "ArrowRightIcon",
  ...Object.keys(icons.valueIcons || {}).map(k => `Value${k.replace("value","")}Icon`),
  ...Object.keys(icons.socials || {}).map(cap).map(s => s + "Icon"),
  "LogoWordmark"].join(", "));
