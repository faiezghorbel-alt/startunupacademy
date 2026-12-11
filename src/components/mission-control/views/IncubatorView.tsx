import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { BarChart3, Building2, ClipboardList, GraduationCap, Inbox, Layers, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { applicationsToReview, dateLocale } from "@/lib/accompanistCockpit";
import { EmptyState, Indicators, Shortcuts, TodoBlock, ViewError } from "./ViewParts";

/**
 * Incubator view: the programs the signed-in user owns (every program for an administrator)
 * and the applications sent to them, read through get_owned_program_applications.
 */
const IncubatorView = ({ userId }: { userId: string }) => {
  const { t, i18n } = useTranslation();
  const { isAdmin, loading: authLoading } = useAuth();
  const locale = dateLocale(i18n.language);
  const v = (key: string, opts?: Record<string, unknown>) => t(`missionControl.views.${key}`, opts) as string;

  const query = useQuery({
    queryKey: ["accompanist", "incubator-view", userId, isAdmin],
    enabled: !authLoading,
    queryFn: async () => {
      let programsQuery = supabase.from("funding_programs").select("id, is_active");
      if (!isAdmin) programsQuery = programsQuery.eq("owner_id", userId);
      const [programs, apps, startups] = await Promise.all([
        programsQuery,
        supabase.rpc("get_owned_program_applications"),
        supabase.from("marketplace_startups").select("id", { count: "exact", head: true }).eq("is_approved", true),
      ]);
      const failed = programs.error || apps.error || startups.error;
      if (failed) throw failed;
      return { programs: programs.data || [], apps: apps.data || [], startups: startups.count || 0 };
    },
  });

  if (query.isError) return <ViewError />;

  const loading = authLoading || query.isLoading;
  const programs = query.data?.programs || [];
  const apps = query.data?.apps || [];
  const review = applicationsToReview(apps);
  const waitingDays = (a: { submission_date?: string | null; created_at?: string | null }) =>
    Math.max(0, Math.floor((Date.now() - new Date(a.submission_date || a.created_at || Date.now()).getTime()) / 86_400_000));

  return (
    <div className="space-y-6" data-testid="incubator-view">
      <Indicators
        loading={loading}
        items={[
          { id: "programs", label: v("incubator.kpiPrograms"), value: programs.filter((p) => p.is_active).length, detail: v(isAdmin ? "incubator.kpiProgramsSubAdmin" : "incubator.kpiProgramsSub"), icon: Layers },
          { id: "received", label: v("incubator.kpiReceived"), value: apps.length, detail: v(isAdmin ? "incubator.kpiReceivedSubAdmin" : "incubator.kpiReceivedSub"), icon: ClipboardList },
          { id: "review", label: v("incubator.kpiReview"), value: review.length, detail: v("incubator.kpiReviewSub"), icon: Inbox, alert: review.length > 0 },
          { id: "startups", label: v("incubator.kpiStartups"), value: query.data?.startups ?? 0, detail: v("incubator.kpiStartupsSub"), icon: Building2 },
        ]}
      />

      {!loading && programs.length === 0 ? (
        <Card data-testid="incubator-no-program">
          <EmptyState
            title={v("incubator.noProgramTitle")}
            text={v("incubator.noProgramDesc")}
            action={isAdmin ? { label: v("incubator.noProgramActionAdmin"), to: "/admin?section=programs" } : { label: v("incubator.noProgramAction"), to: "/financement" }}
          />
        </Card>
      ) : (
        <TodoBlock
          icon={Inbox}
          description={v("incubator.todoDesc")}
          count={review.length}
          loading={loading}
          empty={v("incubator.empty")}
          emptyAction={{ label: v("incubator.emptyAction"), to: "/financement" }}
        >
          <ul className="divide-y">
            {review.map((a) => (
              <li key={a.id} className="py-3" data-testid="incubator-application">
                <p className="text-sm font-medium break-words">{a.program_name}</p>
                <p className="text-xs text-muted-foreground">
                  {v("incubator.submittedOn", { date: new Date(a.submission_date ? `${a.submission_date}T00:00:00` : a.created_at).toLocaleDateString(locale, { dateStyle: "long" }) })}
                  {" · "}<span className="font-medium text-status-warning">{v("incubator.waiting", { count: waitingDays(a) })}</span>
                  {a.amount_requested_tnd != null && <>{" · "}{v("incubator.requested", { amount: Number(a.amount_requested_tnd).toLocaleString(locale) })}</>}
                  {a.stage_at_submission && <>{" · "}{v("incubator.stage", { stage: a.stage_at_submission })}</>}
                </p>
              </li>
            ))}
          </ul>
        </TodoBlock>
      )}

      <Shortcuts
        items={[
          ...(isAdmin ? [{ to: "/admin", icon: BarChart3, title: v("incubator.scAdmin"), desc: v("incubator.scAdminDesc") }] : []),
          { to: "/financement", icon: GraduationCap, title: v("incubator.scPrograms"), desc: v("incubator.scProgramsDesc") },
          { to: "/annuaire", icon: Users, title: v("incubator.scDirectory"), desc: v("incubator.scDirectoryDesc") },
          { to: "/marketplace", icon: Building2, title: v("incubator.scMarket"), desc: v("incubator.scMarketDesc") },
        ]}
      />
    </div>
  );
};

export default IncubatorView;
