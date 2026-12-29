import { describe, it, expect } from "vitest";
import { affordableLoss, emptyWorkbook, freezeRound, gradeAssessment } from "@/lib/course";
import { effectuationCourse } from "@/data/courses/effectuation";

const { scenarios, steps } = effectuationCourse;
const picks = (right: number) =>
  Object.fromEntries(scenarios.map((s, i) => [s.id, i < right ? s.correct : (s.correct + 1) % s.options.length]));

describe("course assessment", () => {
  it("is passed from 70 %, and points to the steps of the missed decisions", () => {
    expect(gradeAssessment(scenarios, picks(7))).toMatchObject({ score: 70, passed: true });
    expect(gradeAssessment(scenarios, picks(6))).toMatchObject({ score: 60, passed: false });
    expect(gradeAssessment(scenarios, picks(8)).stepsToReview).toEqual(["limonade"]);
  });

  it("covers every step of the course", () => {
    expect(new Set(scenarios.map((s) => s.stepId))).toEqual(new Set(steps.map((s) => s.id)));
  });
});

describe("course workbook", () => {
  it("keeps the earlier version when a new round starts", () => {
    const first = { ...emptyWorkbook(), current: { idea: "A" } };
    const next = freezeRound(first, "2026-12-29");
    next.current = { idea: "B" };
    expect(next.rounds).toEqual([{ savedAt: "2026-12-29", answers: { idea: "A" } }]);
  });

  it("sets the ceiling from money, and hours per week over the weeks", () => {
    expect(affordableLoss({ lossMoney: "500", lossHours: "6", lossWeeks: "8" })).toMatchObject({ money: 500, totalHours: 48, complete: true });
    expect(affordableLoss({ lossMoney: "beaucoup" }).complete).toBe(false);
  });
});
