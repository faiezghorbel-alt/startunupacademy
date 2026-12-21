import { ArrowRight, CalendarClock, CheckCircle2, MessagesSquare, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";

/** Home hero: the promise (incubate, test, be supported) and an illustrative project card. */
const HomeHero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden gradient-hero py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 end-0 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-40 start-0 h-80 w-80 rounded-full bg-cta/10 blur-3xl" />
      </div>

      <div className="container relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90">
            <Sparkles className="h-4 w-4 text-gold" />
            {t("home.hero.badge")}
          </span>
          <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            {t("home.hero.title1")} <span className="text-gradient-gold">{t("home.hero.titleHighlight")}</span>{" "}
            {t("home.hero.title2")}
          </h1>
          <p className="max-w-xl text-lg text-white/75">{t("home.hero.description")}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild className="group h-14 rounded-full px-8 text-base">
              <Link to={COCKPIT_PATH}>
                {t("home.hero.cta")}
                <ArrowRight className="ms-2 h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-14 rounded-full border-white/30 bg-transparent px-8 text-base text-white hover:bg-white/10 hover:text-white">
              <a href="#parcours">{t("home.hero.secondary")}</a>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-semibold text-white">{t("home.hero.exampleProject")}</p>
            <span className="shrink-0 rounded-full border border-white/20 px-2.5 py-0.5 text-xs text-white/70">
              {t("home.hero.exampleLabel")}
            </span>
          </div>
          <p className="mt-4 text-sm text-white/70">{t("home.hero.exampleStep")}</p>
          <Progress value={43} className="mt-2 h-2 bg-white/15" aria-label={t("home.hero.exampleStep")} />

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/[0.06] p-4">
              <dt className="flex items-center gap-2 text-xs text-white/65">
                <CheckCircle2 className="h-4 w-4 text-pole-green" />
                {t("home.hero.exampleHypotheses")}
              </dt>
              <dd className="mt-1 text-2xl font-bold text-white">4 / 6</dd>
            </div>
            <div className="rounded-xl bg-white/[0.06] p-4">
              <dt className="flex items-center gap-2 text-xs text-white/65">
                <MessagesSquare className="h-4 w-4 text-pole-ai" />
                {t("home.hero.exampleInterviews")}
              </dt>
              <dd className="mt-1 text-2xl font-bold text-white">12</dd>
            </div>
          </dl>

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/[0.06] p-4">
            <CalendarClock className="h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="text-xs text-white/65">{t("home.hero.exampleMentor")}</p>
              <p className="text-sm font-medium text-white">{t("home.hero.exampleMentorValue")}</p>
            </div>
          </div>
          <p className="mt-4 border-s-2 border-cta ps-3 text-sm text-white/85">{t("home.hero.exampleNext")}</p>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
