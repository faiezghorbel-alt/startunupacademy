import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";

type StepText = { name: string; desc: string };

/** The 7 steps of the incubation path, in order. */
const HomeJourney = () => {
  const { t } = useTranslation();
  const steps = t("home.journey.steps", { returnObjects: true }) as StepText[];

  return (
    <section id="parcours" className="scroll-mt-20 bg-muted/30 py-16 lg:py-20">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            {t("home.journey.badge")}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">{t("home.journey.title")}</h2>
          <p className="text-muted-foreground">{t("home.journey.description")}</p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.name} className="rounded-2xl border border-border bg-card p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold text-foreground">{step.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-5">
            <p className="font-semibold text-foreground">{t("home.journey.result")}</p>
            <Button asChild className="mt-4 w-full">
              <Link to={COCKPIT_PATH}>
                {t("home.journey.cta")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default HomeJourney;
