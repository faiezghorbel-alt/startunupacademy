import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight, Banknote, BadgeCheck, CalendarDays, FlaskConical, FolderLock, LayoutDashboard, LineChart,
  MessagesSquare, Network, PanelsTopLeft, Pause, Play, Rocket, Scale, Store, UserPlus, Users, Lightbulb, TrendingUp, GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { STATIONS, segmentPath } from "@/lib/homeJourney";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  cofounders: UserPlus, team: Users, cockpit: LayoutDashboard, canvas: PanelsTopLeft, market: LineChart,
  partners: Network, mvp: FlaskConical, feedback: MessagesSquare, events: CalendarDays, startupAct: BadgeCheck,
  compliance: Scale, funding: Banknote, dealroom: FolderLock, marketplace: Store,
};

const STEP_MS = 3500;

/** The founder journey as a flight path: the visitor picks a stage and lands on the matching tools. */
const HomeFlightPath = () => {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const chosen = STATIONS.findIndex((s) => s.id === params.get("etape"));
  const [auto, setAuto] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const active = chosen >= 0 ? chosen : auto;
  const station = STATIONS[active];
  const moving = chosen < 0 && !paused && !hovered;

  // The rocket flies on its own until the visitor picks a stage.
  useEffect(() => {
    if (!moving) return;
    const timer = window.setInterval(() => setAuto((i) => (i + 1) % STATIONS.length), STEP_MS);
    return () => window.clearInterval(timer);
  }, [moving]);

  const choose = (id: string) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("etape", id);
      return next;
    }, { replace: true });
    window.requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" }));
  };

  const STAGE_ICONS = [Lightbulb, PanelsTopLeft, FlaskConical, Rocket, TrendingUp];
  const StageIcon = STAGE_ICONS[active];

  return (
    <section
      className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-card"
      aria-label={t("home.path.journey")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false); }}
    >
      <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-8">
        <h2 className="text-sm font-medium text-muted-foreground">{t("home.path.question")}</h2>
        <button
          type="button"
          onClick={() => {
            if (chosen >= 0) {
              setAuto(chosen);
              setParams((prev) => { const next = new URLSearchParams(prev); next.delete("etape"); return next; }, { replace: true });
              setPaused(false);
            } else setPaused((p) => !p);
          }}
          className="flex h-11 shrink-0 items-center gap-2 rounded-full px-3 text-xs text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={t(chosen >= 0 || paused ? "home.path.play" : "home.path.pause")}
        >
          {chosen >= 0 || paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{t("home.path.discovery")}</span>
        </button>
      </div>

      <ol className="grid grid-cols-5 gap-1 px-3 pb-5 pt-2 sm:gap-2 sm:px-8">
        {STATIONS.map((s, i) => {
          const Icon = STAGE_ICONS[i];
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => choose(s.id)}
                aria-current={i === active ? "step" : undefined}
                className={cn("group flex min-h-20 w-full flex-col items-center justify-center gap-2 rounded-2xl border px-1 py-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-24 sm:flex-row sm:gap-3 sm:px-3", i === active ? "border-cta bg-cta/10 text-foreground" : "border-transparent text-muted-foreground hover:border-border hover:bg-accent")}
              >
                <Icon className={cn("h-5 w-5 shrink-0 sm:h-6 sm:w-6", i === active ? "text-foreground" : "text-primary")} strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[10px] font-semibold tracking-tight sm:text-sm sm:tracking-normal">{t(`home.path.stages.${s.id}.name`)}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid border-t border-border lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative isolate overflow-hidden bg-primary px-6 pb-6 pt-7 text-primary-foreground sm:px-8 sm:pt-8 dark:bg-secondary dark:text-secondary-foreground">
          <span className="pointer-events-none absolute -end-16 -top-16 h-64 w-64 rounded-full border border-current opacity-10" aria-hidden="true" />
          <span className="pointer-events-none absolute -end-8 -top-8 h-48 w-48 rounded-full border border-current opacity-10" aria-hidden="true" />
          <div className="relative flex items-center gap-2 text-xs font-medium tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {t("home.path.journey")}
          </div>
          <div className="relative mt-6 flex items-center gap-4">
            <span className="text-5xl font-light opacity-40 sm:text-6xl" aria-hidden="true">0{active + 1}</span>
            <div key={station.id} className="animate-in fade-in duration-500 motion-reduce:animate-none">
              <div className="flex items-center gap-2">
                <StageIcon className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm">{t(`home.path.stages.${station.id}.name`)}</span>
              </div>
              <h3 className="mt-1 max-w-xs text-xl font-semibold leading-tight sm:text-2xl">{t(`home.path.stages.${station.id}.title`)}</h3>
            </div>
          </div>

          <div className="relative mt-2 h-32 sm:h-40" aria-hidden="true">
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full rtl:-scale-x-100">
              {STATIONS.slice(1).map((to, i) => (
                <path key={to.id} d={segmentPath(STATIONS[i], to)} fill="none" vectorEffect="non-scaling-stroke" strokeWidth={i < active ? 3 : 1.5} strokeDasharray={i < active ? undefined : "3 7"} strokeLinecap="round" className={cn("transition-all duration-700", i < active ? "stroke-current opacity-90" : "stroke-current opacity-30")} />
              ))}
            </svg>
            {STATIONS.map((s, i) => (
              <span key={s.id} className={cn("absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[10px] transition-all rtl:translate-x-1/2", i === active ? "border-cta bg-cta text-cta-foreground ring-8 ring-cta/10" : "border-current bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground")} style={{ insetInlineStart: `${s.x}%`, top: `${s.y}%` }}>{i + 1}</span>
            ))}
            <span className="pointer-events-none absolute -translate-x-1/2 transition-all duration-700 ease-in-out motion-reduce:transition-none rtl:translate-x-1/2" style={{ insetInlineStart: `${station.x}%`, top: `calc(${station.y}% - 3rem)` }}>
              <Rocket className="h-7 w-7 rtl:-scale-x-100" strokeWidth={1.5} />
            </span>
          </div>
          <p className="relative text-sm leading-relaxed">{t(`home.path.stages.${station.id}.outcome`)}</p>
        </div>

        <div ref={panel} className="scroll-mb-20 p-5 sm:p-8" data-testid="journey-panel">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("home.path.direct")}</span>
            <span className="text-xs tabular-nums text-muted-foreground">0{active + 1} / 05</span>
          </div>
          <ul key={station.id} className="space-y-2 animate-in fade-in duration-300 motion-reduce:animate-none">
            {station.actions.map(({ key, to }) => {
              const Icon = ICONS[key];
              return (
                <li key={key}>
                  <Link to={to} className="group flex min-h-16 items-center gap-4 rounded-2xl border border-border bg-background px-4 py-3 transition-all hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" /></span>
                    <span className="flex-1 text-sm font-medium text-foreground">{t(`home.path.actions.${key}`)}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 rtl:-rotate-90" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link to={station.course.to} className="mt-5 flex min-h-11 items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
            <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t("home.path.course")} · {station.course.title}</span>
            <ArrowUpRight className="ms-auto h-3.5 w-3.5 shrink-0 rtl:-rotate-90" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeFlightPath;
