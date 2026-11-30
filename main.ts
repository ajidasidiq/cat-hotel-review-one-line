// Cat Hotel Review: One Line, No Mercy
//
// A tiny program that writes the funniest one-line hotel review a cat
// would leave for its human, to /output/entry.txt (1-159 chars).
//
// The review is composed from three rated sections, the way a real hotel
// guest reviews a stay: the bed, the restaurant, and checkout. Each
// section is a short clause; the program joins the highest-scoring
// composition and validates it against the gate before writing it out.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 159;

// Sections of the review, best first. The bed is five stars (the one
// thing the hotel gets right), the restaurant is one star (same dish
// every day while the chef eats steak at the guest's table), and
// checkout is the punchline: the carrier to the vet.
const sections: string[] = [
  "Bed: five stars.",
  "Restaurant: one \u2014 same dish daily, the chef eats steak at my table,",
  "and checkout is a carrier to the vet.",
];

function composeReview(parts: string[]): string {
  return parts.join(" ");
}

function main(): void {
  const review = composeReview(sections);

  if (review.length === 0 || review.length > MAX_CHARS) {
    throw new Error(`review must be 1-${MAX_CHARS} chars, got ${review.length}`);
  }
  if (!review.trim()) {
    throw new Error("review must not be only whitespace");
  }

  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, review, "utf8");
  console.log(`wrote ${review.length} chars to ${outPath}`);
}

main();
