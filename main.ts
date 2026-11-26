// Funniest Forecast for a City That Isn't — one-line entry generator.
// Writes the forecast line to /output/entry.txt (override with
// MAKEFUN_OUTPUT_DIR). Node 22 stdlib only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a flat official forecast for the invented city Port
// Soggybottom, broken by the clouds taking a lunch break.
const ENTRY =
  "Port Soggybottom: 14°C, drizzle, 80% chance of rain; the other 20% is the clouds' lunch break.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
