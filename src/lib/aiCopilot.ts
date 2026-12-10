/**
 * Rules of the unified AI copilot: expert modes, which mode a page opens,
 * the quick prompts, and how each mode is routed to its backend function.
 * Pure functions only, so they stay testable (see src/test/aiCopilot.test.ts).
 */

export type CopilotMode =
  | "strategist"
  | "business-model"
  | "validation"
  | "ecosystem"
  | "tutor"
  | "investment"
  | "patterns"
  | "market";

export type CopilotFunction =
  | "strategic-orchestrator"
  | "lean-canvas-chatbot"
  | "mvp-chatbot"
  | "formation-chatbot"
  | "invest-chatbot"
  | "market-intelligence-chatbot"
  | "patterns-assistant";

export interface QuickPrompt {
  label: string;
  /** What is actually sent to the expert. */
  text: string;
  /** Market mode only: which analysis the market function runs. */
  analysisType?: "hidden-truths" | "assumptions" | "stress-test";
}

export interface CopilotModeConfig {
  id: CopilotMode;
  label: string;
  persona: string;
  fn: CopilotFunction;
  /** Contextual modes are picked from the page; the others are chosen by hand. */
  contextual: boolean;
  prompts: [QuickPrompt, QuickPrompt, QuickPrompt];
}

export const COPILOT_MODES: CopilotModeConfig[] = [
  {
    id: "business-model",
    label: "Architecte Business Model",
    persona: "Lean Canvas, proposition de valeur et modèle économique",
    fn: "lean-canvas-chatbot",
    contextual: true,
    prompts: [
      { label: "Critiquer mon Lean Canvas", text: "Critique mon Lean Canvas : identifie les blocs les plus fragiles et propose une amélioration concrète pour chacun." },
      { label: "Affiner ma proposition de valeur", text: "Aide-moi à formuler une proposition de valeur unique, claire et différenciante pour mon projet." },
      { label: "Repérer mes hypothèses risquées", text: "Quelles sont les 5 hypothèses les plus risquées de mon modèle économique, et dans quel ordre les tester ?" },
    ],
  },
  {
    id: "validation",
    label: "Coach Lean & Validation Terrain",
    persona: "MVP, tests terrain, Mom Test et sprints",
    fn: "mvp-chatbot",
    contextual: true,
    prompts: [
      { label: "Générer 5 questions Mom Test", text: "Génère 5 questions Mom Test adaptées à mon projet pour mes prochains entretiens clients." },
      { label: "Choisir mon type de MVP", text: "Quel type de MVP est le plus adapté à mon projet, et quel est le plus petit test que je peux lancer cette semaine ?" },
      { label: "Planifier mon prochain sprint", text: "Propose un sprint de validation de 2 semaines : objectifs, expériences, critères de succès et tâches." },
    ],
  },
  {
    id: "ecosystem",
    label: "Expert Écosystème & Financement Tunisie",
    persona: "Startup Act, juridique et financements tunisiens",
    fn: "strategic-orchestrator",
    contextual: true,
    prompts: [
      { label: "Évaluer mes critères Startup Act", text: "Évalue mon projet au regard des critères du label Startup Act (ancienneté, indépendance du capital, innovation, scalabilité, équipe) et indique ce qu'il me manque." },
      { label: "Trouver mes financements", text: "Quels mécanismes de financement tunisiens correspondent à mon stade, et dans quel ordre les solliciter ?" },
      { label: "Choisir ma forme juridique", text: "SUARL, SARL ou SA : compare ces formes pour mon projet (capital, gouvernance, fiscalité) et recommande-m'en une." },
    ],
  },
  {
    id: "tutor",
    label: "Tuteur Pédagogique",
    persona: "Explications, révisions et exercices sur les formations",
    fn: "formation-chatbot",
    contextual: true,
    prompts: [
      { label: "Résumer les points clés", text: "Résume les points clés de cette formation en 5 idées à retenir." },
      { label: "Me faire réviser", text: "Pose-moi 3 questions de révision sur cette formation, puis corrige mes réponses." },
      { label: "Appliquer à mon projet", text: "Montre-moi comment appliquer concrètement cette formation à mon projet, étape par étape." },
    ],
  },
  {
    id: "strategist",
    label: "Stratège Startup",
    persona: "Vision d'ensemble et prochaines étapes du projet",
    fn: "strategic-orchestrator",
    contextual: false,
    prompts: [
      { label: "Définir ma prochaine étape", text: "Quelle est la prochaine étape prioritaire pour mon projet, et pourquoi ?" },
      { label: "Analyser mes risques", text: "Analyse les principaux risques de mon projet et propose une parade pour chacun." },
      { label: "Planifier mes 90 jours", text: "Structure un plan d'action sur 90 jours pour mon projet, avec jalons et indicateurs." },
    ],
  },
  {
    id: "investment",
    label: "Levée de fonds & Dossier investisseur",
    persona: "Pitch, valorisation et préparation des dossiers",
    fn: "invest-chatbot",
    contextual: false,
    prompts: [
      { label: "Préparer mon pitch deck", text: "Propose la structure de mon pitch deck, diapositive par diapositive, avec le message clé de chacune." },
      { label: "Estimer ma valorisation", text: "Quelles méthodes de valorisation conviennent à mon stade, et quelles données dois-je réunir ?" },
      { label: "Anticiper les questions", text: "Quelles sont les 10 questions qu'un investisseur me posera, et comment y répondre ?" },
    ],
  },
  {
    id: "patterns",
    label: "Expert Patterns de Business Model",
    persona: "60 patterns du Navigator et patterns durables",
    fn: "patterns-assistant",
    contextual: false,
    prompts: [
      { label: "Trouver mon pattern", text: "Quels patterns de business model correspondent le mieux à mon projet, et pourquoi ?" },
      { label: "Comparer deux patterns", text: "Compare l'abonnement et le freemium pour mon projet : avantages, limites et conditions de réussite." },
      { label: "Combiner des patterns", text: "Propose une combinaison innovante de 2 ou 3 patterns pour mon projet." },
    ],
  },
  {
    id: "market",
    label: "Analyste Marché",
    persona: "Vérités cachées, hypothèses et mise à l'épreuve",
    fn: "market-intelligence-chatbot",
    contextual: false,
    prompts: [
      { label: "Révéler les vérités cachées", text: "Révèle les vérités cachées de mon marché à partir de la description de mon projet.", analysisType: "hidden-truths" },
      { label: "Lister mes hypothèses", text: "Liste les hypothèses de marché sur lesquelles repose mon projet.", analysisType: "assumptions" },
      { label: "Mettre mon idée à l'épreuve", text: "Mets mon idée à l'épreuve comme le ferait un investisseur exigeant.", analysisType: "stress-test" },
    ],
  },
];

export const DEFAULT_MODE: CopilotMode = "strategist";

export function modeConfig(mode: CopilotMode): CopilotModeConfig {
  return COPILOT_MODES.find((m) => m.id === mode) ?? COPILOT_MODES.find((m) => m.id === DEFAULT_MODE)!;
}

const starts = (path: string, prefixes: string[]) => prefixes.some((p) => path === p || path.startsWith(p + "/"));

/** Expert mode a page opens by default. */
export function modeForPath(pathname: string, search = ""): CopilotMode {
  const path = pathname.replace(/\/+$/, "") || "/";

  // Lean Canvas / Business Model pages win over the generic "formation" rule.
  if (starts(path, ["/formation/lean-canvas", "/formation/business-model", "/formation/bm-comparison", "/communaute/lean-canvas-lab", "/lean-canvas-lab"])) return "business-model";
  if (starts(path, ["/pole-strategique", "/strategic-console", "/mvp-validator", "/knowledge"])) return "validation";
  if (starts(path, ["/formation/startup-montage", "/ecosysteme", "/financement", "/candidatures", "/profil/conformite", "/annuaire", "/partenaires"])) return "ecosystem";
  if (starts(path, ["/deal-room", "/communaute/invest"])) return "investment";
  if (starts(path, ["/market-intelligence"])) return "market";
  if (starts(path, ["/formations", "/formation", "/fondements", "/c-chief"])) return "tutor";

  // The founder cockpit follows its open tab.
  if (starts(path, ["/dashboard", "/incubation-dashboard"])) {
    const tab = new URLSearchParams(search).get("tab");
    if (tab === "business") return "business-model";
    if (tab === "legal" || tab === "funding") return "ecosystem";
    if (tab === "execution") return "validation";
  }
  return DEFAULT_MODE;
}

export interface CopilotProject {
  projectId: string;
  source: string;
  name: string;
  sector?: string | null;
  productStage?: string | null;
  capitalStage?: string | null;
  governorate?: string | null;
  bmValidated?: boolean;
}

export interface CopilotMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** Assistant messages: saved in the project already. */
  saved?: boolean;
}

/** One line describing the active project, given to every expert. */
export function projectContextLine(project: CopilotProject | null): string {
  if (!project) return "";
  const parts = [`Projet actif : ${project.name}`];
  if (project.sector) parts.push(`secteur ${project.sector}`);
  if (project.productStage) parts.push(`stade produit ${project.productStage}`);
  if (project.capitalStage) parts.push(`stade de financement ${project.capitalStage}`);
  if (project.governorate) parts.push(`gouvernorat ${project.governorate}`);
  parts.push(project.bmValidated ? "modèle économique validé" : "modèle économique non validé");
  return `[${parts.join(" · ")}]`;
}

type ApiMessage = { role: "user" | "assistant"; content: string };

/** Adds the project line to the first user message (the visible history stays untouched). */
export function withProjectContext(messages: CopilotMessage[], project: CopilotProject | null): ApiMessage[] {
  const line = projectContextLine(project);
  let done = false;
  return messages.map((m) => {
    if (line && !done && m.role === "user") {
      done = true;
      return { role: m.role, content: `${line}\n\n${m.content}` };
    }
    return { role: m.role, content: m.content };
  });
}

const transcript = (messages: CopilotMessage[]) =>
  messages.map((m) => `${m.role === "user" ? "Porteur de projet" : "Expert"} : ${m.content}`).join("\n\n");

const ECOSYSTEM_PERSONA = `Tu es un expert de l'écosystème entrepreneurial tunisien : Startup Act (label et pré-label, Collège des Startups, bourse de vie), droit des sociétés tunisien (SUARL, SARL, SA, RNE, TIA-APII), et financements (APII / FOPRODI, BTS, BFPME, CDC, Smart Capital, fonds d'amorçage agréés CMF, business angels). Réponds de façon concrète et actionnable, en précisant quand une règle doit être vérifiée auprès de la source officielle.`;

const GENERIC_FORMATION = {
  name: "Parcours StarTunUp Academy",
  context: "Catalogue de formations : Design Thinking, Lean Canvas & Running Lean, Business Model Canvas, Growth Hacking, Croissance & Métriques, Marketing Startups, Operating Model Canvas, Mental Models, Platform Strategy, Montage des Startups, Disciplined Entrepreneurship, Effectuation, C-CHIEF Leadership, AI For Business, Écosystème Startup Tunisien.",
};

export interface CopilotPageContext {
  formation?: { name: string; context: string } | null;
  patternSpace?: string | null;
}

export interface CopilotRequest {
  fn: CopilotFunction;
  body: Record<string, unknown>;
  /** false when the function answers with one JSON document instead of a stream. */
  stream: boolean;
}

/** Routes a conversation to the backend function of its mode, with the body that function expects. */
export function buildCopilotRequest(
  mode: CopilotMode,
  messages: CopilotMessage[],
  project: CopilotProject | null,
  page: CopilotPageContext = {},
  analysisType?: QuickPrompt["analysisType"],
): CopilotRequest {
  const { fn } = modeConfig(mode);
  const withContext = withProjectContext(messages, project);
  switch (mode) {
    case "ecosystem":
      return {
        fn,
        stream: true,
        body: {
          type: "strategic_consultation",
          projectId: project?.projectId,
          prompt: [ECOSYSTEM_PERSONA, projectContextLine(project), "Conversation :", transcript(messages), "Réponds à la dernière demande du porteur de projet."].filter(Boolean).join("\n\n"),
        },
      };
    case "tutor": {
      const formation = page.formation ?? GENERIC_FORMATION;
      return { fn, stream: true, body: { messages: withContext, formationName: formation.name, formationContext: formation.context } };
    }
    case "investment":
      return {
        fn,
        stream: true,
        body: {
          messages: withContext,
          mode: "advisor",
          projectContext: project ? { projectName: project.name, sector: project.sector, startupStage: project.capitalStage } : undefined,
        },
      };
    case "patterns":
      return { fn, stream: true, body: { messages: withContext, space: page.patternSpace || "navigator" } };
    case "market":
      return {
        fn,
        stream: false,
        body: {
          analysisType: analysisType ?? "hidden-truths",
          sources: [{ type: "copilote", url: "conversation", content: [projectContextLine(project), transcript(messages)].filter(Boolean).join("\n\n") }],
        },
      };
    case "business-model":
    case "validation":
      return { fn, stream: true, body: { messages: withContext } };
    default:
      return {
        fn,
        stream: true,
        body: { messages: withContext, projectId: project?.projectId, startupStage: project?.capitalStage ?? undefined, hasIdea: !!project },
      };
  }
}

/** Reads the complete lines of a streamed answer; the unfinished tail is returned to be read with the next chunk. */
export function parseSse(buffer: string): { deltas: string[]; rest: string; done: boolean } {
  const deltas: string[] = [];
  let rest = buffer;
  let done = false;
  let nl: number;
  while ((nl = rest.indexOf("\n")) !== -1) {
    let line = rest.slice(0, nl);
    const after = rest.slice(nl + 1);
    if (line.endsWith("\r")) line = line.slice(0, -1);
    if (!line.startsWith("data: ")) {
      rest = after;
      continue;
    }
    const json = line.slice(6).trim();
    if (json === "[DONE]") {
      done = true;
      rest = "";
      break;
    }
    try {
      const content = JSON.parse(json).choices?.[0]?.delta?.content;
      if (content) deltas.push(content);
      rest = after;
    } catch {
      break; // incomplete JSON: wait for the next chunk
    }
  }
  return { deltas, rest, done };
}

export const HISTORY_LIMIT = 40;

export function historyKey(projectId: string | null | undefined, mode: CopilotMode): string {
  return `copilot:history:${projectId || "sans-projet"}:${mode}`;
}

export const PANEL_WIDTH = { min: 360, max: 760, default: 440 };

export function clampPanelWidth(width: number, viewport: number): number {
  const max = Math.max(PANEL_WIDTH.min, Math.min(PANEL_WIDTH.max, viewport - 48));
  return Math.round(Math.min(max, Math.max(PANEL_WIDTH.min, width)));
}

/** Pages where the floating button would get in the way. */
export function copilotHiddenOn(pathname: string): boolean {
  return ["/auth", "/admin", "/reset-password"].some((p) => pathname.startsWith(p));
}
