// Downloads all assets for the NV Gallery clone into public/.
// Usage: node scripts/download-assets.mjs
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMG_DIR = path.join(ROOT, "public/images");
const COMMUNITY_DIR = path.join(ROOT, "public/images/community");
const VIDEO_DIR = path.join(ROOT, "public/videos");
const FONT_DIR = path.join(ROOT, "public/fonts");
const SEO_DIR = path.join(ROOT, "public/seo");

for (const d of [IMG_DIR, COMMUNITY_DIR, VIDEO_DIR, FONT_DIR, SEO_DIR]) {
  await mkdir(d, { recursive: true });
}

const manifest = JSON.parse(await readFile("/tmp/nv-assets.json", "utf8"));

// width override per filename keyword (Shopify CDN supports ?width=)
function widthFor(filename) {
  if (filename.includes("Slider_Soldes")) return 2048;
  if (filename.startsWith("Categories_")) return 1100;
  if (filename.includes("three-up") || filename.includes("Besoin") || filename.includes("Adobe_Express")) return 900;
  return 1000;
}

function nameFromUrl(u) {
  return decodeURIComponent(u.split("?")[0].split("/").pop());
}

const tasks = [];

// Shopify images (skip the footer logo svg + favicon handled separately)
for (const url of manifest.shopify) {
  const name = nameFromUrl(url);
  if (name.endsWith(".svg")) {
    tasks.push({ url, out: path.join(IMG_DIR, name) });
    continue;
  }
  const w = widthFor(name);
  tasks.push({ url: `${url}?width=${w}`, out: path.join(IMG_DIR, name) });
}

// Flowbox community photos -> deterministic names community-1..n.webp
manifest.flowbox.forEach((url, i) => {
  tasks.push({ url, out: path.join(COMMUNITY_DIR, `community-${i + 1}.webp`) });
});

// Videos
manifest.videos.forEach((url) => {
  const name = nameFromUrl(url);
  tasks.push({ url, out: path.join(VIDEO_DIR, name) });
});

// Fonts
const FONTS = [
  "https://www.nvgallery.com/cdn/shop/t/8/assets/Atacama-ExtraCondensed.woff2?v=112819219535180539861752247613",
  "https://www.nvgallery.com/cdn/shop/t/8/assets/Atacama-ExtraCondContrast.woff2?v=103530917725928808711752247611",
];
for (const url of FONTS) {
  tasks.push({ url, out: path.join(FONT_DIR, nameFromUrl(url)) });
}

// Favicon / app icon
tasks.push({
  url: "https://www.nvgallery.com/cdn/shop/files/Logo_Mono_Icon_600x600-brown.png?crop=center&height=512&width=512&v=1777975482",
  out: path.join(SEO_DIR, "icon.png"),
});

async function download({ url, out }) {
  if (existsSync(out)) return { out, status: "exists" };
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) return { out, status: `HTTP ${res.status}` };
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(out, buf);
    return { out, status: `ok ${(buf.length / 1024).toFixed(0)}kb` };
  } catch (e) {
    return { out, status: `ERR ${e.message}` };
  }
}

// batched parallel (5 at a time)
const results = [];
for (let i = 0; i < tasks.length; i += 5) {
  const batch = tasks.slice(i, i + 5);
  const r = await Promise.all(batch.map(download));
  results.push(...r);
  r.forEach((x) => console.log(`${x.status.padEnd(12)} ${path.relative(ROOT, x.out)}`));
}

const failed = results.filter((r) => !r.status.startsWith("ok") && r.status !== "exists");
console.log(`\nDone. ${results.length} assets, ${failed.length} failed.`);
if (failed.length) console.log("FAILED:", failed.map((f) => path.basename(f.out)).join(", "));
