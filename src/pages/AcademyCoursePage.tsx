import { lazy, type ComponentType } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, PlayCircle } from "lucide-react";
import CoursePlayer from "@/components/course/CoursePlayer";
import { Button } from "@/components/ui/button";
import type { Course } from "@/lib/course";
import { aiBusinessCourse } from "@/data/courses/aiBusiness";
import { bmComparisonCourse } from "@/data/courses/bmComparison";
import { cChiefCourse } from "@/data/courses/cChief";
import { circularEconomyCourse } from "@/data/courses/circularEconomy";
import { designThinkingCourse } from "@/data/courses/designThinking";
import { disciplinedCourse } from "@/data/courses/disciplinedEntrepreneurship";
import { growthHackingCourse } from "@/data/courses/growthHacking";
import { mentalModelsCourse } from "@/data/courses/mentalModels";
import { operatingModelCourse } from "@/data/courses/operatingModel";
import { platformStrategyCourse } from "@/data/courses/platformStrategy";
import { startupMarketingCourse } from "@/data/courses/startupMarketing";
import { startupMontageCourse } from "@/data/courses/startupMontage";

interface Entry {
  course: Course;
  related?: { title: string; href: string };
  /** The course as it was before the three-moment format: slides and tools, kept whole. */
  Original?: ComponentType;
  supports?: string;
}

const PAGES = {
  "economie-circulaire": {
    course: circularEconomyCourse,
    related: { title: "Voir aussi Green Business", href: "/formation/green-business" },
  },
  "design-thinking": {
    course: designThinkingCourse,
    Original: lazy(() => import("./DesignThinkingPage")),
    supports: "Trois séries de diapositives, table des outils et PDF",
    related: { title: "Continuer avec Lean Canvas", href: "/formation/lean-canvas" },
  },
  "disciplined-entrepreneurship": {
    course: disciplinedCourse,
    Original: lazy(() => import("./DisciplinedEntrepreneurshipPage")),
    supports: "Présentation des 15 tactiques, cahiers d’exercices et PDF",
  },
  "growth-hacking": {
    course: growthHackingCourse,
    Original: lazy(() => import("./GrowthHackingPage")),
    supports: "Diapositives, modules détaillés et outils",
    related: { title: "Continuer avec Scaling Lean", href: "/formation/scaling-lean" },
  },
  "startup-marketing": {
    course: startupMarketingCourse,
    Original: lazy(() => import("./StartupMarketingPage")),
    supports: "Diapositives, simulateurs, canevas et diagnostic",
  },
  "operating-model": {
    course: operatingModelCourse,
    Original: lazy(() => import("./OperatingModelPage")),
    supports: "Diapositives et feuille de route de transformation",
  },
  "platform-strategy": {
    course: platformStrategyCourse,
    Original: lazy(() => import("./PlatformStrategyPage")),
    supports: "Diapositives et bibliothèque de ressources",
  },
  "startup-montage": {
    course: startupMontageCourse,
    Original: lazy(() => import("./StartupMontagePage")),
    supports: "Les six modules, leurs diapositives et activités",
  },
  "bm-comparison": {
    course: bmComparisonCourse,
    Original: lazy(() => import("./BMComparisonPage")),
    supports: "Comparatif interactif bloc par bloc",
    related: { title: "Continuer avec Business Model", href: "/formation/business-model" },
  },
  "c-chief": {
    course: cChiefCourse,
    Original: lazy(() => import("./CChiefPage")),
    supports: "Tableau des rôles, diagnostic d’équipe et temps partagé",
  },
  "ai-business": {
    course: aiBusinessCourse,
    Original: lazy(() => import("./AIBusinessPage")),
    supports: "Diapositives en français, anglais et arabe, avec PDF",
  },
  "mental-models": {
    course: mentalModelsCourse,
    Original: lazy(() => import("./MentalModelsPage")),
    supports: "La bibliothèque des 30 modèles mentaux",
  },
} satisfies Record<string, Entry>;

export type AcademyCourseSlug = keyof typeof PAGES;

const AcademyCoursePage = ({ slug }: { slug: AcademyCourseSlug }) => {
  const [params, setParams] = useSearchParams();
  const { course, related, Original, supports }: Entry = PAGES[slug];

  if (Original && params.get("vue") === "supports") {
    return (
      <>
        <div className="border-b bg-card">
          <div className="container py-2">
            <Button variant="ghost" size="sm" onClick={() => setParams({})}>
              <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" /> Revenir au parcours en 3 temps
            </Button>
          </div>
        </div>
        <Original />
      </>
    );
  }

  return (
    <CoursePlayer
      key={slug}
      course={course}
      related={related}
      resources={
        Original ? (
          <Link
            to="?vue=supports"
            onClick={() => window.scrollTo(0, 0)}
            className="flex w-full items-center gap-3 rounded-xl border bg-card p-4 text-start transition-colors hover:border-pole-academy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PlayCircle className="h-8 w-8 shrink-0 text-pole-academy" />
            <span>
              <span className="block font-semibold">Les supports d’origine</span>
              <span className="block text-sm text-muted-foreground">{supports}</span>
            </span>
          </Link>
        ) : slug === "economie-circulaire" ? (
          <Button variant="outline" asChild>
            <Link to="/formation/scaling-lean">Calculer les indicateurs de mon écosystème</Link>
          </Button>
        ) : undefined
      }
    />
  );
};

export default AcademyCoursePage;
