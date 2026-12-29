import CoursePlayer from "@/components/course/CoursePlayer";
import AdvancedMetricsCalculator from "@/components/startup/AdvancedMetricsCalculator";
import { scalingLeanCourse } from "@/data/courses/scalingLean";

const ScalingLeanPage = () => (
  <CoursePlayer
    course={scalingLeanCourse}
    related={{ title: "Revoir Lean Canvas / Running Lean", href: "/formation/lean-canvas" }}
    resources={
      <details className="rounded-xl border bg-card p-4">
        <summary className="cursor-pointer font-semibold">Calculateur Scaling Lean</summary>
        <div className="mt-5"><AdvancedMetricsCalculator /></div>
      </details>
    }
  />
);

export default ScalingLeanPage;