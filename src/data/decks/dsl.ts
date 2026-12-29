// Short writers for the slide kinds, so a deck reads like its outline.
import type { Chapter, Pair, Slide } from "@/lib/deck";

export const ch = (title: string, ref: string, slides: Slide[]): Chapter => ({ title, ref, slides });
export const pts = (title: string, items: string[], note?: string): Slide => ({ k: "points", title, items, note });
export const cards = (title: string, list: Pair[], note?: string): Slide => ({ k: "cards", title, cards: list, note });
export const table = (title: string, head: string[], rows: string[][], note?: string): Slide => ({ k: "table", title, head, rows, note });
export const flow = (title: string, steps: Pair[], note?: string): Slide => ({ k: "flow", title, steps, note });
export const vs = (title: string, left: [string, string[]], right: [string, string[]], note?: string): Slide => ({ k: "compare", title, left, right, note });
export const matrix = (title: string, x: string, y: string, cells: [Pair, Pair, Pair, Pair], note?: string): Slide => ({ k: "matrix", title, x, y, cells, note });
export const story = (title: string, context: string, moves: string[], result: string): Slide => ({ k: "case", title, context, moves, result });
export const nums = (title: string, numbers: Pair[], note?: string): Slide => ({ k: "numbers", title, numbers, note });
export const msg = (title: string, text: string): Slide => ({ k: "message", title, text });
