import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BadgeCheck, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ROLE_LABELS, type RoleStatus, type RoleType } from "@/hooks/useUserRoles";

interface RoleRequest {
  user_id: string;
  role_type: RoleType;
  status: RoleStatus;
  activated_at: string;
  reviewed_at: string | null;
}

const STATUS_LABEL: Record<RoleStatus, string> = { pending: "En attente", approved: "Validé", rejected: "Refusé" };
const STATUS_ORDER: Record<RoleStatus, number> = { pending: 0, approved: 1, rejected: 2 };
const fmt = (d?: string | null) => (d ? new Date(d).toLocaleDateString("fr-FR") : "—");

/** Admin screen: validate or refuse the mentor, investor and incubator roles accounts asked for. */
export default function RoleRequestsManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "role-requests"],
    queryFn: async () => {
      const [requests, accounts] = await Promise.all([
        supabase.from("user_role_types").select("user_id, role_type, status, activated_at, reviewed_at").neq("role_type", "startuper").order("activated_at", { ascending: true }),
        supabase.rpc("get_users_with_roles"),
      ]);
      if (requests.error) throw requests.error;
      if (accounts.error) throw accounts.error;
      const names = new Map<string, { full_name: string | null; email: string | null }>();
      (accounts.data || []).forEach((a: any) => names.set(a.user_id, { full_name: a.full_name, email: a.email }));
      return ((requests.data || []) as unknown as RoleRequest[])
        .map((r) => ({ ...r, ...(names.get(r.user_id) || { full_name: null, email: null }) }))
        .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
    },
  });

  const decide = useMutation({
    mutationFn: async ({ request, status }: { request: RoleRequest; status: RoleStatus }) => {
      const { error } = await supabase.from("user_role_types").update({ status }).eq("user_id", request.user_id).eq("role_type", request.role_type);
      if (error) throw error;
      return status;
    },
    onSuccess: (status) => {
      toast({ title: status === "approved" ? "Rôle validé" : "Rôle refusé", description: "Le compte concerné reçoit une notification." });
      queryClient.invalidateQueries({ queryKey: ["admin", "role-requests"] });
    },
    onError: () => toast({ title: "La décision n'a pas pu être enregistrée", description: "Réessayez dans un instant.", variant: "destructive" }),
  });

  const pending = (query.data || []).filter((r) => r.status === "pending").length;

  return (
    <Card data-testid="role-requests">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg"><BadgeCheck className="h-5 w-5 text-primary" /> Rôles à valider</CardTitle>
        <CardDescription>
          Les rôles Mentor, Investisseur et Incubateur n'ouvrent leur vue qu'après votre validation. {pending > 0 ? `${pending} demande${pending > 1 ? "s" : ""} en attente.` : "Aucune demande en attente."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {query.isLoading ? (
          <div className="flex justify-center py-10" role="status" aria-label="Chargement"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : query.isError ? (
          <p role="alert" className="text-sm text-status-danger">Les demandes n'ont pas pu être chargées. Rechargez la page pour réessayer.</p>
        ) : query.data!.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">Aucun compte n'a encore demandé le rôle Mentor, Investisseur ou Incubateur.</p>
        ) : (
          <ul className="divide-y">
            {query.data!.map((r) => {
              const busy = decide.isPending && decide.variables?.request.user_id === r.user_id && decide.variables?.request.role_type === r.role_type;
              return (
                <li key={`${r.user_id}:${r.role_type}`} className="flex flex-wrap items-center gap-3 py-3" data-testid="role-request">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium break-words">{r.full_name || "Nom non renseigné"} · {ROLE_LABELS[r.role_type]}</p>
                    <p className="text-xs text-muted-foreground break-all">
                      {r.email || "—"} · demandé le {fmt(r.activated_at)}{r.reviewed_at ? ` · décidé le ${fmt(r.reviewed_at)}` : ""}
                    </p>
                  </div>
                  <Badge variant="outline" className={r.status === "pending" ? "border-status-warning text-status-warning" : r.status === "approved" ? "border-status-success text-status-success" : "border-status-danger text-status-danger"}>
                    {STATUS_LABEL[r.status]}
                  </Badge>
                  <div className="flex gap-2">
                    {r.status !== "approved" && <Button size="sm" disabled={busy} onClick={() => decide.mutate({ request: r, status: "approved" })}>Valider</Button>}
                    {r.status !== "rejected" && <Button size="sm" variant="outline" disabled={busy} onClick={() => decide.mutate({ request: r, status: "rejected" })}>{r.status === "approved" ? "Retirer" : "Refuser"}</Button>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
