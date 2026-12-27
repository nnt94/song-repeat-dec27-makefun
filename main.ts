// The Song on Repeat in Your Headphones the Longest — make.fun entry program.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, one line, 1-200 characters,
// not only white space. Judge: a real, specific song kept on repeat in
// headphones the longest, plus a concrete replay detail (a lyric, a second,
// a place, a season) only a repeat listener would know, so the line makes
// you hear the song and feel why it never left the loop; instantly relatable,
// honest unadorned voice, no review-speak or hype, compact. Vague praise and
// a bare famous title are not rewarded.
//
// Candidates considered (crowded motifs avoided: generic chorus praise,
// "this song got me through hard times", bare famous title + feeling):
//  1. Arctic Monkeys riff: "Do I Wanna Know?" opening riff looped in a
//     2 a.m. kitchen, air-drumming the pause before the vocal. (v1)
//  2. Radiohead "Creep": the two dead guitar chucks right before the
//     chorus, braced for every time on the night bus, one earbud crackling.
//  3. Fleetwood Mac "Dreams": the bassline arriving under the second verse
//     on a rainy motorway, windows fogged.
//  4. Bon Iver "Skinny Love": the voice cracking on the high note, rewound
//     in a stairwell so nobody hears the singalong.
//  5. Lorde "Ribs": the drop after the quiet bridge, looped through one
//     whole summer of last trains home.
//  6. Kate Bush "Running Up That Hill": the drum pattern starting, replayed
//     on morning runs until the route itself kept the tempo.
//
// v1 reasoning: the opening riff is instantly audible to anyone who knows
// the song, and the 2 a.m. kitchen gives it a place. Weakness to test: an
// opening riff is the moment every casual listener knows too, so it may not
// read as a detail only a repeat listener would carry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "\"Do I Wanna Know?\" — two years of replaying that opening riff in my 2 a.m. kitchen, air-drumming the pause before the vocal every single time.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: length ${text.length} outside 1-200`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the named song, the replayed moment, the place.
  for (const piece of ["Do I Wanna Know?", "opening riff", "2 a.m. kitchen"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/200 characters)`);
