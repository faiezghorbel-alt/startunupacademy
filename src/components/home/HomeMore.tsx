import { ArrowRight, Banknote, GraduationCap, LineChart, Scale, Users2, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

type ItemText = { title: string; desc: string };

const LINKS: { icon: LucideIcon; to: string }[] = [
  { icon: Banknote, to: "/financement" },
  { icon: Scale, to: "/ecosysteme" },
  { icon: LineChart, to: "/market-intelligence" },
  { icon: Users2, to: "/communaute" },
];

/** Secondary services, then the courses presented as a support to the project. */
const HomeMore = () => {
  const { t } = useTranslation();
  const items = t("home.more.items", { returnObjects: true }) as ItemText[];

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container space-y-10">
        <div className="max-w-2xl">
          <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">{t("home.more.title")}</h2>
          <p className="text-muted-foreground">{t("home.more.description")}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((link, i) => (
            <Link key={link.to} to={link.to} className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
              <link.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary">{items[i].title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{items[i].desc}</p>
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-muted/40 p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pole-academy/10 text-pole-academy">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{t("home.more.formationsTitle")}</h3>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{t("home.more.formationsDesc")}</p>
            </div>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link to="/formations">
              {t("home.more.formationsCta")}
              <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HomeMore;
