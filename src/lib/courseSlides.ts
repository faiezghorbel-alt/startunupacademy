// Turns a course into slides: the same three moments as the course itself.
import type { Course, Diagram } from "./course";

export type SlideMoment = "essentiel" | "cas" | "atelier";

export interface Slide {
  kind: "title" | "plan" | "section" | "points" | "diagram" | "steps" | "text" | "end";
  /** Step the slide belongs to; absent on the opening and closing slides. */
  stepId?: string;
  moment?: SlideMoment;
  title: string;
  lead?: string;
  items?: string[];
  diagram?: Diagram;
  callouts?: { label: string; text: string }[];
  image?: string;
}

export const MOMENT_LABEL: Record<SlideMoment, string> = {
  essentiel: "L'essentiel",
  cas: "Le cas réel",
  atelier: "Mon atelier",
};

/** Slides of the whole course, or of one step when `stepId` names it. */
export function buildSlides(course: Course, stepId?: string): Slide[] {
  const steps = course.steps.filter((s) => !stepId || s.id === stepId);
  const whole = steps.length !== 1 || !stepId;
  const slides: Slide[] = [];
  if (whole) {
    slides.push({ kind: "title", title: course.title, lead: course.tagline, image: course.steps[0]?.image });
    slides.push({ kind: "plan", title: "Votre parcours", items: course.steps.map((s) => s.title) });
  }

  for (const step of steps) {
    const number = course.steps.indexOf(step) + 1;
    const add = (slide: Omit<Slide, "stepId">) => slides.push({ ...slide, stepId: step.id });
    add({ kind: "section", title: step.title, lead: `Étape ${number} · ${step.principle}`, image: step.image });
    add({ kind: "points", moment: "essentiel", title: step.essential.idea, items: step.essential.points });
    add({
      kind: "diagram",
      moment: "essentiel",
      title: "Le schéma à garder en tête",
      diagram: step.essential.diagram,
      callouts: [
        { label: "Le piège à éviter", text: step.essential.mistake },
        { label: "À retenir", text: step.essential.remember },
      ],
    });
    if (step.deep) {
      add({ kind: "steps", moment: "essentiel", title: "La méthode pas à pas", items: step.deep.method });
      add({ kind: "text", moment: "essentiel", title: "Exemple travaillé", lead: step.deep.example });
    }
    add({ kind: "steps", moment: "cas", title: step.story.name, lead: step.story.context, items: step.story.moves });
    add({
      kind: "text",
      moment: "cas",
      title: "La leçon du cas",
      lead: step.story.lesson,
      callouts: [{ label: "À vous", text: step.story.yourTurn }],
    });
    add({
      kind: "points",
      moment: "atelier",
      title: step.workshop.goal,
      items: step.workshop.fields.map((f) => f.label),
    });
    if (step.deep) add({ kind: "points", moment: "atelier", title: "Avant de passer à la suite", items: step.deep.checks });
  }

  if (whole) {
    slides.push({
      kind: "end",
      title: "Le défi final",
      lead: `${course.scenarios.length} décisions à prendre. Une seule évaluation, à la fin de la formation.`,
    });
  }
  return slides;
}
