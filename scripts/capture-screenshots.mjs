// Captures fresh screenshots of the live projects with headless Chrome and
// saves them as WebP next to the project data.
//
//   npm run shots
//   CHROME_PATH="/path/to/chrome" npm run shots   (if Chrome is elsewhere)
//
// Each shot is a 1440x900 viewport at 2x, optionally starting `offsetY`
// CSS pixels down the page, so it always frames the same part of the app.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "src", "content", "shots");

const shots = [
  { name: "taskflow", url: "https://taskflow.vishallkumar.com/", offsetY: 96 },
  { name: "routemaster", url: "https://routemaster.vishallkumar.com/", offsetY: 0 },
  // Keeps a live socket open, so virtual time never settles: wait in real time.
  { name: "saaspulse", url: "https://saas-pulse.vishallkumar.com/", offsetY: 0, realTimeMs: 9000 },
];

const WIDTH = 1440;
const HEIGHT = 900;
const SCALE = 2;

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error("Could not find Chrome. Set CHROME_PATH to its executable.");
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), "shots-"));

function capture(shot, file) {
  const wait = shot.realTimeMs
    ? [`--timeout=${shot.realTimeMs}`]
    : ["--run-all-compositor-stages-before-draw", "--virtual-time-budget=25000"];
  try {
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-first-run",
        `--user-data-dir=${profile}`,
        `--window-size=${WIDTH},${HEIGHT + shot.offsetY}`,
        `--force-device-scale-factor=${SCALE}`,
        ...wait,
        `--screenshot=${file}`,
        shot.url,
      ],
      { stdio: "ignore", timeout: 60_000 },
    );
  } catch (error) {
    console.log(`${shot.name}: Chrome did not finish (${error.code ?? error.message})`);
  }
}

// Sites with entrance animations sometimes get captured before anything has
// faded in. A frame with almost no variation in any channel is a blank one.
async function looksBlank(file) {
  if (!existsSync(file)) return true;
  const { channels } = await sharp(file).stats();
  return channels.every((c) => c.stdev < 6);
}

try {
  for (const shot of shots) {
    const raw = join(profile, `${shot.name}.png`);
    let attempt = 1;
    capture(shot, raw);
    while ((await looksBlank(raw)) && attempt < 5) {
      attempt += 1;
      console.log(`${shot.name}: blank frame, retrying (${attempt}/5)`);
      capture(shot, raw);
    }
    if (await looksBlank(raw)) {
      console.error(`${shot.name}: still blank after 5 tries, keeping the previous image`);
      continue;
    }

    const out = join(outDir, `${shot.name}.webp`);
    await sharp(raw)
      .extract({ left: 0, top: shot.offsetY * SCALE, width: WIDTH * SCALE, height: HEIGHT * SCALE })
      .resize({ width: 2400 })
      .webp({ quality: 82, effort: 6 })
      .toFile(out);
    console.log(`saved ${out}`);
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
