import { useEffect, useMemo, useRef } from "react";
import { ArrowLeft, ArrowRight, Download, Maximize, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import CourseDiagram from "./CourseDiagram";
import { downloadSlidesPdf } from "./slidesPdf";
import { buildSlides, MOMENT_LABEL } from "@/lib/courseSlides";
import type { Course } from "@/lib/course";
import { cn } from "@/lib/utils";

interface Props {
  course: Course;
  /** A step id, or "tout" for the whole course. */
  scope: string;
  index: number;
  onChange: (scope: string, index: number) => void;
  onClose: () => void;
}

const CourseSlides = ({ course, scope, index, onChange, onClose }: Props) => {
  const slides = useMemo(() => buildSlides(course, scope === "tout" ? undefined : scope), [course, scope]);
  const current = Math.min(Math.max(Number.isFinite(index) ? index : 0, 0), slides.length - 1);
  const slide = slides[current];
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === (rtl ? "ArrowLeft" : "ArrowRight") || e.key === "PageDown") onChange(scope, Math.min(current + 1, slides.length - 1));
      if (e.key === (rtl ? "ArrowRight" : "ArrowLeft") || e.key === "PageUp") onChange(scope, Math.max(current - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, slides.length, scope, onChange]);

  const big = slide.kind === "title" || slide.kind === "section" || slide.kind === "end";

  return (
    <div className="container max-w-5xl space-y-4 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="me-2 h-4 w-4" /> Quitter les diapositives
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">Partie affichée</span>
            <select
              value={scope}
              onChange={(e) => onChange(e.target.value, 0)}
              className="h-9 max-w-[16rem] rounded-md border bg-card px-2 text-sm"
            >
              <option value="tout">Toute la formation</option>
              {course.steps.map((s, i) => (
                <option key={s.id} value={s.id}>
                  {i + 1}. {s.title}
                </option>
              ))}
            </select>
          </label>
          <Button variant="outline" size="sm" onClick={() => void stage.current?.requestFullscreen?.()}>
            <Maximize className="me-2 h-4 w-4" /> Plein écran
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadSlidesPdf(course.title, scope === "tout" ? course.slug : `${course.slug}-${scope}`, slides)}
          >
            <Download className="me-2 h-4 w-4" /> Télécharger en PDF
          </Button>
        </div>
      </div>

      <div ref={stage} className="flex overflow-auto rounded-2xl border bg-card shadow-lg md:aspect-video">
        <article
          aria-live="polite"
          aria-label={`Diapositive ${current + 1} sur ${slides.length}`}
          className={cn("m-auto flex w-full flex-col gap-4 p-5 sm:p-8", big && "items-center text-center")}
        >
          {slide.moment && (
            <p className="self-start rounded-full bg-pole-academy/10 px-3 py-1 text-xs font-semibold text-pole-academy">
              {MOMENT_LABEL[slide.moment]}
            </p>
          )}
          {big && slide.image && <img src={slide.image} alt="" className="max-h-52 w-auto rounded-xl object-cover" />}
          <h2 className={cn("font-bold leading-snug", big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>{slide.title}</h2>
          {slide.lead && <p className={cn("max-w-3xl", slide.kind === "text" ? "text-lg md:text-xl" : "text-muted-foreground")}>{slide.lead}</p>}
          {slide.items && (
            <ol className={cn("space-y-2 md:text-lg", slide.kind === "plan" && "sm:columns-2")}>
              {slide.items.map((item, i) => (
                <li key={item} className="flex break-inside-avoid gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pole-academy/10 text-sm font-semibold text-pole-academy">
                    {slide.kind === "points" ? "•" : i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          )}
          {slide.diagram && <CourseDiagram diagram={slide.diagram} />}
          {slide.callouts && (
            <div className="grid w-full gap-3 sm:grid-cols-2">
              {slide.callouts.map((c) => (
                <div key={c.label} className={cn("rounded-xl bg-muted p-4 text-sm", slide.callouts!.length === 1 && "sm:col-span-2")}>
                  <p className="font-semibold">{c.label}</p>
                  <p className="mt-1">{c.text}</p>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>

      <Progress value={((current + 1) / slides.length) * 100} aria-label="Avancement des diapositives" />
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" disabled={current === 0} onClick={() => onChange(scope, current - 1)}>
          <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" /> Précédente
        </Button>
        <p className="text-sm text-muted-foreground">
          {current + 1} / {slides.length}
        </p>
        <Button disabled={current === slides.length - 1} onClick={() => onChange(scope, current + 1)}>
          Suivante <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
        </Button>
      </div>
    </div>
  );
};

export default CourseSlides;
