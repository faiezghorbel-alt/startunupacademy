import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BarChart3, Building2, ClipboardList, GraduationCap, Inbox, Layers, MessagesSquare, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { applicationsToReview, dateLocale, nextApplicationStatuses, type ApplicationDecision } from "@/lib/accompanistCockpit";
import { EmptyState, Indicators, Shortcuts, TodoBlock, ViewError } from "./ViewParts";

interface OwnedApp {
  id: string;
  program_name: string;
  status: string;
  submission_date: string | null;
  amount_requested_tnd: number | null;
  stage_at_submission: string | null;
  created_at: string;
  founder_name: string | null;
  startup_name: string | null;
}

/**
 * Incubator view: the programs the signed-in user owns (every program for an administrator)
 * and the applications sent to them, read and decided through database functions only.
 */
const IncubatorView = ({ userId }: { userId: string }) => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAdmin, loading: authLoading } = useAuth();
  const [busy, setBusy] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<{ app: OwnedApp; status: "accepted" | "rejected" } | null>(null);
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
        supabase.rpc("get_owned_program_applications_detailed"),
        supabase.from("marketplace_startups").select("id", { count: "exact", head: true }).eq("is_approved", true),
      ]);
      const failed = programs.error || apps.error || startups.error;
      if (failed) throw failed;
      return { programs: programs.data || [], apps: (apps.data || []) as OwnedApp[], startups: startups.count || 0 };
    },
  });

  const decide = async (app: OwnedApp, status: ApplicationDecision) => {
    setBusy(app.id);
    const { error } = await supabase.rpc("set_owned_application_status", { _application_id: app.id, _status: status });
    setBusy(null);
    if (error) {
      toast({ title: v("incubator.saveError"), variant: "destructive" });
      return;
    }
    toast({ title: v(`incubator.saved.${status}`) });
    queryClient.invalidateQueries({ queryKey: ["accompanist"] });
  };

  if (query.isError) return <ViewError />;

  const loading = authLoading || query.isLoading;
  const programs = query.data?.programs || [];
  const apps = query.data?.apps || [];
  const review = applicationsToReview(apps);
  const inInterview = apps.filter((a) => a.status === "interview");
  const waitingDays = (a: OwnedApp) => Math.max(0, Math.floor((Date.now() - new Date(a.submission_date || a.created_at).getTime()) / 86_400_000));

  const row = (a: OwnedApp, testId: string) => {
    const allowed = nextApplicationStatuses(a.status);
    return (
      <li key={a.id} className="flex flex-wrap items-center gap-3 py-3" data-testid={testId}>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium break-words">{a.program_name}</p>
          <p className="text-xs text-foreground break-words">
            {a.founder_name ? v("incubator.founder", { name: a.founder_name }) : v("incubator.founderUnknown")}
            {a.startup_name && <>{" · "}{v("incubator.startup", { name: a.startup_name })}</>}
          </p>
          <p className="text-xs text-muted-foreground">
            {v("incubator.submittedOn", { date: new Date(a.submission_date ? `${a.submission_date}T00:00:00` : a.created_at).toLocaleDateString(locale, { dateStyle: "long" }) })}
            {" · "}<span className="font-medium text-status-warning">{v("incubator.waiting", { count: waitingDays(a) })}</span>
            {a.amount_requested_tnd != null && <>{" · "}{v("incubator.requested", { amount: Number(a.amount_requested_tnd).toLocaleString(locale) })}</>}
            {a.stage_at_submission && <>{" · "}{v("incubator.stage", { stage: a.stage_at_submission })}</>}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {allowed.includes("interview") && <Button size="sm" variant="outline" disabled={busy === a.id} onClick={() => decide(a, "interview")}>{v("incubator.toInterview")}</Button>}
          {allowed.includes("accepted") && <Button size="sm" disabled={busy === a.id} onClick={() => setConfirm({ app: a, status: "accepted" })}>{v("incubator.accept")}</Button>}
          {allowed.includes("rejected") && <Button size="sm" variant="outline" disabled={busy === a.id} onClick={() => setConfirm({ app: a, status: "rejected" })}>{v("incubator.reject")}</Button>}
        </div>
      </li>
    );
  };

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
          <ul className="divide-y">{review.map((a) => row(a, "incubator-application"))}</ul>
        </TodoBlock>
      )}

      {inInterview.length > 0 && (
        <Card data-testid="incubator-interviews">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base"><MessagesSquare className="h-4 w-4 text-primary" aria-hidden /> {v("incubator.interviewTitle")}</CardTitle>
            <CardDescription>{v("incubator.interviewDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">{inInterview.map((a) => row(a, "incubator-interview"))}</ul>
          </CardContent>
        </Card>
      )}

      <Shortcuts
        items={[
          ...(isAdmin ? [{ to: "/admin", icon: BarChart3, title: v("incubator.scAdmin"), desc: v("incubator.scAdminDesc") }] : []),
          { to: "/financement", icon: GraduationCap, title: v("incubator.scPrograms"), desc: v("incubator.scProgramsDesc") },
          { to: "/annuaire", icon: Users, title: v("incubator.scDirectory"), desc: v("incubator.scDirectoryDesc") },
          { to: "/marketplace", icon: Building2, title: v("incubator.scMarket"), desc: v("incubator.scMarketDesc") },
        ]}
      />

      <AlertDialog open={!!confirm} onOpenChange={(open) => !open && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirm && v(`incubator.confirmTitle.${confirm.status}`)}</AlertDialogTitle>
            <AlertDialogDescription>
              {confirm?.app.program_name}{confirm?.app.founder_name ? ` · ${confirm.app.founder_name}` : ""}. {v("incubator.confirmDesc")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{v("incubator.cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (confirm) decide(confirm.app, confirm.status); setConfirm(null); }}>
              {confirm && v(confirm.status === "accepted" ? "incubator.accept" : "incubator.reject")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default IncubatorView;
