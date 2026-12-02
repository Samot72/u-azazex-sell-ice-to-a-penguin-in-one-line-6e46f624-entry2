import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line that sells ice to a penguin: his ice is free scenery,
// so the pitch sells shape, service, and status instead of cold.
const LINE =
  "Penguin, your ice is just scenery; mine comes cubed for your fish, polished into a chick-slide, and stacked as a throne that finally makes you taller than the seals.";

function main(): void {
  // The scorer only accepts 1..199 characters, so fail loudly instead
  // of ever writing an over-long pitch.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`pitch line must be 1..199 characters, got ${LINE.length}`);
  }
  const out = "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE + "\n", "utf8");
  console.log(LINE);
  console.error(`wrote ${LINE.length} characters to ${out}`);
}

main();
