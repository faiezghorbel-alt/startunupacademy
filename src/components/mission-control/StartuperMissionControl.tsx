import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Map, FileText, GraduationCap, Users, Calendar, Wallet, Network, ArrowRight, TrendingUp, LogOut, Target, Layers,
  Briefcase, LineChart, ShieldCheck, LayoutDashboard, AlertTriangle, RefreshCw, CalendarClock, Send, ChevronDown,
  MessagesSquare, CheckCircle2, Plus, Ban, type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { SidebarProvider, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, SidebarHeader } from "@/components/ui/sidebar";
import type { RoleType } from "@/hooks/useUserRoles";
import RoleSwitcher from "@/components/mission-control/RoleSwitcher";
import {
  completedSessionsCount, createThrottledRefresh, daysUntil, healthScore, healthTone, joinFilled, nextDeadline,
  latestFeedbacks, openApplicationsCount, upcomingSessions, weeklyActions,
  type ActionTone, type HealthParts, type HealthTone, type WeeklyActionId,
} from "@/lib/missionControl";
import { cn } from "@/lib/utils";

/** The seven entries of the founder menu. */
const NAV: Array<{ key: string; icon: LucideIcon; url: string }> = [
  { key: "home", icon: LayoutDashboard, url: "/mission-control" },
  { key: "project", icon: Target, url: "/dashboard" },
  { key: "formations", icon: GraduationCap, url: "/formations" },
  { key: "mentoring", icon: Calendar, url: "/mentors" },
  { key: "funding", icon: Wallet, url: "/financement" },
  { key: "dealRoom", icon: Briefcase, url: "/deal-room" },
  { key: "community", icon: Network, url: "/communaute" },
];

/** Pages that left the menu stay one tap away in the quick-access row. */
const QUICK: Array<{ key: string; icon: LucideIcon; url: string; needsStrategicAccess?: boolean }> = [
  { key: "roadmap", icon: Map, url: "/roadmap" },
  { key: "strategic", icon: Layers, url: "/pole-strategique", needsStrategicAccess: true },
  { key: "market", icon: LineChart, url: "/market-intelligence" },
  { key: "forum", icon: MessagesSquare, url: "/communaute/forum" },
  { key: "data", icon: FileText, url: "/profil/donnees" },
  { key: "consent", icon: ShieldCheck, url: "/profil/consentement" },
];

const ACTION_ICONS: Record<WeeklyActionId, LucideIcon> = {
  unblockProject: Ban, deadline: CalendarClock, completeProfile: FileText, startStrategic: Layers, continueProject: Layers,
  formation: GraduationCap, mentoring: Users, funding: Wallet, dealRoom: Briefcase, market: LineChart, allGood: CheckCircle2,
};

/** Icons are primary blue; amber, green and red are reserved for alert, success and block. */
const TONE_CLS: Record<ActionTone | "success", string> = {
  normal: "bg-primary/10 text-primary",
  alert: "bg-status-warning/10 text-status-warning",
  blocked: "bg-status-danger/10 text-status-danger",
  success: "bg-status-success/10 text-status-success",
};

const GAUGE_FILL: Record<HealthTone, string> = {
  neutral: "hsl(var(--muted-foreground))",
  success: "hsl(var(--status-success))",
  warning: "hsl(var(--status-warning))",
  danger: "hsl(var(--status-danger))",
};

const STAGE_KEYS: Record<string, string> = { "Idée": "idea", "MVP": "mvp", "Lancée": "launched" };
const EMPTY_PARTS: HealthParts = { profile: 0, project: 0, mentoring: 0, formations: 0, documents: 0 };

type Profile = {
  full_name: string | null; startup_name: string | null; startup_stage: string | null;
  startup_sector: string | null; wilaya: string | null; problem_statement: string | null;
  role_type: string | null; onboarding_completed: boolean;
};

type Eligibility = {
  status: "none" | "pending" | "validated" | "rejected";
  title?: string | null;
  theme?: string | null;
  reason?: string | null;
  participants?: number;
};

interface Props {
  roles: { role_type: RoleType; is_primary: boolean }[];
  activeRole: RoleType | null;
  onRoleChange: (role: RoleType) => void;
}

/** Founder view of Mission Control: next step, indicators, weekly actions, projects, agenda, health score. */
const StartuperMissionControl = ({ roles, activeRole, onRoleChange }: Props) => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith("ar");
  const locale = isRtl ? "ar-TN" : i18n.language.startsWith("en") ? "en-GB" : "fr-FR";
  const [profile, setProfile] = useState<Profile | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [parts, setParts] = useState<HealthParts>(EMPTY_PARTS);
  const [sessions, setSessions] = useState<any[]>([]);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [counts, setCounts] = useState({ formations: 0, deals: 0, market: 0 });
  const [eligibility, setEligibility] = useState<Eligibility>({ status: "none" });
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [scoreOpen, setScoreOpen] = useState(false);
  const location = useLocation();
  // Latest profile for realtime refreshes, without re-subscribing when it changes.
  const profileRef = useRef<Profile | null>(null);
  const loadedOnce = useRef(false);

  const loadAll = useCallback(async (uid: string, prof: Profile) => {
    try {
      const results = await Promise.all([
        supabase.from("formation_participants").select("id").eq("user_id", uid),
        // Sessions booked with a mentor (the table the booking page and the mentor space write to).
        supabase.from("mentor_sessions").select("id, scheduled_at, status, agenda, duration_minutes, meet_link, mentor_feedback, mentor_feedback_at, mentors(full_name)").eq("startup_user_id", uid).order("scheduled_at", { ascending: true }),
        supabase.from("incubation_milestones").select("*").eq("user_id", uid),
        supabase.from("startup_documents").select("id").eq("user_id", uid),
        supabase.from("funding_applications").select("id, status, next_action, next_action_date").eq("user_id", uid),
        supabase.from("deal_room_deals").select("id").eq("user_id", uid),
        supabase.from("market_intelligence_reports").select("id", { count: "exact", head: true }).eq("user_id", uid),
        supabase.from("trainer_animated_sessions" as any).select("*").eq("trainer_user_id", uid).order("scheduled_date", { ascending: false }),
        supabase.from("strategic_access_requests" as any).select("*").eq("user_id", uid).order("created_at", { ascending: false }),
        supabase.from("incubation_projects").select("id, name, sector, stage, status, overall_progress, current_step, updated_at, is_blocked, blocked_reason").eq("user_id", uid).order("updated_at", { ascending: false }),
        // Single access rule, decided by the server: one completed course, or authorised by the admin.
        supabase.rpc("has_strategic_access"),
      ]);
      const failed = results.find((r) => r.error);
      if (failed?.error) throw failed.error;
      const [
        { data: formationRows }, { data: sess }, { data: mils }, { data: docs }, { data: apps }, { data: deals },
        { count: marketReports }, { data: trainerSess }, { data: accessReqs }, { data: projectRows }, { data: accessAllowed },
      ] = results as any[];

      const profFields = ["startup_name", "startup_sector", "startup_stage", "wilaya", "problem_statement"];
      const filled = profFields.filter((k) => (prof as any)[k]).length;
      const completedMils = (mils || []).filter((m: any) => m.status === "completed").length;
      const projectList = (projectRows as any[]) || [];
      // Finished sessions feed the score; only sessions still to come are listed.
      setParts({
        profile: (filled / profFields.length) * 100,
        project: Math.min(100, Math.max(completedMils * 20, Number(projectList[0]?.overall_progress) || 0)),
        mentoring: Math.min(100, completedSessionsCount(sess || []) * 25),
        formations: Math.min(100, (formationRows?.length || 0) * 50),
        documents: Math.min(100, (docs?.length || 0) * 20),
      });
      setSessions(upcomingSessions<any>(sess || []));
      setFeedbacks(latestFeedbacks<any>(sess || []));
      setMilestones(mils || []);
      setApplications(apps || []);
      setCounts({ formations: formationRows?.length || 0, deals: deals?.length || 0, market: marketReports || 0 });
      setProjects(projectList);

      const tList = (trainerSess || []) as any[];
      const rList = (accessReqs || []) as any[];
      const validatedTrainer = tList.find((s) => s.status === "validated");
      const approvedReq = rList.find((r) => r.status === "approved");
      const pendingTrainer = tList.find((s) => s.status === "planned" || s.status === "completed");
      const pendingReq = rList.find((r) => r.status === "pending");
      const rejectedReq = rList.find((r) => r.status === "rejected");
      const rejectedTrainer = tList.find((s) => s.status === "rejected");

      if (accessAllowed === true || validatedTrainer || approvedReq) setEligibility({ status: "validated" });
      else if (pendingTrainer) setEligibility({ status: "pending", title: pendingTrainer.title, theme: pendingTrainer.theme, participants: pendingTrainer.participants_count });
      else if (pendingReq) setEligibility({ status: "pending", title: pendingReq.startup_name, theme: pendingReq.sector });
      else if (rejectedReq) setEligibility({ status: "rejected", title: rejectedReq.startup_name, theme: rejectedReq.sector, reason: rejectedReq.admin_response });
      else if (rejectedTrainer) setEligibility({ status: "rejected", title: rejectedTrainer.title, theme: rejectedTrainer.theme, reason: rejectedTrainer.admin_notes, participants: rejectedTrainer.participants_count });
      else setEligibility({ status: "none" });

      loadedOnce.current = true;
      setLoadError(false);
    } catch (err) {
      console.error("Mission Control: chargement impossible", err);
      // A failed background refresh keeps the data already on screen.
      if (!loadedOnce.current) setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
     try {
      setLoadError(false);
      setLoading(true);
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (cancelled) return;
      if (!user) {
        // No session → sign-in page; any other failure is shown with a retry.
        if (userError && userError.name !== "AuthSessionMissingError") throw userError;
        navigate("/auth");
        return;
      }
      const { data: prof, error: profError } = await supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle();
      if (profError) throw profError;
      if (cancelled) return;
      // First login (email or Google) without a chosen role → onboarding
      if (!prof || !(prof as any).role_type) {
        navigate("/onboarding");
        return;
      }
      const safeProf: Profile = prof as any;
      profileRef.current = safeProf;
      setProfile(safeProf);
      setUserId(user.id);
      await loadAll(user.id, safeProf);
     } catch (err) {
      console.error("Mission Control: chargement impossible", err);
      if (!cancelled) {
        setLoadError(true);
        setLoading(false);
      }
     }
    })();
    return () => { cancelled = true; };
  }, [navigate, loadAll, retryKey]);


  // Realtime: changes in user data refresh the KPIs, grouped to one refresh per second.
  useEffect(() => {
    if (!userId) return;
    const throttled = createThrottledRefresh(() => {
      if (profileRef.current) loadAll(userId, profileRef.current);
    }, 1000);
    const reload = () => throttled.trigger();
    const channel = supabase
      .channel("mission-control-rt")
      .on("postgres_changes", { event: "*", schema: "public", table: "incubation_milestones", filter: `user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "mentor_sessions", filter: `startup_user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "funding_applications", filter: `user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "deal_room_deals", filter: `user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "trainer_animated_sessions", filter: `trainer_user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "strategic_access_requests", filter: `user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "incubation_projects", filter: `user_id=eq.${userId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "market_intelligence_reports", filter: `user_id=eq.${userId}` }, reload)
      .subscribe();
    return () => { throttled.cancel(); supabase.removeChannel(channel); };
  }, [userId, loadAll]);

  const hasStrategicAccess = eligibility.status === "validated";
  const score = useMemo(() => healthScore(parts), [parts]);
  const tone = useMemo(() => healthTone(parts), [parts]);
  const deadline = useMemo(() => nextDeadline({ milestones, applications, sessions }), [milestones, applications, sessions]);
  const actions = useMemo(() => weeklyActions({
    profileScore: parts.profile,
    hasStrategicAccess,
    projects,
    deadline,
    formationsCount: counts.formations,
    upcomingSessionsCount: sessions.length,
    applicationsCount: applications.length,
    dealsCount: counts.deals,
    marketReportsCount: counts.market,
    stage: profile?.startup_stage,
  }), [parts.profile, hasStrategicAccess, projects, deadline, counts, sessions.length, applications.length, profile?.startup_stage]);

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div role="alert" className="max-w-sm text-center space-y-4">
          <AlertTriangle className="h-8 w-8 mx-auto text-status-danger" />
          <p className="text-sm text-foreground">{t("missionControl.loadError")}</p>
          <Button onClick={() => setRetryKey((k) => k + 1)} className="gap-2"><RefreshCw className="h-4 w-4" /> {t("missionControl.retry")}</Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-pulse text-muted-foreground">{t("missionControl.loading")}</div></div>;
  }

  const fmtDate = (d: string) => new Date(d).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  const fmtTime = (d: string) => new Date(d).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  const stageLabel = profile?.startup_stage
    ? t(`missionControl.stages.${STAGE_KEYS[profile.startup_stage] ?? "_"}`, { defaultValue: profile.startup_stage })
    : null;
  const mainProject = projects[0];
  const projectName = mainProject?.name || profile?.startup_name || t("missionControl.banner.noProject");
  const headerLine = joinFilled([profile?.startup_sector, profile?.wilaya]);
  const actionText = (a: (typeof actions)[number]) => ({
    title: t(`missionControl.actions.${a.id}.title`),
    desc: t(`missionControl.actions.${a.id}.desc`, {
      name: a.projectName || t("missionControl.project.unnamed"),
      kind: a.deadline ? t(`missionControl.kpi.kind.${a.deadline.kind}`) : "",
      date: a.deadline ? fmtDate(a.deadline.date) : "",
    }),
  });
  const nextStep = actions[0];
  const nextStepText = actionText(nextStep);
  const deadlineDays = deadline ? daysUntil(deadline.date) : null;
  const doneMilestones = milestones.filter((m) => m.status === "completed").length;
  const openApps = openApplicationsCount(applications);

  const kpis: Array<{ label: string; value: string; sub: string; icon: LucideIcon; tone: ActionTone }> = [
    {
      label: t("missionControl.kpi.step"),
      value: mainProject ? `${mainProject.current_step || 1}/7` : "—",
      sub: mainProject ? t("missionControl.kpi.stepOf") : t("missionControl.kpi.stepNone"),
      icon: Target,
      tone: mainProject?.is_blocked ? "blocked" : "normal",
    },
    {
      label: t("missionControl.kpi.deadline"),
      value: deadline ? fmtDate(deadline.date) : "—",
      sub: deadline
        ? `${t(`missionControl.kpi.kind.${deadline.kind}`)} · ${deadlineDays === 0 ? t("missionControl.kpi.today") : t("missionControl.kpi.inDays", { count: deadlineDays ?? 0 })}`
        : t("missionControl.kpi.deadlineNone"),
      icon: CalendarClock,
      tone: deadlineDays !== null && deadlineDays <= 7 ? "alert" : "normal",
    },
    { label: t("missionControl.kpi.applications"), value: String(openApps), sub: t("missionControl.kpi.applicationsSub"), icon: Send, tone: "normal" },
  ];

  const scoreParts: Array<{ key: keyof HealthParts; weight: number }> = [
    { key: "profile", weight: 25 }, { key: "project", weight: 30 }, { key: "mentoring", weight: 20 },
    { key: "formations", weight: 15 }, { key: "documents", weight: 10 },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        {/* Desktop only: on mobile the bottom bar is the navigation. */}
        <Sidebar collapsible="icon" side={isRtl ? "right" : "left"} className="hidden md:flex">
          <SidebarHeader className="p-4 border-b">
            <Link to="/" className="flex items-center gap-2 font-bold">
              <LayoutDashboard className="h-5 w-5 text-primary" />
              <span className="group-data-[collapsible=icon]:hidden">{t("missionControl.title")}</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV.map((item) => {
                    const isActive = location.pathname === item.url || location.pathname.startsWith(`${item.url}/`);
                    const label = t(`missionControl.nav.${item.key}`);
                    return (
                      <SidebarMenuItem key={item.key}>
                        <SidebarMenuButton asChild isActive={isActive} tooltip={label}>
                          <Link to={item.url} aria-current={isActive ? "page" : undefined} className="flex items-center gap-2">
                            <item.icon className="h-4 w-4" />
                            <span>{label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={t("missionControl.logout")} onClick={async () => { await supabase.auth.signOut(); navigate("/auth"); }}>
                  <LogOut className="h-4 w-4" /><span>{t("missionControl.logout")}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center border-b px-4 gap-3 sticky top-0 bg-background/95 backdrop-blur z-10">
            <SidebarTrigger className="hidden md:inline-flex" />
            <h1 className="flex-1 min-w-0 font-semibold truncate">
              {t("missionControl.welcome", { name: profile?.full_name || t("missionControl.founder") })}
            </h1>
            <RoleSwitcher roles={roles} activeRole={activeRole} onChange={onRoleChange} />
          </header>

          <main className="flex-1 p-4 md:p-6 pb-24 md:pb-10 space-y-6 max-w-6xl w-full mx-auto">
            {/* 1. Banner: project, stage and the single next step */}
            <Card data-testid="mc-banner">
              <CardContent className="p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold truncate">{projectName}</h2>
                    {stageLabel && <Badge variant="outline" className="text-xs">{t("missionControl.banner.stage", { stage: stageLabel })}</Badge>}
                  </div>
                  {headerLine && <p className="text-sm text-muted-foreground mt-1 truncate">{headerLine}</p>}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:max-w-md md:border-s md:ps-5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t("missionControl.banner.nextStep")}</p>
                    <p className="text-sm font-medium mt-0.5">{nextStepText.title}</p>
                  </div>
                  <Button asChild className="shrink-0 gap-1">
                    <Link to={nextStep.url}>{t("missionControl.week.open")} <ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
                  </Button>
                </div>
              </CardContent>
              {roles.length === 1 && (
                <Link to="/profil/roles" className="block border-t px-5 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors">
                  {t("missionControl.roles.multiHint")} <ArrowRight className="inline h-3 w-3 rtl:rotate-180" />
                </Link>
              )}
            </Card>

            {/* 2. Three indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" data-testid="mc-kpis">
              {kpis.map((k) => (
                <Card key={k.label} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{k.label}</p>
                      <p className="text-2xl font-bold mt-1">{k.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{k.sub}</p>
                    </div>
                    <div className={cn("h-9 w-9 rounded-lg flex items-center justify-center shrink-0", TONE_CLS[k.tone])}>
                      <k.icon className="h-5 w-5" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* 3. This week */}
            <Card data-testid="mc-week">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t("missionControl.week.title")}</CardTitle>
                <CardDescription className="text-xs">{t("missionControl.week.desc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {actions.map((a) => {
                    const Icon = ACTION_ICONS[a.id];
                    const txt = actionText(a);
                    return (
                      <li key={a.id}>
                        <Link to={a.url} className="flex items-center gap-3 p-3 rounded-md border hover:bg-muted/40 transition-colors group">
                          <div className={cn("h-9 w-9 rounded-md flex items-center justify-center shrink-0", TONE_CLS[a.id === "allGood" ? "success" : a.tone])}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium">{txt.title}</p>
                            <p className="text-xs text-muted-foreground">{txt.desc}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 rtl:rotate-180" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 4. My project */}
              <Card data-testid="mc-project">
                <CardHeader className="pb-3 flex-row items-start justify-between gap-2 space-y-0">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-base"><Layers className="h-4 w-4 text-primary" /> {t("missionControl.project.title")}</CardTitle>
                    <CardDescription className="text-xs mt-1">{t("missionControl.project.desc")}</CardDescription>
                  </div>
                  {hasStrategicAccess && projects.length > 0 && (
                    <Button asChild size="sm" variant="ghost" className="text-xs gap-1">
                      <Link to="/pole-strategique/new"><Plus className="h-3.5 w-3.5" /> {t("missionControl.project.new")}</Link>
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  {projects.length === 0 ? (
                    <div className="text-center py-4">
                      <p className="text-sm text-muted-foreground mb-3">
                        {hasStrategicAccess ? t("missionControl.project.empty") : t("missionControl.project.emptyNoAccess")}
                      </p>
                      {hasStrategicAccess && (
                        <Button asChild size="sm" variant="outline"><Link to="/pole-strategique/new">{t("missionControl.project.emptyAccess")}</Link></Button>
                      )}
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {projects.slice(0, 4).map((p: any) => (
                        <li key={p.id} className="rounded-md border">
                          <Link to={`/pole-strategique/${p.id}`} className="flex items-center gap-3 p-3 hover:bg-muted/40 transition-colors group">
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium flex items-center gap-2 flex-wrap">
                                <span className="truncate">{p.name || profile?.startup_name || t("missionControl.project.unnamed")}</span>
                                {p.is_blocked && <Badge variant="outline" className="text-xs border-status-danger/40 text-status-danger">{t("missionControl.project.blocked")}</Badge>}
                              </p>
                              <p className="text-xs text-muted-foreground truncate">
                                {joinFilled([p.sector || profile?.startup_sector, t("missionControl.project.step", { step: p.current_step || 1 }), `${Math.round(p.overall_progress || 0)}%`])}
                              </p>
                            </div>
                            <Progress value={p.overall_progress || 0} className="w-16 h-1.5 shrink-0" />
                            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 rtl:rotate-180" />
                          </Link>
                          {p.is_blocked && (
                            <p className="px-3 pb-3 text-xs text-foreground/80">
                              <b className="text-status-danger">{t("missionControl.project.blockedReason")}</b>{" "}
                              {p.blocked_reason || t("missionControl.project.blockedNoReason")}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  {projects.length > 4 && (
                    <Button asChild size="sm" variant="ghost" className="w-full text-xs">
                      <Link to="/pole-strategique">{t("missionControl.project.seeAll", { count: projects.length })}</Link>
                    </Button>
                  )}

                  {milestones.length > 0 && (
                    <div className="pt-3 border-t">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                        {t("missionControl.project.milestones")} · {t("missionControl.project.milestonesDone", { done: doneMilestones, total: milestones.length })}
                      </p>
                      <ul className="space-y-1.5">
                        {milestones.slice(0, 5).map((m) => (
                          <li key={m.id} className="text-sm flex items-center gap-2">
                            <span className={cn("h-2 w-2 rounded-full shrink-0", m.status === "completed" ? "bg-status-success" : "bg-muted-foreground/30")} />
                            <span className={cn("min-w-0 flex-1 truncate", m.status === "completed" && "line-through text-muted-foreground")}>{m.title}</span>
                            {m.due_date && m.status !== "completed" && <span className="text-xs text-muted-foreground shrink-0">{fmtDate(m.due_date)}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Eligibility card: only while access is not validated */}
                  {!hasStrategicAccess && (
                    <div className="pt-3 border-t" data-testid="mc-eligibility">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-sm">{t("missionControl.eligibility.title")}</p>
                        <Badge
                          variant="outline"
                          className={cn("text-xs",
                            eligibility.status === "pending" && "border-status-warning/40 text-status-warning",
                            eligibility.status === "rejected" && "border-status-danger/40 text-status-danger")}
                        >
                          {t(`missionControl.eligibility.status.${eligibility.status}`)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {eligibility.title
                          ? joinFilled([eligibility.title, eligibility.theme, typeof eligibility.participants === "number" ? t("missionControl.eligibility.participants", { count: eligibility.participants }) : null])
                          : t(`missionControl.eligibility.desc.${eligibility.status}`)}
                      </p>
                      {eligibility.status === "rejected" && (
                        <p className="mt-2 text-xs text-foreground/80">
                          <b className="text-status-danger">{t("missionControl.eligibility.reason")}</b>{" "}
                          {eligibility.reason || t("missionControl.eligibility.noReason")}
                        </p>
                      )}
                      <Button asChild size="sm" variant="outline" className="mt-3 gap-1">
                        <Link to="/formations">
                          {eligibility.status === "rejected" ? t("missionControl.eligibility.resubmit") : t("missionControl.eligibility.manage")}
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* 5. Agenda */}
              <Card data-testid="mc-agenda">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base"><Calendar className="h-4 w-4 text-primary" /> {t("missionControl.agenda.title")}</CardTitle>
                  <CardDescription className="text-xs">{t("missionControl.agenda.desc")}</CardDescription>
                </CardHeader>
                <CardContent>
                  {sessions.length === 0 ? (
                    <div className="text-center py-4">
                      <p className="text-sm text-muted-foreground mb-3">{t("missionControl.agenda.empty")}</p>
                      <Button asChild size="sm" variant="outline"><Link to="/mentors">{t("missionControl.agenda.plan")}</Link></Button>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {sessions.slice(0, 4).map((s) => (
                        <li key={s.id} className="flex justify-between items-center gap-3 text-sm p-3 rounded-md border">
                          <div className="min-w-0 flex-1">
                            <p className="font-medium truncate">{s.agenda || t("missionControl.agenda.session")}</p>
                            <p className="text-xs text-muted-foreground truncate">
                              {s.mentors?.full_name || t("missionControl.agenda.mentor")}
                              {" · "}
                              <span className={s.status === "pending" ? "font-medium text-status-warning" : "font-medium text-status-success"} data-testid="mc-session-status">
                                {String(t(`missionControl.views.status.${s.status}`, { defaultValue: s.status }))}
                              </span>
                            </p>
                          </div>
                          <div className="text-end shrink-0">
                            <p className="text-xs font-medium">{fmtDate(s.scheduled_at)}</p>
                            <p className="text-xs text-muted-foreground">{fmtTime(s.scheduled_at)}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  {feedbacks.length > 0 && (
                    <div className="mt-4 border-t pt-3" data-testid="mc-mentor-feedback">
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{t("missionControl.agenda.feedbackTitle")}</h3>
                      <ul className="space-y-2">
                        {feedbacks.map((s) => (
                          <li key={s.id} className="rounded-md border p-3 text-sm">
                            <p className="text-xs text-muted-foreground">
                              {t("missionControl.agenda.feedbackFrom", { mentor: s.mentors?.full_name || t("missionControl.agenda.mentor"), date: fmtDate(s.mentor_feedback_at) })}
                            </p>
                            <p className="mt-1 whitespace-pre-wrap break-words">{s.mentor_feedback}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* 6. Quick access: one row of icons */}
            <nav aria-label={t("missionControl.quick.title")} data-testid="mc-quick">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{t("missionControl.quick.title")}</h2>
              <ul className="flex gap-2 overflow-x-auto pb-1">
                {QUICK.filter((q) => !q.needsStrategicAccess || hasStrategicAccess).map((q) => (
                  <li key={q.key} className="shrink-0">
                    <Link to={q.url} className="flex w-24 flex-col items-center gap-1.5 rounded-md border bg-card p-3 text-center hover:bg-muted/40 transition-colors">
                      <q.icon className="h-5 w-5 text-primary" />
                      <span className="text-xs leading-tight">{t(`missionControl.quick.${q.key}`)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 7. Health score: collapsible, formula shown */}
            <Collapsible open={scoreOpen} onOpenChange={setScoreOpen}>
              <Card data-testid="mc-health">
                <CollapsibleTrigger className="w-full flex items-center gap-3 p-4 text-start">
                  <TrendingUp className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-semibold text-base flex-1">{t("missionControl.health.title")}</span>
                  <span className="text-lg font-bold" style={{ color: tone === "neutral" ? undefined : GAUGE_FILL[tone] }} data-testid="mc-health-score" data-tone={tone}>{score}%</span>
                  <span className="sr-only">{scoreOpen ? t("missionControl.health.hide") : t("missionControl.health.show")}</span>
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", scoreOpen && "rotate-180")} />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    <p className="text-xs text-muted-foreground mb-4">
                      {t("missionControl.health.formula")}
                      {tone === "neutral" && <> {t("missionControl.health.notStarted")}</>}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="relative h-48">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ name: "score", value: score, fill: GAUGE_FILL[tone] }]} startAngle={90} endAngle={-270}>
                            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                            <RadialBar background dataKey="value" cornerRadius={20} isAnimationActive={false} />
                          </RadialBarChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-4xl font-bold">{score}%</span>
                        </div>
                      </div>
                      <ul className="space-y-3">
                        {scoreParts.map((s) => (
                          <li key={s.key}>
                            <div className="flex justify-between text-sm mb-1 gap-2">
                              <span>{t(`missionControl.health.parts.${s.key}`)} <span className="text-xs text-muted-foreground">({s.weight} %)</span></span>
                              <span className="font-medium">{Math.round(parts[s.key])}%</span>
                            </div>
                            <Progress value={parts[s.key]} className="h-1.5" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default StartuperMissionControl;
