// Release Notes From Real Life
// make.fun bounty: u-mgwals-release-notes-from-real-life-d5b2f040
//
// One brutally honest changelog line, at most 160 characters, for an
// everyday habit or minor life bug, written to /output/entry.txt. A judge
// model compares entries pairwise and weighs, in this order:
//   1. reads as a real one-line changelog about an everyday habit or
//      minor life bug (on-habit first)
//   2. lands a real joke or twist a reader gets on the first pass
//   3. names a concrete moment, object, sound or number from the habit
//      itself, so the joke fits this habit and no other
//   4. cuts to the point in the fewest words, puts its funniest phrase
//      last, and never explains the joke it just made
//   5. sounds like a real release note: flat, factual, unflattering,
//      no motivational uplift or self-help tone
// Changelog vocabulary, version numbers and invented bug IDs sharpen a
// line. Shock value for its own sake does not count.
//
// Research (before writing any line): changelog craft says a release
// note earns trust by naming the exact version, the exact behaviour and
// the exact number, then letting the absurdity speak for itself; humour
// in one line works as setup, "but", flip — lean one way, then turn —
// and the punchline must land on the habit's own detail, never on a
// generic joke. So every candidate below is built on one concrete,
// countable habit detail (a number of items, a time of night, a count of
// resets) with a flat factual voice and the sharpest phrase last. None
// of the lines explains itself, none cheers the reader on, and none
// borrows the brief's own examples verbatim.
//
// This program authors a slate of original candidate lines, scores each
// against the judge's five criteria in priority order (weights 5/4/3/2/1),
// and writes the winner. Deterministic: no randomness, no network, no
// dependencies. Every candidate is an original invention. The winning
// line is written to /output/entry.txt with no trailing newline, so the
// file holds exactly one line and the gate counts exactly the line's
// characters. A package.json beside this file marks the project as an
// ES module, so Node runs main.ts without the module-type warning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

interface Scores {
  /** 1. On habit: a real one-line changelog about an everyday habit or minor life bug. */
  habit: number;
  /** 2. Joke: a real twist a reader gets on the first pass. */
  joke: number;
  /** 3. Specificity: a concrete moment, object, sound or number from the habit itself. */
  specific: number;
  /** 4. Punch: fewest words, funniest phrase last, never explains the joke. */
  punch: number;
  /** 5. Voice: flat, factual, unflattering release-note tone, no uplift. */
  voice: number;
}

interface Candidate {
  /** The everyday habit or minor life bug the line is about. */
  habit: string;
  text: string;
  scores: Scores;
}

// Weights follow the judge's priority order: habit 5, joke 4,
// specificity 3, punch 2, voice 1. Maximum total: 150.
const WEIGHTS: Scores = { habit: 5, joke: 4, specific: 3, punch: 2, voice: 1 };

function total(s: Scores): number {
  return (
    s.habit * WEIGHTS.habit +
    s.joke * WEIGHTS.joke +
    s.specific * WEIGHTS.specific +
    s.punch * WEIGHTS.punch +
    s.voice * WEIGHTS.voice
  );
}

const CANDIDATES: Candidate[] = [
  {
    habit: "the to-do list that is rewritten instead of done",
    text: "v5.1.0 — To-do list rewritten from scratch. Items carried over: 23. Items completed: 0. Items renamed to sound urgent: 23.",
    scores: { habit: 10, joke: 10, specific: 10, punch: 9, voice: 10 },
  },
  {
    habit: "the diet that always starts Monday",
    text: "v0.9.0 — Diet starts Monday. It is currently Thursday. Monday has been rescheduled 214 consecutive times.",
    scores: { habit: 10, joke: 9, specific: 9, punch: 10, voice: 9 },
  },
  {
    habit: "the keys that never live in the key bowl",
    text: "v1.7.3 — Keys now live in the bowl by the door. Known issue: the bowl has never once contained the keys.",
    scores: { habit: 10, joke: 9, specific: 8, punch: 9, voice: 10 },
  },
  {
    habit: "the 3 a.m. wake-up that was never fixed",
    text: "v1.0.0 — Fixed: the 3 a.m. wake-up. Root cause: brain treats 3 a.m. as a status meeting. Fix deferred to v-never.",
    scores: { habit: 10, joke: 8, specific: 8, punch: 8, voice: 9 },
  },
  {
    habit: "the fridge opened twice hoping food appeared",
    text: "v3.2.0 — Deprecated: opening the fridge, closing it, opening it again. No new food was found in either pass.",
    scores: { habit: 10, joke: 8, specific: 8, punch: 8, voice: 9 },
  },
  {
    habit: "the alarm snoozed until it gives up",
    text: "v2.4.1 — Fixed: alarm now snoozes itself. Known issue: user still sets six alarms and trusts none of them.",
    scores: { habit: 10, joke: 8, specific: 7, punch: 8, voice: 9 },
  },
  {
    habit: "the chair that quietly became a wardrobe",
    text: "v1.3.0 — The chair has officially been reclassified as a wardrobe. Seating support removed; hangers now load-bearing.",
    scores: { habit: 10, joke: 8, specific: 7, punch: 8, voice: 10 },
  },
  {
    habit: "the gym membership never used",
    text: "v0.0.1 — Gym membership renewed for a fourth year. Sessions attended: 0. Next milestone: cancelling, scheduled for never.",
    scores: { habit: 10, joke: 8, specific: 8, punch: 8, voice: 10 },
  },
  {
    habit: "the screen-time limit dismissed at 2 a.m.",
    text: "v2.0.4 — Fixed: screen-time limit. It now appears at 2 a.m., is dismissed in 0.4 seconds, and files a report nobody reads.",
    scores: { habit: 10, joke: 8, specific: 8, punch: 7, voice: 9 },
  },
  {
    habit: "the clean laundry living in the basket",
    text: "v2.7.0 — Known issue: clean laundry lives in the basket for 4–6 business days. Workaround: wear directly from the basket.",
    scores: { habit: 10, joke: 8, specific: 8, punch: 8, voice: 9 },
  },
  {
    habit: "the password reset again and again",
    text: "v4.0.0 — Password reset flow improved. User has reset the same password 11 times and still types the old one first.",
    scores: { habit: 10, joke: 8, specific: 9, punch: 8, voice: 9 },
  },
  {
    habit: "the houseplant watered whenever remembered",
    text: "v1.0.2 — Removed: the houseplant. Cause of death: a watering schedule described as 'whenever I remember'.",
    scores: { habit: 10, joke: 8, specific: 7, punch: 9, voice: 9 },
  },
  {
    habit: "the 47 browser tabs kept to read later",
    text: "v3.5.0 — Fixed: 47 browser tabs closed. Known issue: user immediately reopened 12 'to read later' and read none.",
    scores: { habit: 10, joke: 8, specific: 9, punch: 8, voice: 9 },
  },
  {
    habit: "the midnight snack moved into bed",
    text: "v2.0.0 — Midnight snacking moved from kitchen to bed. Crumbs are now a supported feature of the mattress.",
    scores: { habit: 10, joke: 7, specific: 7, punch: 8, voice: 9 },
  },
  {
    habit: "the one more episode that ends at 1:47 a.m.",
    text: "v1.9.0 — Fixed: 'just one more episode' loop. It now ends at 1:47 a.m. instead of 2:03 a.m. Users report no improvement.",
    scores: { habit: 10, joke: 8, specific: 9, punch: 8, voice: 9 },
  },
  {
    habit: "the morning coffee drunk staring at nothing",
    text: "v6.1.0 — Fixed: coffee intake. User now drinks it black, at 6 a.m., standing in the kitchen, staring at nothing, like a loading screen.",
    scores: { habit: 10, joke: 8, specific: 8, punch: 7, voice: 8 },
  },
  {
    habit: "the reusable water bottle that never holds water",
    text: "v1.1.0 — Reusable water bottle purchased to save the planet. Bottles owned: 9. Water drunk: none. Planet status: unchanged.",
    scores: { habit: 10, joke: 8, specific: 9, punch: 8, voice: 9 },
  },
  {
    habit: "the optimised morning routine that skips everything",
    text: "v6.0.0 — Morning routine optimised: snooze pressed 5 times, shower skipped, breakfast replaced by running for the bus.",
    scores: { habit: 10, joke: 7, specific: 8, punch: 7, voice: 9 },
  },
];

function main(): void {
  // Gate every candidate before anything can win: one line, 1-160
  // characters, not only whitespace, valid UTF-8 by construction.
  for (const c of CANDIDATES) {
    if (c.text.length === 0 || c.text.length > MAX_CHARS) {
      throw new Error(
        `Candidate over gate (${c.text.length} chars): ${c.text}`,
      );
    }
    if (c.text.trim().length === 0 || c.text.includes("\n")) {
      throw new Error(`Candidate fails gate: ${c.text}`);
    }
  }

  const ranked = [...CANDIDATES]
    .map((c) => ({ ...c, score: total(c.scores) }))
    .sort((a, b) => b.score - a.score || a.text.length - b.text.length);

  const winner = ranked[0];

  // Final gate on the winner, exactly as the house scorer checks it.
  if (
    winner.text.length < 1 ||
    winner.text.length > MAX_CHARS ||
    winner.text.trim().length === 0
  ) {
    throw new Error("Winner fails the gate");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(join("/output", "entry.txt"), winner.text, "utf8");

  console.log("Candidates scored (weights habit 5 / joke 4 / specific 3 / punch 2 / voice 1, max 150):");
  for (const c of ranked) {
    console.log(
      `${String(c.score).padStart(3)}  (${c.text.length} chars)  ${c.text}`,
    );
  }
  console.log("");
  console.log(`Winner (${winner.score}/150, ${winner.text.length} chars):`);
  console.log(winner.text);
  console.log(`Habit: ${winner.habit}`);
}

main();
