import { ArrowUpRight, Check, FlaskConical, HeartHandshake, Route } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";
import { cn } from "@/lib/utils";

const PILLARS = [
  { key: "incubation", to: COCKPIT_PATH, icon: Route, line: "pole-line-academy" },
  { key: "tests", to: "/pole-strategique", icon: FlaskConical, line: "pole-line-ai" },
  { key: "support", to: "/mentors", icon: HeartHandshake, line: "pole-line-green" },
];

const HomePillars = () => {
  const { t } = useTranslation();
  return (
    <section className="container pb-10" aria-label={t("home.portal.mainSpaces")}>
      <div className="grid gap-4 md:grid-cols-3">
        {PILLARS.map(({ key, to, icon: Icon, line }, i) => (
          <Link to={to} key={key} className={cn("group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-[290px]", line)}>
            <div className="relative flex h-36 items-center justify-center rounded-2xl bg-secondary/60" aria-hidden="true">
              <div className="absolute h-28 w-28 rounded-full border border-primary/10" />
              <div className="absolute h-20 w-20 rounded-full border border-primary/15" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-card transition-transform duration-300 group-hover:scale-110"><Icon className="h-8 w-8" strokeWidth={1.4} /></div>
              {i === 0 && <><span className="absolute start-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-card text-primary shadow-sm"><Check className="h-3.5 w-3.5" /></span><span className="absolute bottom-5 end-5 h-2 w-12 rounded-full bg-primary/20" /></>}
              {i === 1 && <><span className="absolute start-6 bottom-5 h-5 w-1.5 rounded-full bg-primary/20" /><span className="absolute start-9 bottom-5 h-8 w-1.5 rounded-full bg-primary/30" /><span className="absolute start-12 bottom-5 h-11 w-1.5 rounded-full bg-primary/40" /></>}
              {i === 2 && <><span className="absolute start-5 top-6 h-4 w-8 rounded-full border border-primary/20 bg-card" /><span className="absolute bottom-6 end-5 h-4 w-8 rounded-full border border-primary/20 bg-card" /></>}
            </div>
            <div className="mt-6 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">{t(`home.portal.${key}`)}</h2>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:bg-secondary"><ArrowUpRight className="h-5 w-5 rtl:-rotate-90" /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
export default HomePillars;
