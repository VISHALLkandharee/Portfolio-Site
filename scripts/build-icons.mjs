// Builds favicon.ico and apple-icon.png from src/app/icon.svg.
//   node scripts/build-icons.mjs
// Next.js serves all three from src/app automatically.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const app = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "app");
const svg = readFileSync(join(app, "icon.svg"));

// iOS rounds the corners itself, so the touch icon is a full-bleed square.
const square = Buffer.from(svg.toString().replace('rx="7"', 'rx="0"'));
await sharp(square, { density: 1200 }).resize(180, 180).png().toFile(join(app, "apple-icon.png"));

// An .ico file is a small directory of images. Modern browsers accept PNG
// entries, so this writes the 16 and 32 pixel versions as PNGs.
const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map((size) => sharp(svg, { density: 1200 }).resize(size, size).png().toBuffer()),
);

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);

let offset = 6 + 16 * sizes.length;
const entries = sizes.map((size, i) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size, 0); // width
  entry.writeUInt8(size, 1); // height
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngs[i].length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return entry;
});

writeFileSync(join(app, "favicon.ico"), Buffer.concat([header, ...entries, ...pngs]));
console.log("wrote src/app/favicon.ico and src/app/apple-icon.png");
