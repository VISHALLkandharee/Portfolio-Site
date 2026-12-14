// Prints the /resume page to public/assets/Vishal-Kumar-Resume.pdf.
//
//   npm run build && npm run start      (leave it running)
//   npm run resume:pdf                  (in a second terminal)
//
// RESUME_URL overrides the page to print, CHROME_PATH the browser to use.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "assets", "Vishal-Kumar-Resume.pdf");
const url = process.env.RESUME_URL ?? "http://localhost:3000/resume";

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
]
  .filter(Boolean)
  .find((p) => existsSync(p));

if (!chrome) {
  console.error("Could not find Chrome. Set CHROME_PATH to its executable.");
  process.exit(1);
}

const response = await fetch(url).catch(() => null);
if (!response?.ok) {
  console.error(`Could not load ${url}. Start the site first with npm run start.`);
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), "resume-"));
try {
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      `--user-data-dir=${profile}`,
      "--no-pdf-header-footer",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${out}`,
      url,
    ],
    { stdio: "ignore", timeout: 60_000 },
  );
} finally {
  rmSync(profile, { recursive: true, force: true });
}

console.log(`wrote ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
