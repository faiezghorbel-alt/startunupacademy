import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Clock, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { isClosedSession, isCompletedSession, sessionStatusLabel, upcomingSessions } from "@/lib/missionControl";

const DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const PANELS = ["upcoming", "history", "startups", "availability"] as const;
type Panel = (typeof PANELS)[number];
const FEEDBACK_MAX = 2000;

type Session = {
  id: string;
  startup_user_id: string;
  scheduled_at: string;
  status: string;
  session_type: string;
  duration_minutes: number;
  agenda: string | null;
  mentor_notes: string | null;
  mentor_feedback: string | null;
  mentor_feedback_at: string | null;
  meet_link: string | null;
};

const when = (d: string, pattern = "EEEE dd MMM yyyy 'à' HH:mm") => format(new Date(d), pattern, { locale: fr });

/**
 * The mentor's single working space: sessions to come, history with private notes and the dated
 * feedback shared with the founder, mentored startups, availability and the mentor entry.
 */
export default function MentorSpace({ userId }: { userId: string }) {
  const queryClient = useQueryClient();
  const [params, setParams] = useSearchParams();
  const panel: Panel = PANELS.includes(params.get("panel") as Panel) ? (params.get("panel") as Panel) : "upcoming";
  const setPanel = (next: string) =>
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set("panel", next);
      return p;
    }, { replace: true });

  const [profileForm, setProfileForm] = useState({ full_name: "", bio: "" });
  const [slotForm, setSlotForm] = useState({ day_of_week: "1", start_time: "10:00", end_time: "11:00" });
  const [reviewing, setReviewing] = useState<Session | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const query = useQuery({
    queryKey: ["accompanist", "mentor-space", userId],
    queryFn: async () => {
      const { data: mentor, error } = await supabase.from("mentors").select("*").eq("user_id", userId).maybeSingle();
      if (error) throw error;
      if (!mentor) return { mentor: null, sessions: [] as Session[], availability: [] as any[], names: {} as Record<string, string> };
      const [s, a] = await Promise.all([
        supabase.from("mentor_sessions").select("*").eq("mentor_id", mentor.id).order("scheduled_at", { ascending: false }),
        supabase.from("mentor_availability").select("*").eq("mentor_id", mentor.id),
      ]);
      if (s.error) throw s.error;
      if (a.error) throw a.error;
      const sessions = (s.data || []) as Session[];
      const ids = Array.from(new Set(sessions.map((x) => x.startup_user_id)));
      const names: Record<string, string> = {};
      if (ids.length) {
        const { data: profs } = await supabase.from("profiles").select("user_id, full_name").in("user_id", ids);
        (profs || []).forEach((p: any) => { names[p.user_id] = p.full_name || "Startup"; });
      }
      return { mentor, sessions, availability: a.data || [], names };
    },
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["accompanist"] });

  const createProfile = useMutation({
    mutationFn: async () => {
      const full_name = profileForm.full_name.trim();
      const bio = profileForm.bio.trim();
      if (full_name.length < 2 || full_name.length > 120) throw new Error("Indiquez votre nom complet (2 à 120 caractères).");
      if (bio.length > 1000) throw new Error("La bio ne doit pas dépasser 1 000 caractères.");
      const { data, error } = await supabase.from("mentors").insert({ user_id: userId, full_name, bio: bio || null, country_code: "TN" }).select("is_active").single();
      if (error) throw new Error("La fiche n'a pas pu être créée. Réessayez.");
      if (!data.is_active) {
        await supabase.from("user_role_types").upsert({ user_id: userId, role_type: "mentor" }, { onConflict: "user_id,role_type", ignoreDuplicates: true });
      }
      return data.is_active;
    },
    onSuccess: (active) => {
      toast.success(active ? "Fiche mentor publiée" : "Fiche enregistrée : elle sera visible après validation de votre rôle Mentor.");
      refresh();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const updateSession = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Session> }) => {
      const { error } = await supabase.from("mentor_sessions").update(patch).eq("id", id);
      if (error) throw error;
      return patch;
    },
    onSuccess: (patch) => {
      toast.success(patch.status ? "Statut mis à jour" : patch.mentor_feedback !== undefined ? "Retour envoyé au porteur de projet" : "Notes enregistrées");
      refresh();
    },
    onError: () => toast.error("L'enregistrement a échoué. Réessayez."),
  });

  const addSlot = useMutation({
    mutationFn: async (mentorId: string) => {
      if (slotForm.end_time <= slotForm.start_time) throw new Error("L'heure de fin doit suivre l'heure de début.");
      const { error } = await supabase.from("mentor_availability").insert({
        mentor_id: mentorId, day_of_week: parseInt(slotForm.day_of_week), start_time: slotForm.start_time, end_time: slotForm.end_time, is_recurring: true,
      });
      if (error) throw new Error("Le créneau n'a pas pu être ajouté.");
    },
    onSuccess: () => { toast.success("Créneau ajouté"); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteSlot = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("mentor_availability").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
    onError: () => toast.error("Le créneau n'a pas pu être supprimé."),
  });

  const submitReview = useMutation({
    mutationFn: async () => {
      if (!reviewing) return;
      const { error } = await supabase.from("mentor_reviews").insert({
        session_id: reviewing.id, reviewer_id: userId, reviewee_id: reviewing.startup_user_id, rating, feedback: reviewText.trim(), reviewer_role: "mentor",
      });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Avis publié"); setReviewing(null); },
    onError: () => toast.error("L'avis n'a pas pu être publié."),
  });

  const sessions = useMemo(() => query.data?.sessions || [], [query.data]);
  const names = query.data?.names || {};
  const upcoming = useMemo(() => upcomingSessions(sessions), [sessions]);
  const past = useMemo(() => sessions.filter((s) => !upcoming.includes(s)), [sessions, upcoming]);
  const startups = useMemo(() => {
    const grouped: Record<string, Session[]> = {};
    sessions.forEach((s) => { (grouped[s.startup_user_id] ||= []).push(s); });
    return Object.entries(grouped)
      .map(([id, list]) => ({
        id,
        name: names[id] || "Startup",
        sessions: list,
        completed: list.filter(isCompletedSession).length,
        next: upcomingSessions(list)[0] || null,
        last: list.find((s) => new Date(s.scheduled_at).getTime() <= Date.now()) || null,
      }))
      .sort((a, b) => b.sessions.length - a.sessions.length);
  }, [sessions, names]);
  const shownStartups = startups.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));
  const activeStartup = startups.find((b) => b.id === selected) || null;

  if (query.isLoading) return <Skeleton className="h-40 w-full" />;
  if (query.isError) return <p role="alert" className="text-sm text-status-danger">Votre espace mentor n'a pas pu être chargé. Rechargez la page pour réessayer.</p>;

  const mentor = query.data!.mentor;
  if (!mentor) {
    return (
      <form className="max-w-xl space-y-3" data-testid="mentor-profile-form" onSubmit={(e) => { e.preventDefault(); createProfile.mutate(); }}>
        <h3 className="text-lg font-bold">Créer ma fiche mentor</h3>
        <p className="text-sm text-muted-foreground">Votre fiche apparaît dans l'annuaire une fois votre rôle Mentor validé par un administrateur.</p>
        <div><Label htmlFor="mp-name">Nom complet</Label><Input id="mp-name" required maxLength={120} value={profileForm.full_name} onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })} /></div>
        <div><Label htmlFor="mp-bio">Bio</Label><Textarea id="mp-bio" rows={4} maxLength={1000} placeholder="Parcours, domaines d'expertise…" value={profileForm.bio} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} /></div>
        <Button type="submit" disabled={createProfile.isPending}>Créer ma fiche mentor</Button>
      </form>
    );
  }

  const completedCount = sessions.filter(isCompletedSession).length;

  /** One past session: private notes, the dated feedback shared with the founder, and the review. */
  const pastSession = (s: Session) => (
    <Card key={s.id} className="p-4 space-y-3" data-testid="mentor-past-session">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium">{when(s.scheduled_at, "dd MMM yyyy 'à' HH:mm")} · {names[s.startup_user_id] || "Startup"}</p>
          {s.agenda && <p className="text-sm text-muted-foreground break-words">{s.agenda}</p>}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{sessionStatusLabel(s.status)}</Badge>
          {isCompletedSession(s) && (
            <Button size="sm" variant="outline" onClick={() => { setReviewing(s); setRating(5); setReviewText(""); }}><Star className="h-3 w-3 me-1" /> Évaluer</Button>
          )}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <Label htmlFor={`notes-${s.id}`} className="text-xs">Notes privées (pour vous)</Label>
          <Textarea id={`notes-${s.id}`} rows={3} className="mt-1 text-sm" defaultValue={s.mentor_notes || ""}
            onBlur={(e) => { if (e.target.value !== (s.mentor_notes || "")) updateSession.mutate({ id: s.id, patch: { mentor_notes: e.target.value } }); }} />
        </div>
        <form onSubmit={(e) => {
          e.preventDefault();
          const value = String(new FormData(e.currentTarget).get("feedback") || "").trim();
          if (!value) { toast.error("Écrivez un retour avant de l'envoyer."); return; }
          updateSession.mutate({ id: s.id, patch: { mentor_feedback: value } });
        }}>
          <Label htmlFor={`feedback-${s.id}`} className="text-xs">Retour partagé avec le porteur de projet</Label>
          <Textarea id={`feedback-${s.id}`} name="feedback" rows={3} maxLength={FEEDBACK_MAX} className="mt-1 text-sm" defaultValue={s.mentor_feedback || ""} placeholder="Points forts, points à travailler, prochaine étape…" />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">
              {s.mentor_feedback_at ? `Envoyé le ${when(s.mentor_feedback_at, "dd MMM yyyy")}` : "Pas encore envoyé"}
            </span>
            <Button type="submit" size="sm" variant="outline" disabled={updateSession.isPending}>{s.mentor_feedback_at ? "Mettre à jour le retour" : "Envoyer le retour"}</Button>
          </div>
        </form>
      </div>
    </Card>
  );

  return (
    <div className="space-y-4" data-testid="mentor-space">
      <div>
        <p className="text-sm text-muted-foreground">
          {mentor.full_name} · {mentor.avg_rating ? Number(mentor.avg_rating).toFixed(1) : "—"} / 5 ({mentor.reviews_count || 0} avis) · {startups.length} startup{startups.length > 1 ? "s" : ""} · {completedCount} session{completedCount > 1 ? "s" : ""} terminée{completedCount > 1 ? "s" : ""} sur {sessions.length}
        </p>
        {!mentor.is_active && (
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-status-warning" data-testid="mentor-not-listed">
            <Clock className="h-4 w-4" /> Votre fiche n'est pas visible dans l'annuaire tant que votre rôle Mentor n'est pas validé.
          </p>
        )}
      </div>

      <Tabs value={panel} onValueChange={setPanel}>
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="upcoming">À venir ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="history">Historique et retours ({past.length})</TabsTrigger>
          <TabsTrigger value="startups">Startups accompagnées ({startups.length})</TabsTrigger>
          <TabsTrigger value="availability">Mes disponibilités</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-3">
          {upcoming.length === 0 ? <p className="text-sm text-muted-foreground">Aucune session à venir.</p> :
            upcoming.map((s) => (
              <Card key={s.id} className="p-4 flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{when(s.scheduled_at)}</p>
                  <p className="text-sm text-muted-foreground">{names[s.startup_user_id] || "Startup"} · {s.duration_minutes} min</p>
                  {s.agenda && <p className="text-sm mt-2 break-words"><strong>Agenda :</strong> {s.agenda}</p>}
                  {s.meet_link && <a href={s.meet_link} target="_blank" rel="noreferrer" className="text-sm text-primary underline mt-1 inline-block">Lien visio</a>}
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <Badge variant="outline">{sessionStatusLabel(s.status)}</Badge>
                  {s.status === "pending" && <Button size="sm" onClick={() => updateSession.mutate({ id: s.id, patch: { status: "confirmed" } })}>Confirmer</Button>}
                  {s.status === "confirmed" && <Button size="sm" variant="outline" onClick={() => updateSession.mutate({ id: s.id, patch: { status: "completed" } })}>Marquer terminée</Button>}
                  <Button size="sm" variant="ghost" onClick={() => updateSession.mutate({ id: s.id, patch: { status: "cancelled" } })}>Annuler</Button>
                </div>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="history" className="space-y-3">
          {past.length === 0 ? <p className="text-sm text-muted-foreground">Aucune session passée pour l'instant.</p> : past.map(pastSession)}
        </TabsContent>

        <TabsContent value="startups">
          <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
            <div className="space-y-2">
              <div className="relative">
                <Search className="h-4 w-4 absolute start-3 top-3 text-muted-foreground" />
                <Input aria-label="Rechercher une startup" placeholder="Rechercher…" className="ps-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              {shownStartups.length === 0 && <p className="text-sm text-muted-foreground">Aucune startup pour le moment.</p>}
              {shownStartups.map((b) => (
                <button key={b.id} type="button" onClick={() => setSelected(b.id)}
                  className={`w-full min-h-11 text-start p-3 rounded-md border transition-colors ${selected === b.id ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}>
                  <p className="font-medium truncate">{b.name}</p>
                  <p className="text-xs text-muted-foreground">{b.completed}/{b.sessions.length} sessions terminées{b.next ? " · prochaine session planifiée" : ""}</p>
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {!activeStartup ? (
                <p className="py-10 text-center text-sm text-muted-foreground">Sélectionnez une startup pour voir ses sessions, vos notes et vos retours.</p>
              ) : (
                <>
                  <div>
                    <h3 className="font-semibold">{activeStartup.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {activeStartup.sessions.length} session{activeStartup.sessions.length > 1 ? "s" : ""} · {activeStartup.completed} terminée{activeStartup.completed > 1 ? "s" : ""} · dernière interaction : {activeStartup.last ? when(activeStartup.last.scheduled_at, "dd MMM yyyy") : "—"}
                    </p>
                  </div>
                  {activeStartup.next && (
                    <div className="p-3 rounded-md border-s-4 border-primary bg-primary/5 text-sm">
                      <p className="text-xs font-semibold uppercase text-primary">Prochaine session</p>
                      <p className="font-medium">{when(activeStartup.next.scheduled_at)}</p>
                    </div>
                  )}
                  {activeStartup.sessions.filter((s) => isClosedSession(s) || new Date(s.scheduled_at).getTime() <= Date.now()).map((s) => pastSession(s))}
                </>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="availability" className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-3">Ajouter un créneau récurrent</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <Label>Jour</Label>
                <Select value={slotForm.day_of_week} onValueChange={(v) => setSlotForm({ ...slotForm, day_of_week: v })}>
                  <SelectTrigger aria-label="Jour"><SelectValue /></SelectTrigger>
                  <SelectContent>{DAYS.map((d, i) => <SelectItem key={d} value={String(i)}>{d}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label htmlFor="slot-start">Début</Label><Input id="slot-start" type="time" value={slotForm.start_time} onChange={(e) => setSlotForm({ ...slotForm, start_time: e.target.value })} /></div>
              <div><Label htmlFor="slot-end">Fin</Label><Input id="slot-end" type="time" value={slotForm.end_time} onChange={(e) => setSlotForm({ ...slotForm, end_time: e.target.value })} /></div>
              <div className="flex items-end"><Button onClick={() => addSlot.mutate(mentor.id)} disabled={addSlot.isPending} className="w-full">Ajouter</Button></div>
            </div>
          </Card>
          {query.data!.availability.length === 0 && <p className="text-sm text-muted-foreground">Aucun créneau : les startups ne peuvent pas encore réserver.</p>}
          <div className="space-y-2">
            {query.data!.availability.map((a: any) => (
              <Card key={a.id} className="p-3 flex items-center justify-between">
                <span>{DAYS[a.day_of_week]} · {a.start_time.slice(0, 5)} → {a.end_time.slice(0, 5)}</span>
                <Button size="sm" variant="ghost" aria-label="Supprimer le créneau" onClick={() => deleteSlot.mutate(a.id)}><Trash2 className="h-4 w-4 text-status-danger" /></Button>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={!!reviewing} onOpenChange={(o) => !o && setReviewing(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Évaluer la startup</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Note</Label>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" aria-label={`${n} sur 5`} onClick={() => setRating(n)}><Star className={`h-7 w-7 ${n <= rating ? "fill-status-warning text-status-warning" : "text-muted-foreground"}`} /></button>
                ))}
              </div>
            </div>
            <div><Label htmlFor="review-text">Commentaire</Label><Textarea id="review-text" value={reviewText} maxLength={FEEDBACK_MAX} onChange={(e) => setReviewText(e.target.value)} rows={4} /></div>
          </div>
          <DialogFooter><Button onClick={() => submitReview.mutate()} disabled={submitReview.isPending}>Publier</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
