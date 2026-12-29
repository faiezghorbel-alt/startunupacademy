import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import Logo from "@/components/Logo";
import { COCKPIT_PATH } from "@/components/navigation/navConfig";

const Footer = () => {
  const { t } = useTranslation();
  const groups = [
    { title: t("footer.platform"), links: [
      { to: COCKPIT_PATH, label: t("home.portal.incubation") },
      { to: "/pole-strategique", label: t("home.portal.tests") },
      { to: "/mentors", label: t("home.portal.support") },
      { to: "/formations", label: t("home.portal.academy") },
    ] },
    { title: t("footer.discover"), links: [
      { to: "/annuaire", label: t("home.portal.ecosystem") },
      { to: "/financement", label: t("home.portal.funding") },
      { to: "/communaute", label: t("home.portal.community") },
      { to: "/a-propos", label: t("footer.about") },
    ] },
  ];
  return (
    <footer className="border-t border-border bg-secondary/40 pb-20 md:pb-0">
      <div className="container">
        <div className="grid gap-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-12 lg:py-12">
          <div className="min-w-0">
            <Link to="/" className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Logo className="h-12 max-w-full" /></Link>
            <p className="mt-4 max-w-56 text-sm leading-relaxed text-muted-foreground">{t("footer.description")}</p>
          </div>
          {groups.map(group => <nav key={group.title} aria-label={group.title}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">{group.title}</h2>
            <ul>{group.links.map(link => <li key={link.to}><Link to={link.to} className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:underline">{link.label}</Link></li>)}</ul>
          </nav>)}
          <div className="min-w-0">
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-wider text-foreground">{t("footer.contact")}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 shrink-0 text-primary" />{t("footer.location")}</div>
            <a href="mailto:startunupacademy1@gmail.com" className="mt-4 flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/40"><Mail className="h-4 w-4 shrink-0 text-primary" /><span className="min-w-0 break-all">startunupacademy1@gmail.com</span><ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground rtl:-rotate-90" /></a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-border py-5 text-xs text-muted-foreground lg:flex-row lg:items-center">
          <p>{t("footer.rights")}</p>
          <nav aria-label={t("footer.legal")} className="flex flex-wrap gap-x-5">
            <Link className="inline-flex min-h-9 items-center hover:text-primary" to="/legal/terms">{t("footer.terms")}</Link>
            <Link className="inline-flex min-h-9 items-center hover:text-primary" to="/legal/privacy">{t("footer.privacy")}</Link>
            <Link className="inline-flex min-h-9 items-center hover:text-primary" to="/legal/cookies">{t("footer.cookies")}</Link>
            <Link className="inline-flex min-h-9 items-center hover:text-primary" to="/profil/consentement">{t("footer.consent")}</Link>
          </nav>
        </div>
        <p className="border-t border-border/60 py-4 text-xs text-muted-foreground">{t("footer.designedBy")} <span className="font-medium text-foreground">Faiez GHORBEL</span><span className="mt-1 block text-[11px]">{t("footer.expertTitle")}</span></p>
      </div>
    </footer>
  );
};
export default Footer;
