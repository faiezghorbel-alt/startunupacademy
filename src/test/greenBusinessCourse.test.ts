import { describe, expect, it } from "vitest";
import { greenBusinessCourse as course } from "@/data/courses/greenBusiness";
import { gradeAssessment } from "@/lib/course";

describe("Green Business course", () => {
  it("has three moments in every step and one final assessment covering them all", () => {
    for (const step of course.steps) {
      expect(step.essential.idea && step.story.name && step.workshop.fields.length).toBeTruthy();
    }
    expect(new Set(course.scenarios.map((s) => s.stepId))).toEqual(new Set(course.steps.map((s) => s.id)));
    for (const s of course.scenarios) expect(s.options[s.correct]).toBeTruthy();
    const ids = course.steps.flatMap((s) => s.workshop.fields.map((f) => f.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("passes from 70 percent: 10 decisions out of 14, not 9", () => {
    const picks = (n: number) =>
      Object.fromEntries(course.scenarios.map((s, i) => [s.id, i < n ? s.correct : (s.correct + 1) % s.options.length]));
    expect(gradeAssessment(course.scenarios, picks(10))).toMatchObject({ total: 14, score: 71, passed: true });
    expect(gradeAssessment(course.scenarios, picks(9))).toMatchObject({ score: 64, passed: false });
  });
});
