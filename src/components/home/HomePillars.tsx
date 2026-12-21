import { ArrowRight, Check, FlaskConical, HeartHandshake, Route, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";

type PillarText = { title: string; desc: string; points: string[]; cta: string };

const PILLARS: { icon: LucideIcon; to: string; line: string; tone: string }[] = [
  { icon: Route, to: COCKPIT_PATH, line: "pole-line-academy", tone: "bg-pole-academy/10 text-pole-academy" },
  { icon: FlaskConical, to: "/pole-strategique", line: "pole-line-ai", tone: "bg-pole-ai/10 text-pole-ai" },
  { icon: HeartHandshake, to: "/mentors", line: "pole-line-green", tone: "bg-pole-green/10 text-pole-green" },
];

/** The three core services of the platform: incubation path, tests, support. */
const HomePillars = () => {
  const { t } = useTranslation();
  const items = t("home.pillars.items", { returnObjects: true }) as PillarText[];

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            {t("home.pillars.badge")}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">{t("home.pillars.title")}</h2>
          <p className="text-muted-foreground">{t("home.pillars.description")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const text = items[i];
            return (
              <article key={pillar.to} className={cn("flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card", pillar.line)}>
                <div className={cn("mb-5 flex h-12 w-12 items-center justify-center rounded-xl", pillar.tone)}>
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{text.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text.desc}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {text.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-pole-green" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link to={pillar.to} className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  {text.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomePillars;
