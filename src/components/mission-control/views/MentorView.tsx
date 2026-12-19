import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, GraduationCap, Inbox, Star, Users, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { accompaniedStartups, dateLocale, pendingRequests, sessionsThisWeek } from "@/lib/accompanistCockpit";
import { EmptyState, Indicators, Shortcuts, TodoBlock, ViewError, scrollToSection } from "./ViewParts";

const SESSIONS_TAB = "/mission-control?role=mentor&tab=sessions";

/** Mentor view: four indicators, pending requests to answer, shortcuts. Reads only the mentor's own sessions. */
const MentorView = ({ userId }: { userId: string }) => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState<string | null>(null);
  const locale = dateLocale(i18n.language);
  const v = (key: string, opts?: Record<string, unknown>) => t(`missionControl.views.${key}`, opts) as string;

  const query = useQuery({
    queryKey: ["accompanist", "mentor-view", userId],
    queryFn: async () => {
      const { data: mentor, error: mentorError } = await supabase.from("mentors").select("id, avg_rating, reviews_count").eq("user_id", userId).maybeSingle();
      if (mentorError) throw mentorError;
      if (!mentor) return { mentor: null, sessions: [] };
      const { data, error } = await supabase
        .from("mentor_sessions")
        .select("id, startup_user_id, scheduled_at, status, agenda, duration_minutes")
        .eq("mentor_id", mentor.id)
        .order("scheduled_at", { ascending: true });
      if (error) throw error;
      return { mentor, sessions: data || [] };
    },
  });

  const answer = async (id: string, status: "confirmed" | "cancelled") => {
    setBusy(id);
    const { error } = await supabase.from("mentor_sessions").update({ status }).eq("id", id).eq("status", "pending");
    setBusy(null);
    if (error) {
      toast({ title: v("mentor.actionError"), variant: "destructive" });
      return;
    }
    toast({ title: v(status === "confirmed" ? "mentor.accepted" : "mentor.refused") });
    queryClient.invalidateQueries({ queryKey: ["accompanist"] });
  };

  const shortcuts = (
    <Shortcuts
      items={[
        { to: `${SESSIONS_TAB}&panel=startups#sessions-disponibilites`, onClick: scrollToSection("sessions-disponibilites"), icon: Users, title: v("mentor.scStartups"), desc: v("mentor.scStartupsDesc") },
        { to: `${SESSIONS_TAB}&panel=availability#sessions-disponibilites`, onClick: scrollToSection("sessions-disponibilites"), icon: Calendar, title: v("mentor.scAgenda"), desc: v("mentor.scAgendaDesc") },
        { to: "/mentors", icon: GraduationCap, title: v("mentor.scDirectory"), desc: v("mentor.scDirectoryDesc") },
      ]}
    />
  );

  if (query.isError) return <ViewError />;

  if (!query.isLoading && !query.data?.mentor) {
    return (
      <div className="space-y-6" data-testid="mentor-view">
        <Card data-testid="mentor-no-profile">
          <EmptyState
            title={v("mentor.noProfileTitle")}
            text={v("mentor.noProfileDesc")}
            action={{ label: v("mentor.noProfileAction"), to: `${SESSIONS_TAB}#sessions-disponibilites`, onClick: scrollToSection("sessions-disponibilites") }}
          />
        </Card>
        {shortcuts}
      </div>
    );
  }

  const sessions = query.data?.sessions || [];
  const pending = pendingRequests(sessions);
  const rating = Number(query.data?.mentor?.avg_rating || 0);
  const reviews = query.data?.mentor?.reviews_count || 0;

  return (
    <div className="space-y-6" data-testid="mentor-view">
      <Indicators
        loading={query.isLoading}
        items={[
          { id: "week", label: v("mentor.kpiWeek"), value: sessionsThisWeek(sessions).length, detail: v("mentor.kpiWeekSub"), icon: CalendarClock },
          { id: "pending", label: v("mentor.kpiPending"), value: pending.length, detail: v("mentor.kpiPendingSub"), icon: Inbox, alert: pending.length > 0 },
          { id: "startups", label: v("mentor.kpiStartups"), value: accompaniedStartups(sessions), detail: v("mentor.kpiStartupsSub"), icon: Users },
          { id: "rating", label: v("mentor.kpiRating"), value: rating ? rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "—", detail: reviews ? v("mentor.kpiRatingSub", { count: reviews }) : v("mentor.kpiRatingNone"), icon: Star },
        ]}
      />

      <TodoBlock
        icon={Inbox}
        description={v("mentor.todoDesc")}
        count={pending.length}
        loading={query.isLoading}
        empty={v("mentor.empty")}
        emptyAction={{ label: v("mentor.emptyAction"), to: `${SESSIONS_TAB}#sessions-disponibilites`, onClick: scrollToSection("sessions-disponibilites") }}
      >
        <ul className="divide-y">
          {pending.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-3 py-3" data-testid="mentor-request">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium break-words">{s.agenda || v("mentor.session")}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(s.scheduled_at).toLocaleString(locale, { dateStyle: "full", timeStyle: "short" })}
                  {" · "}{v("mentor.minutes", { count: s.duration_minutes })}
                  {" · "}<span className="font-medium text-status-warning">{v("status.pending")}</span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" disabled={busy === s.id} onClick={() => answer(s.id, "confirmed")}>{v("mentor.accept")}</Button>
                <Button size="sm" variant="outline" disabled={busy === s.id} onClick={() => answer(s.id, "cancelled")}>{v("mentor.refuse")}</Button>
              </div>
            </li>
          ))}
        </ul>
      </TodoBlock>

      {shortcuts}
    </div>
  );
};

export default MentorView;
