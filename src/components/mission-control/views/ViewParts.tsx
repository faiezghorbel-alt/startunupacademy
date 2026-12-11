import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export interface IndicatorItem {
  id: string;
  label: string;
  value: ReactNode;
  detail: string;
  icon: LucideIcon;
  /** Amber icon and value: something needs attention. */
  alert?: boolean;
}

/** Four indicators of a role view: white cards, thin border, primary-blue icons (amber = alert). */
export function Indicators({ items, loading }: { items: IndicatorItem[]; loading: boolean }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" data-testid="view-indicators">
      {loading
        ? [0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28 rounded-lg" />)
        : items.map((k) => (
            <Card key={k.id} className="p-4 flex flex-col gap-1" data-testid={`view-kpi-${k.id}`}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">{k.label}</p>
                <k.icon className={`h-5 w-5 shrink-0 ${k.alert ? "text-status-warning" : "text-primary"}`} aria-hidden />
              </div>
              <p className={`text-2xl font-bold leading-tight ${k.alert ? "text-status-warning" : ""}`}>{k.value}</p>
              <p className="text-xs text-muted-foreground">{k.detail}</p>
            </Card>
          ))}
    </div>
  );
}

/** "À traiter" block; `children` is the list, shown only when `count` > 0, otherwise the empty state with its action. */
export function TodoBlock({
  icon: Icon, description, count, loading, empty, emptyAction, children,
}: {
  icon: LucideIcon; description: string; count: number; loading: boolean;
  empty: string; emptyAction: { label: string; to: string; onClick?: () => void }; children: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <Card data-testid="view-todo">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className={`h-4 w-4 ${count > 0 ? "text-status-warning" : "text-primary"}`} aria-hidden />
          {t("missionControl.views.common.todo")}
          {count > 0 && <span className="rounded-full border border-status-warning/40 px-2 text-xs font-semibold text-status-warning">{count}</span>}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-16 rounded-md" />
        ) : count === 0 ? (
          <EmptyState text={empty} action={emptyAction} />
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
}

export function EmptyState({ title, text, action }: { title?: string; text: string; action: { label: string; to: string; onClick?: () => void } }) {
  return (
    <div className="py-4 text-center space-y-3">
      {title && <p className="text-sm font-semibold">{title}</p>}
      <p className="text-sm text-muted-foreground">{text}</p>
      <Button asChild size="sm" variant="outline">
        <Link to={action.to} onClick={action.onClick}>{action.label}</Link>
      </Button>
    </div>
  );
}

export interface Shortcut {
  to: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  onClick?: () => void;
}

export function Shortcuts({ items }: { items: Shortcut[] }) {
  const { t } = useTranslation();
  return (
    <section aria-label={t("missionControl.views.common.shortcuts")} data-testid="view-shortcuts">
      <h3 className="mb-2 text-sm font-semibold">{t("missionControl.views.common.shortcuts")}</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((s) => (
          <Link key={s.to} to={s.to} onClick={s.onClick} className="group flex min-h-11 items-center gap-3 rounded-lg border bg-card p-3 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <s.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">{s.title}</span>
              <span className="block truncate text-xs text-muted-foreground">{s.desc}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground rtl:rotate-180 group-hover:text-primary" aria-hidden />
          </Link>
        ))}
      </div>
    </section>
  );
}

export const ViewError = () => {
  const { t } = useTranslation();
  return <p role="alert" className="text-sm text-status-danger">{t("missionControl.views.common.loadError")}</p>;
};

/** Scrolls to a section of the cockpit (the hash alone does not scroll inside the single-page app). */
export const scrollToSection = (id: string) => () => {
  window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
};
