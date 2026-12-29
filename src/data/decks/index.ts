// Each deck is downloaded only when its slides are opened.
import type { Deck } from "@/lib/deck";

const decks = import.meta.glob<{ default: Deck }>("./*.deck.ts");

export const loadDeck = (slug: string): Promise<Deck> => {
  const load = decks[`./${slug}.deck.ts`];
  return load ? load().then((m) => m.default) : Promise.reject(new Error(`Aucune présentation pour ${slug}`));
};
