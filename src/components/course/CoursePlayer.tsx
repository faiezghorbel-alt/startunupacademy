import { useCallback, useEffect, useMemo, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock, Download, Presentation, RefreshCcw, Trophy } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormationChatbot from "@/components/formation/FormationChatbot";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCourseCompletion, useCourseWorkbook } from "@/hooks/useCourse";
import { useAuth } from "@/hooks/useAuth";
import { stepProgress, type Course } from "@/lib/course";
import { METRICS } from "@/lib/growthMetrics";
import { buildFormationContext } from "@/utils/formationContextBuilder";
import { Essential, Story, Workshop } from "./StepView";
import FinalChallenge from "./FinalChallenge";
import CourseSlides from "./CourseSlides";
import { withDeepening } from "@/data/courses/deepening";
import { downloadCertificatePdf, downloadWorkbookPdf } from "./coursePdf";
import { cn } from "@/lib/utils";

const MOMENTS = [
  { id: "essentiel", label: "L'essentiel" },
  { id: "cas", label: "Le cas réel" },
  { id: "atelier", label: "Mon atelier" },
];
const CHALLENGE = "defi";

const CoursePlayer = ({ course: base, resources, related }: { course: Course; resources?: ReactNode; related?: { title: string; href: string } }) => {
  const course = useMemo(() => withDeepening(base), [base]);
  const [params, setParams] = useSearchParams();
  const { user } = useAuth();
  const workbook = useCourseWorkbook(course.slug);
  const completion = useCourseCompletion(course.slug);

  const view = params.get("etape");
  const stepIndex = course.steps.findIndex((s) => s.id === view);
  const step = course.steps[stepIndex];
  const challenge = view === CHALLENGE;
  const moment = MOMENTS.find((m) => m.id === params.get("temps"))?.id ?? "essentiel";
  const deck = params.get("diapos");
  const slideScope = course.steps.some((s) => s.id === deck) ? deck! : deck ? "tout" : null;
  const showSlides = useCallback(
    (scope: string, index = 0) => setParams({ diapos: scope, n: String(index) }, { replace: index > 0 }),
    [setParams],
  );

  const context = useMemo(
    () =>
      buildFormationContext(
        course.steps.map((s) => ({ module: s.principle, title: s.title, content: [s.essential.idea, ...s.essential.points, ...(s.deep ? [...s.deep.method, s.deep.example] : []), ...(s.metrics ?? []).map((id) => `${METRICS[id].name} : ${METRICS[id].formula}`)] })),
      ),
    [course],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, slideScope]);

  const go = (etape: string | null, temps?: string) => {
    setParams(etape ? { etape, ...(temps ? { temps } : {}) } : {});
  };

  const totals = course.steps.map((s) => stepProgress(s, workbook.data.current));
  const filled = totals.reduce((n, t) => n + t.done, 0);
  const fields = totals.reduce((n, t) => n + t.total, 0);
  // Calculator figures count as work to keep and download, not as workshop fields to complete.
  const hasWork = filled > 0 || Object.entries(workbook.data.current).some(([key, v]) => key.startsWith("calc.") && v.trim());
  const minutes = course.steps.reduce((n, s) => n + s.minutes, 0);
  const rounded = Math.round(minutes / 30) * 30;
  const duration = `${Math.floor(rounded / 60)} h${rounded % 60 ? " 30" : ""}`;
  const resume = course.steps.find((_, i) => totals[i].done < totals[i].total);
  const passed = completion.completion;

  const forward = () => {
    const next = MOMENTS[MOMENTS.findIndex((m) => m.id === moment) + 1];
    if (next) return go(step.id, next.id);
    go(course.steps[stepIndex + 1]?.id ?? CHALLENGE);
  };

  const back = () => {
    const previous = MOMENTS[MOMENTS.findIndex((m) => m.id === moment) - 1];
    if (previous) return go(step.id, previous.id);
    const before = course.steps[stepIndex - 1];
    go(before?.id ?? null, before ? "atelier" : undefined);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-16">
        {slideScope ? (
          <CourseSlides
            course={course}
            scope={slideScope}
            index={Number(params.get("n") ?? 0)}
            onChange={showSlides}
            onClose={() => go(slideScope === "tout" ? null : slideScope)}
          />
        ) : !step && !challenge ? (
          <>
            <section className="gradient-hero py-12 lg:py-16">
              <div className="container grid items-center gap-8 lg:grid-cols-2">
                <div className="text-white">
                  <Link to="/formations" className="mb-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
                    <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> Toutes les formations
                  </Link>
                  <h1 className="text-4xl font-bold md:text-5xl">{course.title}</h1>
                  <p className="mt-4 max-w-xl text-lg text-white/85">{course.tagline}</p>
                  <ul className="my-6 flex flex-wrap gap-2 text-sm">
                    {[`${course.steps.length} étapes`, `Environ ${duration}`, "1 seule évaluation, à la fin"].map((t) => (
                      <li key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1">{t}</li>
                    ))}
                  </ul>
                  <Button size="lg" onClick={() => go(filled ? resume?.id ?? CHALLENGE : course.steps[0].id)}>
                    {filled ? "Reprendre" : "Commencer"} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                  </Button>
                  <Button size="lg" variant="secondary" className="ms-3" onClick={() => showSlides("tout")}>
                    <Presentation className="me-2 h-4 w-4" /> Diapositives
                  </Button>
                  {related && (
                    <Link to={related.href} className="ms-4 inline-flex items-center gap-2 py-3 text-sm text-white/90 underline underline-offset-4">
                      {related.title} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                  )}
                </div>
                <img src={course.steps[0].image} alt="" className="hidden w-full max-w-md justify-self-end rounded-2xl shadow-2xl lg:block" />
              </div>
            </section>

            <div className="container space-y-12 pt-10">
              <section aria-labelledby="parcours">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                  <h2 id="parcours" className="text-2xl font-bold">Votre parcours</h2>
                  <div className="w-full max-w-xs">
                    <p className="mb-1 text-sm text-muted-foreground">Carnet rempli : {filled}/{fields}</p>
                    <Progress value={(filled / fields) * 100} aria-label="Carnet rempli" />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {course.steps.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => go(s.id)}
                      className="group flex flex-col items-stretch justify-start overflow-hidden rounded-2xl border bg-card text-start transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <img src={s.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                      <span className="block space-y-2 p-4">
                        <span className="flex items-center justify-between gap-2">
                          <Badge variant={course.pole ?? "academy"}>Étape {i + 1}</Badge>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            {totals[i].done === totals[i].total ? (
                              <><Check className="h-3.5 w-3.5 text-status-success" /> Atelier rempli</>
                            ) : (
                              <><Clock className="h-3.5 w-3.5" /> {s.minutes} min</>
                            )}
                          </span>
                        </span>
                        <span className="block text-lg font-bold">{s.title}</span>
                        <span className="block text-sm text-muted-foreground">{s.principle}</span>
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => go(CHALLENGE)}
                    className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition-colors hover:border-pole-academy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Trophy className="h-10 w-10 text-gold" />
                    <span className="text-lg font-bold">Le défi final</span>
                    <span className="text-sm text-muted-foreground">
                      {passed ? `Réussi avec ${passed.score} %` : `${course.scenarios.length} décisions à prendre`}
                    </span>
                  </button>
                </div>
              </section>

              <section className="flex flex-wrap gap-3">
                <Button variant="outline" disabled={!hasWork} onClick={() => downloadWorkbookPdf(course, workbook.data.current)}>
                  <Download className="me-2 h-4 w-4" /> Télécharger mon carnet
                </Button>
                <Button variant="outline" disabled={!hasWork || !workbook.ready} onClick={workbook.freeze}>
                  <RefreshCcw className="me-2 h-4 w-4" /> Nouveau tour : garder cette version
                </Button>
                {passed && user && (
                  <Button
                    variant="outline"
                    onClick={() =>
                      downloadCertificatePdf(course, (user.user_metadata?.full_name as string) || user.email || "Apprenant", passed.score, passed.completed_at)
                    }
                  >
                    <Download className="me-2 h-4 w-4" /> Mon attestation
                  </Button>
                )}
                {workbook.data.rounds.length > 0 && (
                  <p className="self-center text-sm text-muted-foreground">
                    Versions gardées : {workbook.data.rounds.length}
                  </p>
                )}
              </section>

              <section aria-labelledby="plus">
                <h2 id="plus" className="mb-4 text-xl font-bold">Pour aller plus loin</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {course.further.map((item) => (
                    <details key={item.title} className="rounded-xl border bg-card p-4">
                      <summary className="cursor-pointer font-semibold">{item.title}</summary>
                      <p className="mt-2 text-sm">{item.idea}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{item.chapter}</p>
                    </details>
                  ))}
                </div>
                <p className="mt-6 text-xs text-muted-foreground">{course.source}</p>
                {course.links && (
                  <details className="mt-3 rounded-xl border bg-card p-4 text-sm">
                    <summary className="cursor-pointer font-semibold">Références en ligne ({course.links.length})</summary>
                    <ul className="mt-2 space-y-1">
                      {course.links.map((link) => (
                        <li key={link.url}>
                          <a href={link.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </section>
              {resources && (
                <section aria-labelledby="course-tools">
                  <h2 id="course-tools" className="mb-4 text-xl font-bold">Outils pour passer à l’action</h2>
                  {resources}
                </section>
              )}
            </div>
          </>
        ) : (
          <div className="container max-w-4xl space-y-6 pt-6">
            <nav aria-label="Étapes de la formation" className="flex flex-wrap items-center justify-between gap-3">
              <Button variant="ghost" size="sm" onClick={() => go(null)}>
                <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" /> {course.title}
              </Button>
              <ol className="flex flex-wrap items-center gap-2">
                {[...course.steps.map((s) => s.id), CHALLENGE].map((id, i) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => go(id)}
                      aria-current={view === id ? "step" : undefined}
                      aria-label={id === CHALLENGE ? "Défi final" : `Étape ${i + 1} : ${course.steps[i].title}`}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                        view === id ? "border-cta bg-cta text-cta-foreground" : "bg-card hover:bg-accent",
                      )}
                    >
                      {id === CHALLENGE ? <Trophy className="h-4 w-4" /> : i + 1}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            {challenge ? (
              <>
                <h1 className="text-3xl font-bold">Le défi final</h1>
                <p className="text-muted-foreground">Vous êtes le fondateur. À vous de décider.</p>
                <FinalChallenge course={course} completion={completion} onReview={(id) => go(id)} />
              </>
            ) : (
              <>
                <header className="grid items-center gap-5 sm:grid-cols-[1fr_14rem]">
                  <div>
                    <Badge variant={course.pole ?? "academy"}>{step.principle}</Badge>
                    <h1 className="mt-3 text-3xl font-bold">{step.title}</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Étape {stepIndex + 1} sur {course.steps.length} · {step.minutes} min · {step.chapters}
                    </p>
                  </div>
                  <img src={step.image} alt="" className="hidden aspect-[4/3] w-full rounded-xl object-cover sm:block" />
                </header>

                <Button variant="outline" size="sm" onClick={() => showSlides(step.id)}>
                  <Presentation className="me-2 h-4 w-4" /> Diapositives de cette étape
                </Button>

                <Tabs value={moment} onValueChange={(temps) => go(step.id, temps)}>
                  <TabsList className="grid w-full grid-cols-3">
                    {MOMENTS.map((m) => (
                      <TabsTrigger key={m.id} value={m.id}>{m.label}</TabsTrigger>
                    ))}
                  </TabsList>
                  <TabsContent value="essentiel" className="pt-4"><Essential step={step} /></TabsContent>
                  <TabsContent value="cas" className="pt-4"><Story step={step} /></TabsContent>
                  <TabsContent value="atelier" className="pt-4"><Workshop step={step} workbook={workbook} courseMetrics={course.steps.flatMap((s) => s.metrics ?? [])} /></TabsContent>
                </Tabs>

                <div className="flex justify-between gap-3 border-t pt-5">
                  <Button variant="outline" onClick={back}>
                    <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" /> Précédent
                  </Button>
                  <Button onClick={forward}>
                    Continuer <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </main>
      <Footer />
      <FormationChatbot formationName={course.title} formationContext={context} />
    </div>
  );
};

export default CoursePlayer;
