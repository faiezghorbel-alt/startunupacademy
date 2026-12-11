import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useUserRoles, type RoleType } from "@/hooks/useUserRoles";
import { parseAccompanistRole } from "@/lib/accompanistCockpit";
import AccompanistCockpit from "@/components/mission-control/AccompanistCockpit";
import StartuperMissionControl from "@/components/mission-control/StartuperMissionControl";

/**
 * Mission Control: the support cockpit for incubators, mentors and investors,
 * and the founder view for the Startuper role. `?role=` pre-selects a role.
 */
const MissionControl = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [userId, setUserId] = useState<string | null>(null);
  const { roles, activeRole, setActiveRole, loading } = useUserRoles(userId);

  const [loadError, setLoadError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoadError(false);
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (cancelled) return;
        if (!user) {
          if (userError && userError.name !== "AuthSessionMissingError") throw userError;
          navigate("/auth");
          return;
        }
        const { data: prof, error: profError } = await supabase.from("profiles").select("role_type").eq("user_id", user.id).maybeSingle();
        if (profError) throw profError;
        if (cancelled) return;
        // First login without a chosen role → onboarding
        if (!prof || !(prof as any).role_type) { navigate("/onboarding"); return; }
        setUserId(user.id);
      } catch (err) {
        console.error("Mission Control: chargement impossible", err);
        if (!cancelled) setLoadError(true);
      }
    })();
    return () => { cancelled = true; };
  }, [navigate, retryKey]);

  const changeRole = useCallback(
    (role: RoleType) => {
      setParams((prev) => {
        const p = new URLSearchParams(prev);
        p.set("role", role);
        p.delete("tab");
        return p;
      }, { replace: true });
      // Remember the choice only for a role the account really holds.
      if (roles.some((r) => r.role_type === role)) setActiveRole(role);
    },
    [roles, setActiveRole, setParams]
  );

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div role="alert" className="max-w-sm text-center space-y-4">
          <p className="text-sm text-foreground">Impossible de charger votre cockpit. Vérifiez votre connexion, puis réessayez.</p>
          <Button onClick={() => setRetryKey((k) => k + 1)}>Réessayer</Button>
        </div>
      </div>
    );
  }

  if (!userId || loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-pulse text-muted-foreground">Chargement du cockpit…</div></div>;
  }

  const requested = params.get("role");
  const viewRole = requested === "startuper" ? null : parseAccompanistRole(requested) ?? (requested ? null : parseAccompanistRole(activeRole));

  if (!viewRole) {
    const shown: RoleType | null = roles.some((r) => r.role_type === "startuper") ? "startuper" : parseAccompanistRole(activeRole) ? null : activeRole;
    return <StartuperMissionControl roles={roles} activeRole={shown} onRoleChange={changeRole} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container py-6 md:py-8 pb-24 md:pb-10">
        <AccompanistCockpit userId={userId} role={viewRole} roles={roles} activeRole={viewRole} onRoleChange={changeRole} />
      </main>
      <Footer />
    </div>
  );
};

export default MissionControl;
