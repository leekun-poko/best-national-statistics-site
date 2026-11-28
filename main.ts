// JAPAN IN NUMBERS — a national statistics site for Japan, handed in as a static site.
//
// The site itself lives in app/ as plain static files (index.html, style.css and ES modules).
// It loads nothing over the network: every figure is held in app/data.js with the official
// survey it came from, and every chart is drawn as inline SVG by app/charts.js.
//
// This program is the entry point the grader runs. It:
//   1. sanity-checks the site before anything is handed in (the pages and files the brief
//      promises must actually be there, and the screenshots must be real renders in the
//      size limits), so a broken or empty entry fails loudly here instead of at judging;
//   2. copies app/ and screenshots/ into the output directory;
//   3. writes dossier.json with the vendored make.fun library, byte for byte the way the
//      scorer's own copy writes it (vendor/makefun-frontend.ts is left exactly as shipped).
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site itself with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- Step 1: check the entry is whole before copying anything. -------------------------
// The brief promises a working site with real figures, pages reached by links, and 3 or 4
// screenshots of it running. These checks mirror that promise in the cheapest possible way:
// presence and size, not taste. Taste is what the screenshots are for.

const requiredAppFiles = ['index.html', 'style.css', 'data.js', 'charts.js', 'views.js', 'main.js'];
for (const name of requiredAppFiles) {
  const file = join(here, 'app', name);
  if (!existsSync(file) || statSync(file).size === 0) {
    throw new Error(`app/${name} is missing or empty — the site would arrive broken`);
  }
}

const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(?:jpe?g|png)$/i.test(name)).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 renders of the site, found ${shots.length}`);
}
for (const name of shots) {
  const size = statSync(join(shotsDir, name)).size;
  if (size === 0 || size > 262144) {
    throw new Error(`screenshots/${name} is ${size} bytes — outside the 1..262144 byte limit`);
  }
}

// --- Step 2: copy the site and its screenshots to the output directory. ----------------

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// --- Step 3: write the dossier the judge reads. ----------------------------------------
// The caps below are the scorer's own (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files and directories in app/ or 16 MiB of app files).

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`handed in: ${shots.length} screenshots, app/ copied, dossier.json written`);
