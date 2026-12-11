import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import logoStartunup from "@/assets/logo_startunup_new.png";

/** About page. Every text is one the site already shows (home hero, footer); nothing is invented here. */
const AboutPage = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container max-w-3xl py-12 md:py-16 pb-24 space-y-10">
        <header className="space-y-5">
          <img src={logoStartunup} alt="StarTunUp Academy" className="h-16 w-auto" />
          <p className="text-sm font-medium text-primary">{t("hero.badge")}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">{t("footer.about")} — StarTunUp Academy</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{t("footer.description")}</p>
          <p className="text-muted-foreground leading-relaxed">{t("hero.description")}</p>
        </header>

        <section className="rounded-xl border border-border bg-card p-6 space-y-2">
          <p className="text-sm text-muted-foreground">{t("footer.designedBy")}</p>
          <p className="text-lg font-semibold text-foreground">Faiez GHORBEL</p>
          <p className="text-sm text-muted-foreground">{t("footer.expertTitle")}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">{t("footer.contact")}</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary shrink-0" /><span>Tunis, Tunisie</span></li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <a href="mailto:startunupacademy1@gmail.com" className="hover:text-primary transition-colors break-all">startunupacademy1@gmail.com</a>
            </li>
          </ul>
        </section>

        <Button asChild>
          <Link to="/formations">{t("hero.explore")}</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
