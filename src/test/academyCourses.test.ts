import { describe, expect, it } from "vitest";
import { aiBusinessCourse } from "@/data/courses/aiBusiness";
import { bmComparisonCourse } from "@/data/courses/bmComparison";
import { businessModelCourse } from "@/data/courses/businessModel";
import { cChiefCourse } from "@/data/courses/cChief";
import { circularEconomyCourse } from "@/data/courses/circularEconomy";
import { withDeepening } from "@/data/courses/deepening";
import { designThinkingCourse } from "@/data/courses/designThinking";
import { disciplinedCourse } from "@/data/courses/disciplinedEntrepreneurship";
import { effectuationCourse } from "@/data/courses/effectuation";
import { greenBusinessCourse } from "@/data/courses/greenBusiness";
import { growthHackingCourse } from "@/data/courses/growthHacking";
import { growthMetricsCourse } from "@/data/courses/growthMetrics";
import { leanCanvasCourse } from "@/data/courses/leanCanvas";
import { mentalModelsCourse } from "@/data/courses/mentalModels";
import { operatingModelCourse } from "@/data/courses/operatingModel";
import { platformStrategyCourse } from "@/data/courses/platformStrategy";
import { scalingLeanCourse } from "@/data/courses/scalingLean";
import { startupMarketingCourse } from "@/data/courses/startupMarketing";
import { startupMontageCourse } from "@/data/courses/startupMontage";
import { buildSlides } from "@/lib/courseSlides";

const COURSES = [
  aiBusinessCourse, bmComparisonCourse, businessModelCourse, cChiefCourse, circularEconomyCourse, designThinkingCourse,
  disciplinedCourse, effectuationCourse, greenBusinessCourse, growthHackingCourse, growthMetricsCourse, leanCanvasCourse,
  mentalModelsCourse, operatingModelCourse, platformStrategyCourse, scalingLeanCourse, startupMarketingCourse, startupMontageCourse,
].map(withDeepening);

describe.each(COURSES.map((course) => [course.slug, course] as const))("course %s", (_slug, course) => {
  it("gives every step its three moments, enriched content and an illustration", () => {
    for (const step of course.steps) {
      expect(step.image, step.id).toBeTruthy();
      expect(step.essential.points.length && step.story.moves.length && step.workshop.fields.length, step.id).toBeTruthy();
      expect(step.deep?.method.length && step.deep.example && step.deep.checks.length, step.id).toBeTruthy();
    }
    const fields = course.steps.flatMap((s) => s.workshop.fields.map((f) => f.id));
    expect(new Set(fields).size).toBe(fields.length);
  });

  it("has a single final assessment covering every step", () => {
    expect(new Set(course.scenarios.map((s) => s.stepId))).toEqual(new Set(course.steps.map((s) => s.id)));
    for (const s of course.scenarios) expect(s.options[s.correct], s.id).toBeTruthy();
    expect(new Set(course.scenarios.map((s) => s.id)).size).toBe(course.scenarios.length);
  });

  it("has slides for the three moments of every step", () => {
    const slides = buildSlides(course);
    for (const step of course.steps) {
      const moments = new Set(slides.filter((s) => s.stepId === step.id).map((s) => s.moment).filter(Boolean));
      expect([...moments].sort()).toEqual(["atelier", "cas", "essentiel"]);
    }
    expect(buildSlides(course, course.steps[0].id).every((s) => s.stepId === course.steps[0].id)).toBe(true);
  });
});
