import type { Scenario } from "@/lib/course";

const images = import.meta.glob<{ default: { url: string } }>("../../assets/courses/*.webp.asset.json", { eager: true });

/** Illustration of a course step, stored as `<name>.webp.asset.json`. */
export const courseImage = (name: string): string =>
  images[`../../assets/courses/${name}.webp.asset.json`]?.default.url ?? "";

/** One decision of the final challenge. */
export const q = (id: string, stepId: string, situation: string, options: string[], correct: number, feedback: string): Scenario => ({
  id,
  stepId,
  situation,
  options,
  correct,
  feedback,
});

/** Source line shared by the courses rebuilt from their original supports. */
export const ADAPTED_SOURCE =
  "Parcours en 3 temps bâti à partir du support d’origine de cette formation, qui reste disponible en entier (diapositives et outils). Exercices et décisions rédigés pour StarTunUp Academy.";
