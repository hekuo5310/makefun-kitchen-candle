// Kitchen Candle: An Inspired-by Mahogany Teakwood Recipe — make.fun draft (prebuilt, not submitted).
// Writes the entry to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  "Mahogany Teakwood-inspired kitchen candle (original blend from the public notes, not the proprietary formula)",
  "Makes one ~220 ml jar. Weigh: 200 g soy wax; 16 g fragrance (8% load) = mahogany 6 g + black teakwood 5 g + dark oak 3 g + frosted lavender 2 g, all candle-safe oils. Wick: CD-14 cotton wick, centered and stuck to the jar base.",
  "1) Melt wax in a double boiler to 70°C; never heat over direct flame. 2) Cool to 60°C, add fragrance, stir gently 2 minutes. 3) Pour slowly at ~55°C into the warmed jar; center the wick with a clip. 4) Cool undisturbed 24 hours, then cure 7–14 days before first burn for best scent throw.",
  "Safety: trim wick to 5 mm before each burn, burn max 4 hours, never leave unattended or near drafts/curtains."
];
const entry = lines.join('\n').trim();

if ([...entry].length > 1000) throw new Error('entry exceeds 1000 chars');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
