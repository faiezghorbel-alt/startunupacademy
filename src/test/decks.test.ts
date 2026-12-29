import { describe, expect, it } from "vitest";
import { loadDeck } from "@/data/decks";
import { DECK_SOURCES } from "@/data/decks/sources";
import { deckPages, type Slide } from "@/lib/deck";

const COURSES = Object.keys(DECK_SOURCES);
const files = Object.keys(import.meta.glob("../data/courses/*.ts")).filter((f) => !f.endsWith("shared.ts"));

/** Every list on a slide, to catch an empty or lopsided one. */
const lists = (slide: Slide): unknown[][] => {
  switch (slide.k) {
    case "points": return [slide.items];
    case "cards": return [slide.cards];
    case "table": return [slide.head, slide.rows];
    case "flow": return [slide.steps];
    case "compare": return [slide.left[1], slide.right[1]];
    case "matrix": return [slide.cells];
    case "case": return [slide.moves];
    case "numbers": return [slide.numbers];
    case "message": return [[slide.text]];
  }
};

describe("course slide decks", () => {
  it("gives each of the Academy courses its own deck and source", () => {
    expect(COURSES).toHaveLength(files.length);
  });

  it.each(COURSES)("%s has a detailed, complete deck", async (slug) => {
    const deck = await loadDeck(slug);
    expect(deck.slug).toBe(slug);
    expect(DECK_SOURCES[slug].length).toBeGreaterThan(10);
    expect(deck.references.length).toBeGreaterThan(0);
    const slides = deck.chapters.flatMap((c) => c.slides);
    expect(slides.length).toBeGreaterThanOrEqual(15);
    for (const slide of slides) {
      for (const list of lists(slide)) expect(list.length, `${slug}: ${slide.title}`).toBeGreaterThan(0);
      if (slide.k === "table") for (const row of slide.rows) expect(row, `${slug}: ${slide.title}`).toHaveLength(slide.head.length);
    }
    // Titles are used as list keys and to find one's place in a chapter.
    expect(new Set(slides.map((s) => s.title)).size).toBe(slides.length);
    expect(deckPages(deck)).toHaveLength(slides.length + deck.chapters.length + 3);
  });
});
