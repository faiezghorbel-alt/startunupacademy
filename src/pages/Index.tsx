import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, GraduationCap, HeartHandshake, Network, Play, Users2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WelcomeVideoModal from "@/components/WelcomeVideoModal";
import HomeFlightPath from "@/components/home/HomeFlightPath";
import { Button } from "@/components/ui/button";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";

/** The rest of the platform, courses last. */
const SPACES = [
  { key: "community", icon: Users2, to: "/communaute" },
  { key: "ecosystem", icon: Network, to: "/ecosysteme" },
  { key: "academy", icon: GraduationCap, to: "/formations" },
];

/** Home: the whole founder journey on one screen; the intro video only plays on request. */
const Index = () => {
  const { t } = useTranslation();
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container flex-1 space-y-5 py-5 lg:space-y-6 lg:py-10">
        <div className="home-blue-intro relative isolate flex flex-col gap-5 overflow-hidden rounded-[2rem] border border-primary/10 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground"><span className="h-px w-8 bg-primary" aria-hidden="true" />{t("home.path.eyebrow")}</p>
            <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">{t("home.path.title")}</h1>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t("home.path.subtitle")}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link to={COCKPIT_PATH}>
                {t("home.path.actions.cockpit")}
                <ArrowRight className="rtl:rotate-180" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full border-transparent bg-transparent px-5" onClick={() => setVideoOpen(true)}>
              <Play /> {t("home.path.video")}
            </Button>
          </div>
        </div>

        <HomeFlightPath />

        <Link
          to="/mentors"
          className="group flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-secondary/60 px-4 py-3 pole-line-green transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <HeartHandshake className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
          <span className="flex-1 text-sm font-medium text-foreground sm:text-base">{t("home.path.support")}</span>
          <span className="flex items-center gap-1 text-sm text-primary">
            {t("home.path.supportCta")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
          </span>
        </Link>

        <nav aria-label={t("home.portal.explore")} className="grid grid-cols-3 gap-3">
          {SPACES.map(({ key, icon: Icon, to }) => (
            <Link
              key={key}
              to={to}
              className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card p-3 text-center transition-colors hover:border-primary/30 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:gap-3 sm:p-4"
            >
              <Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-xs font-medium text-foreground sm:text-sm">{t(`home.portal.${key}`)}</span>
            </Link>
          ))}
        </nav>
      </main>
      <Footer />
      {videoOpen && <WelcomeVideoModal onClose={() => setVideoOpen(false)} />}
    </div>
  );
};

export default Index;
