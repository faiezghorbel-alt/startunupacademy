import { ArrowUpRight, Banknote, GraduationCap, LineChart, Network, Scale, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
const SPACES = [
  { key: "funding", icon: Banknote, to: "/financement" },
  { key: "startupAct", icon: Scale, to: "/ecosysteme" },
  { key: "intelligence", icon: LineChart, to: "/market-intelligence" },
  { key: "ecosystem", icon: Network, to: "/annuaire" },
  { key: "community", icon: Users2, to: "/communaute" },
  { key: "academy", icon: GraduationCap, to: "/formations" },
];
const HomeMore = () => {
  const { t } = useTranslation();
  return (
    <section className="container pb-14" aria-labelledby="home-explore">
      <div className="mb-5 flex items-center gap-4"><h2 id="home-explore" className="shrink-0 text-sm font-medium text-muted-foreground">{t("home.portal.explore")}</h2><div className="h-px flex-1 bg-border" /></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {SPACES.map(({ key, icon: Icon, to }) => <Link key={key} to={to} className="group flex min-h-24 items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/30 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-4 sm:p-5">
          <Icon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
          <span className="flex-1 text-sm font-medium text-foreground sm:text-base">{t(`home.portal.${key}`)}</span>
          <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-muted-foreground rtl:-rotate-90 sm:block" aria-hidden="true" />
        </Link>)}
      </div>
    </section>
  );
};
export default HomeMore;
