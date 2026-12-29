import type { Course } from "@/lib/course";
import { foundations } from "./foundations";
import { impactGrowth } from "./impactGrowth";
import { management } from "./management";
import type { DeepeningMap } from "./types";

const ALL: DeepeningMap = { ...foundations, ...impactGrowth, ...management };

/** The course with each step's method, worked example and checks attached. */
export const withDeepening = (course: Course): Course => ({
  ...course,
  steps: course.steps.map((step) => ({ ...step, deep: ALL[course.slug]?.[step.id] })),
});
