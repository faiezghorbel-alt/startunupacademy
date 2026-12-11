import { useState } from "react";
import { openCopilot } from "@/lib/copilotStore";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, Shield, Search, LogIn, LogOut, UserRound, LayoutDashboard, Sparkles } from "lucide-react";
import MfaSetup from "@/components/MfaSetup";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SearchDialog from "@/components/SearchDialog";
import NotificationBell from "@/components/NotificationBell";
import StageContextBar from "@/components/navigation/StageContextBar";
import { KindBadge, KindLegend } from "@/components/navigation/KindBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import logoStartunup from "@/assets/logo_startunup_new.png";
import { useAuth } from "@/hooks/useAuth";
import { useFounderStage } from "@/hooks/useFounderStage";
import {
  ACADEMY_NAV,
  ACCOUNT_NAV,
  COCKPIT_PATH,
  COMMUNITY_NAV,
  ECOSYSTEM_NAV,
  JOURNEY_NAV,
  journeyStageForFounder,
  type NavItem,
  type PoleKey,
} from "@/components/navigation/navConfig";

const POLE_LINE: Record<PoleKey, string> = {
  academy: "pole-line-academy",
  ai: "pole-line-ai",
  legal: "pole-line-legal",
  green: "pole-line-green",
};

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const Header = () => {
  const { t } = useTranslation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof window !== "undefined" ? document.documentElement.classList.contains("dark") : false
  );
  const location = useLocation();
  const { isAdmin, user, signOut } = useAuth();
  const { stage, setStage } = useFounderStage();
  const recommendedStage = journeyStageForFounder(stage);

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const simpleGroups: { key: string; label: string; items: NavItem[] }[] = [
    { key: "ecosystem", label: t("nav.ecosystemTn", "Écosystème Tunisie"), items: ECOSYSTEM_NAV },
    { key: "community", label: t("nav.community", "Communauté"), items: COMMUNITY_NAV },
  ];

  const isCurrent = (to: string) => location.pathname === to;
  const closeMobile = () => setMobileMenuOpen(false);

  const menuLink = (item: NavItem) => (
    <li key={item.to + item.title}>
      <NavigationMenuLink asChild>
        <Link
          to={item.to}
          aria-current={isCurrent(item.to) ? "page" : undefined}
          className={cn(
            "block rounded-md px-3 py-2 transition-colors hover:bg-accent focus:bg-accent focus:outline-none",
            isCurrent(item.to) && "bg-accent"
          )}
        >
          <div className="text-sm font-medium text-foreground">{item.title}</div>
          {item.desc && <p className="text-xs text-muted-foreground">{item.desc}</p>}
        </Link>
      </NavigationMenuLink>
    </li>
  );

  const academyLink = (item: NavItem) => (
    <li key={item.to + item.title}>
      <NavigationMenuLink asChild>
        <Link
          to={item.to}
          title={item.desc}
          aria-current={isCurrent(item.to) ? "page" : undefined}
          className={cn(
            "flex min-h-9 items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus:bg-accent focus:outline-none",
            isCurrent(item.to) && "bg-accent"
          )}
        >
          {item.kind && <KindBadge kind={item.kind} />}
          <span className="min-w-0">{item.title}</span>
        </Link>
      </NavigationMenuLink>
    </li>
  );

  const mobileLink = (item: NavItem) => (
    <li key={item.to + item.title}>
      <Link
        to={item.to}
        onClick={closeMobile}
        aria-current={isCurrent(item.to) ? "page" : undefined}
        className={cn(
          "flex min-h-11 items-center gap-2 rounded-md px-3 text-sm text-foreground hover:bg-accent",
          isCurrent(item.to) && "bg-accent font-medium"
        )}
      >
        {item.kind && <KindBadge kind={item.kind} />}
        {item.title}
      </Link>
    </li>
  );

  const stageHeading = (id: number, title: string) => (
    <span className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {t("nav.stageLabel", "Stade")} {id}
      </span>
      {recommendedStage === id && (
        <Badge className="border-transparent bg-cta px-2 py-0 text-[10px] text-cta-foreground hover:bg-cta">
          {t("nav.recommended", "Recommandé")}
        </Badge>
      )}
      <span className="basis-full text-sm font-semibold text-primary">{title}</span>
    </span>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
        <div className="container flex h-16 items-center justify-between gap-2">
          <Link to="/" className="flex shrink-0 items-center" aria-label="StarTunUp Academy">
            <img src={logoStartunup} alt="StarTunUp Academy" className="h-10 w-auto" />
          </Link>

          {/* Desktop: 4 main entries */}
          <NavigationMenu className="hidden flex-1 justify-center xl:flex">
            <NavigationMenuList className="gap-0.5">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to={COCKPIT_PATH}
                    aria-current={isCurrent(COCKPIT_PATH) ? "page" : undefined}
                    className={cn(navigationMenuTriggerStyle(), "gap-1.5 px-3 text-primary")}
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden />
                    {t("nav.myProject", "Mon Projet")}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 text-primary">{t("nav.academy", "Académie")}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[980px] p-5" data-testid="academy-menu">
                    <KindLegend className="mb-4 border-b border-border pb-3" />
                    <div className="grid grid-cols-5 gap-4">
                      {JOURNEY_NAV.map((s) => (
                        <section key={s.id} aria-label={s.title}>
                          <div className={cn("mb-2 ps-3", POLE_LINE[s.pole])}>
                            {stageHeading(s.id, t(s.titleKey, s.title))}
                          </div>
                          <ul className="space-y-0.5">{s.items.map(academyLink)}</ul>
                        </section>
                      ))}
                      <section aria-label={t("nav.catalog", "Catalogue & ressources")}>
                        <div className="mb-2 border-s-4 border-s-border ps-3">
                          <span className="text-sm font-semibold text-primary">{t("nav.catalog", "Catalogue & ressources")}</span>
                        </div>
                        <ul className="space-y-0.5">{ACADEMY_NAV.map(academyLink)}</ul>
                      </section>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {simpleGroups.map((g) => (
                <NavigationMenuItem key={g.key}>
                  <NavigationMenuTrigger className="px-3 text-primary">{g.label}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[460px] grid-cols-2 gap-1 p-4">{g.items.map(menuLink)}</ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-10 w-44 items-center gap-2 rounded-full border border-border bg-muted/60 px-3 text-sm text-muted-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:flex"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden />
              <span className="flex-1 truncate text-start">{t("nav.searchTools", "Rechercher un outil…")}</span>
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] font-medium text-foreground">
                {isMac ? "⌘K" : "Ctrl K"}
              </kbd>
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-full xl:hidden"
              onClick={() => setSearchOpen(true)}
              aria-label={`${t("nav.search", "Rechercher")} (${isMac ? "⌘K" : "Ctrl K"})`}
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="hidden h-11 w-11 rounded-full md:inline-flex xl:h-9 xl:w-9"
              onClick={() => openCopilot()}
              aria-label="Copilote IA"
              title="Copilote IA"
            >
              <Sparkles className="h-4 w-4" />
            </Button>

            <div className="hidden items-center gap-1.5 xl:flex">
              <NotificationBell />
              <LanguageSwitcher />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="h-11 w-11 rounded-full xl:h-9 xl:w-9"
              aria-label={isDark ? "Mode clair" : "Mode sombre"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <div className="hidden items-center gap-1.5 xl:flex">
              {user ? (
                <>
                  {/* Below 2xl the 2FA button shows its icon only, so the account menu stays on screen. */}
                  <div className="contents max-2xl:[&>button]:h-9 max-2xl:[&>button]:w-9 max-2xl:[&>button]:gap-0 max-2xl:[&>button]:rounded-full max-2xl:[&>button]:p-0 max-2xl:[&>button]:text-[0px]">
                    <MfaSetup />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="h-9 w-9 rounded-full" aria-label={t("nav.account", "Mon compte")}>
                        <UserRound className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-60">
                      <DropdownMenuLabel className="truncate text-xs font-normal text-muted-foreground">{user.email}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {ACCOUNT_NAV.map((item) => (
                        <DropdownMenuItem key={item.to} asChild>
                          <Link to={item.to}>{item.title}</Link>
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onSelect={() => signOut()} className="text-destructive focus:text-destructive">
                        <LogOut className="me-2 h-4 w-4" />
                        {t("nav.logout")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <Button variant="default" size="sm" className="h-9 rounded-full px-4" asChild>
                  <Link to="/auth">
                    <LogIn className="me-1.5 h-4 w-4" />
                    {t("nav.login")}
                  </Link>
                </Button>
              )}
              {isAdmin && (
                <Button variant="destructive" size="icon" className="h-9 w-9 rounded-full" asChild>
                  <Link to="/admin" aria-label="Admin">
                    <Shield className="h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-full xl:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={t("nav.menu", "Menu")}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        {mobileMenuOpen && (
          <nav
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background xl:hidden"
            aria-label={t("nav.menu", "Menu")}
          >
            <div className="container space-y-4 py-4">
              <Link
                to={COCKPIT_PATH}
                onClick={closeMobile}
                className="flex min-h-11 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden />
                {t("nav.myProject", "Mon Projet")}
              </Link>

              <Accordion type="single" collapsible defaultValue="academy">
                <AccordionItem value="academy">
                  <AccordionTrigger className="min-h-11 px-3 text-sm font-semibold text-primary">
                    {t("nav.academy", "Académie")}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4">
                    <KindLegend className="px-3" />
                    {JOURNEY_NAV.map((s) => (
                      <section key={s.id} aria-label={s.title}>
                        <div className={cn("mb-1 ms-3 ps-3", POLE_LINE[s.pole])}>
                          {stageHeading(s.id, t(s.titleKey, s.title))}
                        </div>
                        <ul>{s.items.map(mobileLink)}</ul>
                      </section>
                    ))}
                    <section aria-label={t("nav.catalog", "Catalogue & ressources")}>
                      <div className="mb-1 ms-3 border-s-4 border-s-border ps-3">
                        <span className="text-sm font-semibold text-primary">{t("nav.catalog", "Catalogue & ressources")}</span>
                      </div>
                      <ul>{ACADEMY_NAV.map(mobileLink)}</ul>
                    </section>
                  </AccordionContent>
                </AccordionItem>
                {simpleGroups.map((g) => (
                  <AccordionItem key={g.key} value={g.key}>
                    <AccordionTrigger className="min-h-11 px-3 text-sm font-semibold text-primary">{g.label}</AccordionTrigger>
                    <AccordionContent>
                      <ul>{g.items.map(mobileLink)}</ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
                {user && (
                  <AccordionItem value="account">
                    <AccordionTrigger className="min-h-11 px-3 text-sm font-semibold text-primary">
                      {t("nav.account", "Mon compte")}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul>{ACCOUNT_NAV.map(mobileLink)}</ul>
                    </AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>

              <div className="flex items-center justify-between gap-3 px-3">
                <LanguageSwitcher />
                {user && <NotificationBell />}
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-4">
                {user ? (
                  <>
                    <p className="truncate text-center text-sm text-muted-foreground">{user.email}</p>
                    <Button variant="outline" className="h-12 w-full rounded-full font-medium" onClick={() => { signOut(); closeMobile(); }}>
                      <LogOut className="me-2 h-4 w-4" />
                      {t("nav.logout")}
                    </Button>
                  </>
                ) : (
                  <Button variant="default" className="h-12 w-full rounded-full font-medium" asChild>
                    <Link to="/auth" onClick={closeMobile}>
                      <LogIn className="me-2 h-4 w-4" />
                      {t("nav.login")}
                    </Link>
                  </Button>
                )}
                {isAdmin && (
                  <Button variant="destructive" className="h-12 w-full rounded-full font-bold" asChild>
                    <Link to="/admin" onClick={closeMobile}>
                      <Shield className="me-2 h-4 w-4" />
                      Admin
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>

      <StageContextBar stage={stage} onStageChange={setStage} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

export default Header;
