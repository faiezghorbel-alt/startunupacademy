import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LayoutDashboard, FlaskConical, Sparkles, UserRound, Bell, ShieldCheck } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { openCopilot, useCopilotState } from "@/lib/copilotStore";

const itemClass = (active: boolean) =>
  cn(
    "relative flex min-h-[56px] w-full min-w-11 flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors",
    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
  );

/** Coral marker for the active tab (active state = action accent). */
const ActiveMark = () => <span className="absolute inset-x-6 top-0 h-0.5 rounded-full bg-cta" aria-hidden />;

/**
 * Mobile-only bottom navigation: 4 essential actions, 44px+ touch targets.
 * Hidden on tablet/desktop (md+).
 */
const BottomNav = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const copilot = useCopilotState();

  const hidden =
    location.pathname.startsWith("/auth") ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/reset-password");
  if (hidden) return null;

  const items = [
    { to: "/dashboard", icon: LayoutDashboard, label: t("mobileNav.cockpit", "Cockpit") },
    { to: "/pole-strategique", icon: FlaskConical, label: t("mobileNav.mvpTools", "Outils MVP") },
  ];

  const accountActive =
    location.pathname.startsWith("/notifications") ||
    location.pathname.startsWith("/profil") ||
    location.pathname.startsWith("/onboarding");

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
      aria-label="Navigation mobile"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ to, icon: Icon, label }) => (
          <li key={to}>
            <NavLink to={to} className={({ isActive }) => itemClass(isActive)}>
              {({ isActive }) => (
                <>
                  {isActive && <ActiveMark />}
                  <Icon className="h-5 w-5" aria-hidden />
                  <span className="max-w-full truncate">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => openCopilot()}
            aria-haspopup="dialog"
            aria-expanded={copilot.open}
            className={cn(itemClass(copilot.open), "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
          >
            {copilot.open && <ActiveMark />}
            <Sparkles className="h-5 w-5" aria-hidden />
            <span className="max-w-full truncate">{t("mobileNav.copilot", "Copilote IA")}</span>
          </button>
        </li>
        <li>
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(itemClass(accountActive), "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
              {accountActive && <ActiveMark />}
              <UserRound className="h-5 w-5" aria-hidden />
              <span className="max-w-full truncate">{t("mobileNav.account", "Profil")}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" className="mb-1 w-56">
              <DropdownMenuItem asChild className="min-h-11">
                <Link to="/notifications">
                  <Bell className="me-2 h-4 w-4" />
                  {t("mobileNav.notifications", "Notifications")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="min-h-11">
                <Link to="/onboarding">
                  <UserRound className="me-2 h-4 w-4" />
                  {t("mobileNav.profile", "Profil")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="min-h-11">
                <Link to="/profil/donnees">
                  <ShieldCheck className="me-2 h-4 w-4" />
                  Mes données (RGPD)
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </li>
      </ul>
    </nav>
  );
};

export default BottomNav;
