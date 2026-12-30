import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight, Banknote, BadgeCheck, CalendarDays, FlaskConical, FolderLock, KeyRound, LayoutDashboard, LineChart,
  MessagesSquare, Network, PanelsTopLeft, Pause, Play, Rocket, Scale, Store, UserPlus, Users,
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
    // On small screens the stage's tools sit below the fold: bring them into view.
    window.requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  return (
    <section
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-card"
      aria-label={t("home.path.journey")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="flex items-center justify-between gap-3 px-4 pt-2 sm:px-6 sm:pt-3">
        <h2 className="text-lg font-semibold text-foreground sm:text-xl">{t("home.path.question")}</h2>
        {chosen < 0 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t(paused ? "home.path.play" : "home.path.pause")}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>

      <div className="relative mx-2 mt-3 h-32 sm:mx-6 sm:h-36 lg:h-40">
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full rtl:-scale-x-100" aria-hidden="true">
          {STATIONS.slice(1).map((to, i) => (
            <path
              key={to.id}
              d={segmentPath(STATIONS[i], to)}
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth={i < active ? 4 : 2}
              strokeDasharray={i < active ? undefined : "4 8"}
              strokeLinecap="round"
              className={cn("transition-colors duration-500", i < active ? "stroke-cta" : "stroke-muted-foreground/50")}
            />
          ))}
        </svg>

        <span
          className="pointer-events-none absolute -translate-x-1/2 transition-all duration-700 ease-in-out motion-reduce:transition-none rtl:translate-x-1/2"
          style={{ insetInlineStart: `${station.x}%`, top: `calc(${station.y}% - 3.5rem)` }}
          aria-hidden="true"
        >
          <Rocket className="h-8 w-8 text-primary rtl:-scale-x-100" strokeWidth={1.5} />
        </span>

        <ol>
          {STATIONS.map((s, i) => (
            <li
              key={s.id}
              className="absolute w-1/5 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2"
              style={{ insetInlineStart: `${s.x}%`, top: `${s.y}%` }}
            >
              <button
                type="button"
                onClick={() => choose(s.id)}
                aria-current={i === active ? "step" : undefined}
                className="group relative mx-auto flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    "flex items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300",
                    i === active
                      ? "h-11 w-11 border-cta bg-cta text-cta-foreground"
                      : i < active
                        ? "h-8 w-8 border-cta bg-card text-foreground"
                        : "h-8 w-8 border-border bg-card text-muted-foreground group-hover:border-primary",
                  )}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "absolute top-full mt-0.5 whitespace-nowrap text-[11px] sm:text-sm",
                    i === active ? "font-semibold text-foreground" : "text-muted-foreground",
                  )}
                >
                  {t(`home.path.stages.${s.id}.name`)}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div ref={panel} className="scroll-mb-20">
      <div
        key={station.id}
        className="mt-6 grid gap-3 border-t border-border p-4 animate-in fade-in duration-500 motion-reduce:animate-none sm:p-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center"
        data-testid="journey-panel"
      >
        <div className={cn("ps-4", station.line)}>
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">{t(`home.path.stages.${station.id}.title`)}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{t(`home.path.stages.${station.id}.outcome`)}</p>
          <Link
            to={station.course.to}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm text-primary underline-offset-4 hover:underline"
          >
            <KeyRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t("home.path.course")} : {station.course.title}
          </Link>
        </div>
        <ul className="grid gap-2 sm:grid-cols-3 sm:gap-3">
          {station.actions.map(({ key, to }) => {
            const Icon = ICONS[key];
            return (
              <li key={key}>
                <Link
                  to={to}
                  className="group flex h-full items-center gap-3 rounded-2xl border border-border bg-background p-3 transition-all hover:border-primary/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-col sm:items-start sm:p-4"
                >
                  <span className="flex w-auto items-center justify-between gap-2 sm:w-full">
                    <Icon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    <ArrowUpRight className="hidden h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 rtl:-rotate-90 sm:block" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{t(`home.path.actions.${key}`)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      </div>
    </section>
  );
};

export default HomeFlightPath;
