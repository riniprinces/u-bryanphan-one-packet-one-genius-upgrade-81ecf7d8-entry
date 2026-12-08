// One Packet, One Genius Upgrade — make.fun entry.
//
// The program writes exactly one vivid sentence to <OUTPUT_DIR>/entry.txt.
// Deterministic: the sentence is a fixed string constant, so every run
// produces byte-identical output. No input is read, no randomness, no
// network, no files outside this repo are touched.
//
// The upgrade: bloom the seasoning sachet in foaming brown butter with
// slivered garlic — a real, kitchen-plausible trick a chef would respect,
// and well past the obvious egg, cheese or chilli-oil addition.

// Named parts of the single sentence, joined in order.
const TECHNIQUE = "Bloom the seasoning sachet in foaming brown butter";
const AROMATIC = "with slivered garlic until it smells nutty";
const FINISH = "then toss the noodles through so every strand glistens like steakhouse pasta";

const SENTENCE = `${TECHNIQUE} ${AROMATIC}, ${FINISH}.`;

// Gate: the competition requires 1–180 characters, one sentence.
if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error(
    `entry sentence must be 1-180 characters, got ${SENTENCE.length}`,
  );
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE + "\n", "utf8");
