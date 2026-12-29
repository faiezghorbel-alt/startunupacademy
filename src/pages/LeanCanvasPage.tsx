import { Link } from "react-router-dom";
import CoursePlayer from "@/components/course/CoursePlayer";
import LeanCanvasToolsTable from "@/components/LeanCanvasToolsTable";
import { Button } from "@/components/ui/button";
import { leanCanvasCourse } from "@/data/courses/leanCanvas";

const LeanCanvasPage = () => (
  <CoursePlayer
    course={leanCanvasCourse}
    related={{ title: "Continuer avec Scaling Lean", href: "/formation/scaling-lean" }}
    resources={
      <div className="space-y-5">
        <Button variant="outline" asChild><Link to="/communaute/lean-canvas-lab">Ouvrir le Lean Canvas Lab</Link></Button>
        <details className="rounded-xl border bg-card p-4">
          <summary className="cursor-pointer font-semibold">Bibliothèque des outils Lean Canvas</summary>
          <div className="mt-5"><LeanCanvasToolsTable /></div>
        </details>
      </div>
    }
  />
);

export default LeanCanvasPage;