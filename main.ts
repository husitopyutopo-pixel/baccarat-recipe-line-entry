// Baccarat Rouge 540 home recipe entry (program/v1, Node 22 type-stripping).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters, not
// only whitespace; this program checks that range and the non-blank rule
// itself before exiting, and verifies the written file round-trips.
// Determinism: the recipe text is a fixed constant, with no randomness, no
// clock reads, no network and no environment input, so every run writes
// byte-identical output; the blend proportions (40 drops = 2 ml concentrate
// plus 8 ml alcohol = 10 ml at 20%) are fixed and add up on every run.
// Originality: an original inspired-by blend composed for this entry from
// the competition's published notes only, not a copy of any formula.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = [
  "BACCARAT ROUGE 540 AT HOME: AN INSPIRED-BY RECIPE",
  "",
  "You need: perfumer's alcohol, a 10 ml spray bottle, and materials from a DIY perfumery supplier: ambroxan, amberwood, fir balsam, cedarwood, jasmine absolute, ethyl maltol, oakmoss absolute, plus grocery saffron.",
  "",
  "Blend in this order, stirring after each addition (40 drops = 2 ml): ambroxan 10% solution 10 drops, amberwood 8, fir balsam 4, cedarwood 4, jasmine absolute 4, saffron tincture 4, ethyl maltol 10% solution 4, oakmoss absolute 10% solution 2. Ambroxan stands in for the ambergris heart note. Steep a pinch of saffron in 5 ml alcohol for two weeks and strain for the tincture.",
  "",
  "Dilute: add 8 ml perfumer's alcohol to the 2 ml blend for 10 ml at 20% strength. Macerate 21 days somewhere cool and dark, shaking every 3 days.",
  "",
  "Wear: patch-test first; 1-2 sprays on pulse points. Store sealed, away from heat and light; use within 12 months. It has settled when the alcohol edge softens and it smells warm and woody on a test strip.",
  "",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== RECIPE) {
  throw new Error("round-trip verification failed");
}
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error("gate check failed: length out of range");
}
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
