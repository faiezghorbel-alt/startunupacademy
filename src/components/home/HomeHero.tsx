import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";

const HomeHero = () => {
  const { t } = useTranslation();
  return (
    <section className="container flex flex-col gap-6 pb-8 pt-10 sm:flex-row sm:items-end sm:justify-between lg:pt-14">
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">StarTunUp Academy</p>
        <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{t("home.portal.title")}</h1>
      </div>
      <Button asChild size="lg" className="w-fit shrink-0 rounded-full px-6">
        <Link to={COCKPIT_PATH}>{t("home.hero.cta")}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
      </Button>
    </section>
  );
};
export default HomeHero;
