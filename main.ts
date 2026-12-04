// Sell a Comb to a Bald Man in One Line — make.fun entry (program/v1).
//
// One sales line, at most 199 characters, written to /output/entry.txt.
// It must name the thing and give a price, a reason or a nudge, with
// the humour coming from the mismatch. The judge weighs conviction
// first, then comic timing, then originality, then economy of words.
//
// The pitch: "Only $5: this comb polishes your shine into a mirror
// finish — buy one, get the reflection free." The price is named up
// front ($5), the reason reframes the bald head as the product's best
// feature (a shine worth polishing), and the nudge — a free reflection
// — sells the customer something he already owns. The mismatch does
// the joking; the pitch never winks at it. The free reflection is the
// oldest sales trick in the book — buy one, get one free — aimed at
// the one thing the customer cannot lose.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Only $5: this comb polishes your shine into a mirror finish — buy one, get the reflection free.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
