import { JOURNEY_STAGES, totalMaxPoints } from "@/data/journeyStages";

export type WorkspaceTab = "execution" | "business" | "legal" | "funding";
export const WORKSPACE_TABS: WorkspaceTab[] = ["execution", "business", "legal", "funding"];

export type ProjectSourceKind = "incubation" | "mvp" | "strategic";

/** Startup Act / legal criteria — the same checklist LegalStatusCard displays. */
export const LEGAL_CRITERIA = [
  { key: "rne_registered", label: "Immatriculation au RNE" },
  { key: "patente_obtained", label: "Patente" },
  { key: "bank_account_pro", label: "Compte bancaire professionnel" },
  { key: "startup_act_labeled", label: "Label Startup Act" },
  { key: "cnss_declared", label: "Déclaration CNSS" },
] as const;

/** Deal Room sections, same ids as the Deal Room page. */
export const DEAL_ROOM_CATEGORIES = [
  { id: "financials", label: "Financials" },
  { id: "legal", label: "Legal" },
  { id: "pitch", label: "Pitch" },
  { id: "team", label: "Team" },
  { id: "traction", label: "Traction" },
] as const;

export interface Ratio {
  done: number;
  total: number;
  /** Labels of what is still missing, in order. */
  missing: string[];
}

export const pct = (done: number, total: number) => (total > 0 ? Math.round((done / total) * 100) : 0);

export function startupActEligibility(row: Record<string, unknown> | null | undefined): Ratio {
  const missing = LEGAL_CRITERIA.filter((c) => !row?.[c.key]).map((c) => c.label);
  return { done: LEGAL_CRITERIA.length - missing.length, total: LEGAL_CRITERIA.length, missing };
}

/** Field experiments: a test is completed once it has a verdict (passed or failed). */
export function experimentProgress(results: Array<{ status?: string | null }> | null | undefined): Ratio & { passed: number } {
  const list = results || [];
  const passed = list.filter((r) => r.status === "passed").length;
  const done = passed + list.filter((r) => r.status === "failed").length;
  return { done, total: list.length, passed, missing: [] };
}

/** Deal Room readiness: a section is ready when it holds at least one document. */
export function dealRoomReadiness(docs: Array<{ category?: string | null }> | null | undefined): Ratio {
  const present = new Set((docs || []).map((d) => d.category));
  const missing = DEAL_ROOM_CATEGORIES.filter((c) => !present.has(c.id)).map((c) => c.label);
  return { done: DEAL_ROOM_CATEGORIES.length - missing.length, total: DEAL_ROOM_CATEGORIES.length, missing };
}

/** Journey progress, same rules as the roadmap page. `completed` holds "stageId:taskId" keys. */
export function journeyStats(completed: Set<string>) {
  const stageProgress = (id: number) => {
    const st = JOURNEY_STAGES.find((x) => x.id === id);
    if (!st) return 0;
    return pct(st.tasks.filter((t) => completed.has(`${id}:${t.id}`)).length, st.tasks.length);
  };
  const stageUnlocked = (id: number) => id === 1 || stageProgress(id - 1) >= 60;
  let earned = 0;
  JOURNEY_STAGES.forEach((st) =>
    st.tasks.forEach((t) => {
      if (completed.has(`${st.id}:${t.id}`)) earned += t.points || 0;
    })
  );
  const current = JOURNEY_STAGES.find((st) => stageProgress(st.id) < 100) || JOURNEY_STAGES[JOURNEY_STAGES.length - 1];
  return { stageProgress, stageUnlocked, maturity: pct(earned, totalMaxPoints), currentStageId: current.id };
}

export interface NextActionInput {
  project: { id: string; source: ProjectSourceKind; bmValidated: boolean } | null;
  hasMvpSpace: boolean;
  experiments: Ratio;
  legal: Ratio;
  dealRoom: Ratio;
  matchedPrograms: number;
  applications: number;
}

export interface NextAction {
  id: "create-project" | "validate-model" | "open-mvp-space" | "launch-tests" | "finish-tests" | "legal" | "deal-room" | "apply" | "follow-up";
  title: string;
  description: string;
  cta: string;
  /** Page to open… */
  to?: string;
  /** …or workspace tab to show. */
  tab?: WorkspaceTab;
}

/** First missing step of the project, in the order a founder goes through them. */
export function nextBestAction(i: NextActionInput): NextAction {
  const p = i.project;
  if (!p) {
    return {
      id: "create-project",
      title: "Créer votre projet",
      description: "Le cockpit se remplit dès qu'un projet est actif.",
      cta: "Créer un projet",
      to: "/pole-strategique/new",
    };
  }
  if (!p.bmValidated) {
    return {
      id: "validate-model",
      title: "Valider votre modèle économique",
      description: "Le modèle n'est pas encore validé : c'est le préalable aux tests terrain et au financement.",
      cta: p.source === "incubation" ? "Continuer l'incubation" : "Ouvrir le Lean Canvas Lab",
      to: p.source === "incubation" ? `/pole-strategique/${p.id}` : "/communaute/lean-canvas-lab",
    };
  }
  if (!i.hasMvpSpace) {
    return {
      id: "open-mvp-space",
      title: "Ouvrir l'espace de validation MVP",
      description: "Ce projet n'a pas encore d'espace de tests : hypothèses, personas et sprints y sont suivis.",
      cta: "Ouvrir l'espace MVP",
      to: p.source === "incubation" ? `/strategic-console/${p.id}` : "/pole-strategique",
    };
  }
  if (i.experiments.total === 0) {
    return {
      id: "launch-tests",
      title: "Lancer vos premiers tests terrain",
      description: "Aucune expérience n'est encore planifiée pour ce projet.",
      cta: "Lancer les tests V1",
      tab: "execution",
    };
  }
  if (i.experiments.done < i.experiments.total) {
    const left = i.experiments.total - i.experiments.done;
    return {
      id: "finish-tests",
      title: `Terminer ${left} test${left > 1 ? "s" : ""} terrain`,
      description: `${i.experiments.done} expérience${i.experiments.done > 1 ? "s" : ""} sur ${i.experiments.total} ont un résultat.`,
      cta: "Reprendre les tests",
      tab: "execution",
    };
  }
  if (i.legal.missing.length > 0) {
    return {
      id: "legal",
      title: `Compléter : ${i.legal.missing[0]}`,
      description: `${i.legal.done} critère${i.legal.done > 1 ? "s" : ""} Startup Act validé${i.legal.done > 1 ? "s" : ""} sur ${i.legal.total}.`,
      cta: "Mettre à jour ma conformité",
      to: "/profil/conformite",
    };
  }
  if (i.dealRoom.missing.length > 0) {
    return {
      id: "deal-room",
      title: `Ajouter vos documents « ${i.dealRoom.missing[0]} »`,
      description: `${i.dealRoom.done} rubrique${i.dealRoom.done > 1 ? "s" : ""} de la Deal Room sur ${i.dealRoom.total} contiennent un document.`,
      cta: "Ouvrir la Deal Room",
      to: "/deal-room",
    };
  }
  if (i.applications === 0) {
    return {
      id: "apply",
      title: "Candidater à un programme de financement",
      description:
        i.matchedPrograms > 0
          ? `${i.matchedPrograms} programme${i.matchedPrograms > 1 ? "s" : ""} correspond${i.matchedPrograms > 1 ? "ent" : ""} à votre projet.`
          : "Votre dossier est prêt : parcourez les programmes ouverts.",
      cta: "Voir les programmes",
      tab: "funding",
    };
  }
  return {
    id: "follow-up",
    title: "Suivre vos candidatures",
    description: "Toutes les étapes sont complètes : gardez vos dossiers à jour.",
    cta: "Mes candidatures",
    to: "/candidatures",
  };
}
