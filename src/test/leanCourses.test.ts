import { describe, expect, it } from "vitest";
import { leanCanvasCourse } from "@/data/courses/leanCanvas";
import { scalingLeanCourse } from "@/data/courses/scalingLean";
import { gradeAssessment, emptyWorkbook, freezeRound } from "@/lib/course";

for (const course of [leanCanvasCourse, scalingLeanCourse]) {
  describe(course.title, () => {
    it("has one final ten-decision assessment covering every step", () => {
      expect(course.scenarios).toHaveLength(10);
      expect(new Set(course.scenarios.map((s) => s.stepId))).toEqual(new Set(course.steps.map((s) => s.id)));
      for (const s of course.scenarios) expect(s.options[s.correct]).toBeTruthy();
    });
    it("passes at 70 percent, but not at 60 percent", () => {
      const picks = (n: number) => Object.fromEntries(course.scenarios.map((s, i) => [s.id, i < n ? s.correct : (s.correct + 1) % s.options.length]));
      expect(gradeAssessment(course.scenarios, picks(7))).toMatchObject({ score: 70, passed: true });
      expect(gradeAssessment(course.scenarios, picks(6))).toMatchObject({ score: 60, passed: false });
    });
    it("keeps workshop fields independent and preserves a version before another round", () => {
      const ids = course.steps.flatMap((s) => s.workshop.fields.map((f) => f.id));
      expect(new Set(ids).size).toBe(ids.length);
      const before = { ...emptyWorkbook(), current: { [ids[0]]: "Premier essai" } };
      const after = freezeRound(before, "2026-12-29");
      after.current[ids[0]] = "Second essai";
      expect(after.rounds[0].answers[ids[0]]).toBe("Premier essai");
    });
  });
}