// makefun-news-image-20261204-01
// Entry program for the make.fun bounty "Sum up 4 December's world news
// in one image" (news-image-20261204).
//
// The entry image is a newspaper-style front page ("THE WORLD TODAY")
// drawn fresh for Friday 4 December 2026: the US Senate grilling of
// Nvidia chief Jensen Huang, the strongest El Nino on record, Nepal
// declaring 3,915 missing flood victims dead, the Gaza peace force
// deployment, India's women's-quota bills, the magnitude 5.5 quake in
// Turkey, plus an "Also today" strip of eight more stories from the day.
//
// The page is rendered from page.html (see that file for the layout and
// the original drawn SVG artwork) into entry.png, a 1024x1024 PNG.
// This program simply copies that finished image to the output
// directory the grader provides, so both runs write identical bytes.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
console.log("wrote entry.png to " + outDir);
