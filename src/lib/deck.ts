// Slide decks of the Academy: written for presentation, independent of the three-moment course path.

/** A heading with its explanation. */
export type Pair = [string, string];

export type Slide =
  | { k: "points"; title: string; items: string[]; note?: string }
  | { k: "cards"; title: string; cards: Pair[]; note?: string }
  | { k: "table"; title: string; head: string[]; rows: string[][]; note?: string }
  | { k: "flow"; title: string; steps: Pair[]; note?: string }
  | { k: "compare"; title: string; left: [string, string[]]; right: [string, string[]]; note?: string }
  /** 2 × 2 grid, read left to right then top to bottom. */
  | { k: "matrix"; title: string; x: string; y: string; cells: [Pair, Pair, Pair, Pair]; note?: string }
  | { k: "case"; title: string; context: string; moves: string[]; result: string }
  | { k: "numbers"; title: string; numbers: Pair[]; note?: string }
  | { k: "message"; title: string; text: string };

export interface Chapter {
  title: string;
  /** Where the chapter comes from: book and chapter. */
  ref: string;
  slides: Slide[];
}

export interface Deck {
  slug: string;
  title: string;
  subtitle: string;
  /** Full bibliography, shown on the closing slide. */
  references: string[];
  chapters: Chapter[];
}

export type Page =
  | { k: "title" }
  | { k: "agenda" }
  | { k: "chapter"; chapter: number }
  | { k: "content"; chapter: number; slide: Slide }
  | { k: "references" };

/** The deck as it is shown: cover, agenda, chapters and their slides, then the references. */
export function deckPages(deck: Deck): Page[] {
  return [
    { k: "title" },
    { k: "agenda" },
    ...deck.chapters.flatMap((c, chapter): Page[] => [
      { k: "chapter", chapter },
      ...c.slides.map((slide): Page => ({ k: "content", chapter, slide })),
    ]),
    { k: "references" },
  ];
}
