import { describe, expect, it } from "vitest";
import { businessModelCourse as course } from "@/data/courses/businessModel";
import { breakEven, gradeAssessment } from "@/lib/course";

describe("Business Model course", () => {
  it("has three moments in every step and one final assessment covering them all", () => {
    for (const step of course.steps) {
      expect(step.essential.idea && step.story.name && step.workshop.fields.length).toBeTruthy();
    }
    expect(new Set(course.scenarios.map((s) => s.stepId))).toEqual(new Set(course.steps.map((s) => s.id)));
    const ids = course.steps.flatMap((s) => s.workshop.fields.map((f) => f.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("passes from 70 percent: 10 decisions out of 14, not 9", () => {
    const picks = (n: number) =>
      Object.fromEntries(course.scenarios.map((s, i) => [s.id, i < n ? s.correct : (s.correct + 1) % s.options.length]));
    expect(gradeAssessment(course.scenarios, picks(10))).toMatchObject({ total: 14, score: 71, passed: true });
    expect(gradeAssessment(course.scenarios, picks(9))).toMatchObject({ score: 64, passed: false });
  });

  it("finds the monthly break-even from price, variable cost and fixed costs", () => {
    expect(breakEven({ price: "50", unitCost: "20", fixedCosts: "3 000" })).toEqual({ margin: 30, units: 100 });
    expect(breakEven({ price: "0,3", unitCost: "0,2", fixedCosts: "300" })).toEqual({ margin: 0.1, units: 3000 });
    expect(breakEven({ price: "10", unitCost: "0", fixedCosts: "95" })).toEqual({ margin: 10, units: 10 });
    expect(breakEven({ price: "20", unitCost: "20", fixedCosts: "100" })).toEqual({ margin: 0, units: null });
    expect(breakEven({ price: "50", unitCost: "", fixedCosts: "100" })).toBeNull();
  });
});
