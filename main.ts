// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// The program writes exactly one line — the excuse — to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. No trailing newline, so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original excuse: deadpan, absurd, and grounded in one small true
// detail (the overnight firmware update) — the kind of thing a person
// would actually say to get out of a meeting.
const EXCUSE =
  "Sorry — my smart lock updated overnight and now it only opens for my neighbour, so I'm locked out until it changes its mind.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
