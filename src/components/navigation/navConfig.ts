import type { CapitalStage } from "@/utils/stageTaxonomy";

/** Nature of a learning content: A = Académie (course), P = Parcours (guided path), O = Outil (tool). */
export type ContentKind = "A" | "P" | "O";

export interface NavItem {
  to: string;
  title: string;
  desc?: string;
  kind?: ContentKind;
}

export const CONTENT_KINDS: { kind: ContentKind; labelKey: string; label: string }[] = [
  { kind: "A", labelKey: "nav.kindA", label: "Académie" },
  { kind: "P", labelKey: "nav.kindP", label: "Parcours" },
  { kind: "O", labelKey: "nav.kindO", label: "Outils" },
];

export type PoleKey = "academy" | "ai" | "legal" | "green";

export interface JourneyNavStage {
  /** Journey stage number (1 → 4). */
  id: 1 | 2 | 3 | 4;
  titleKey: string;
  title: string;
  pole: PoleKey;
  items: NavItem[];
}

/** Académie menu, first part: every course, path and tool grouped by the 4 founder stages. */
export const JOURNEY_NAV: JourneyNavStage[] = [
  {
    id: 1,
    titleKey: "nav.stage1",
    title: "Idéation & Équipe",
    pole: "academy",
    items: [
      { to: "/formation/effectuation", title: "Effectuation", desc: "Partir de ses moyens", kind: "A" },
      { to: "/formation/design-thinking", title: "Design Thinking", desc: "Comprendre le problème", kind: "A" },
      { to: "/cofounders", title: "Matching co-fondateurs", desc: "Trouver son binôme", kind: "O" },
      { to: "/c-chief", title: "Diagnostic équipe dirigeante", desc: "C-CHIEF", kind: "O" },
      { to: "/formation/c-chief", title: "C-CHIEF : diriger l'équipe", desc: "Rôles de direction", kind: "A" },
      { to: "/formation/disciplined-entrepreneurship", title: "Disciplined Entrepreneurship", desc: "15 tactiques", kind: "A" },
      { to: "/formation/mental-models", title: "Mental Models", desc: "Mieux décider", kind: "A" },
    ],
  },
  {
    id: 2,
    titleKey: "nav.stage2",
    title: "Modèle & Validation",
    pole: "ai",
    items: [
      { to: "/communaute/lean-canvas-lab", title: "Lean Canvas Lab", desc: "Atelier interactif", kind: "O" },
      { to: "/startups", title: "Mom Test", desc: "Entretiens clients", kind: "A" },
      { to: "/pole-strategique", title: "MVP Validator & tests V1", desc: "Pôle Stratégique", kind: "O" },
      { to: "/formation/business-model", title: "Business Model", desc: "Parcours, modèles et canevas", kind: "A" },
      { to: "/formation/green-business", title: "Green Business", desc: "Entreprendre dans l'économie verte", kind: "A" },
      { to: "/formation/economie-circulaire", title: "Économie circulaire", desc: "Boucler sans perdre de valeur", kind: "A" },
      { to: "/formation/bm-comparison", title: "BMC vs Lean", desc: "Choisir son canevas", kind: "A" },
      { to: "/market-intelligence", title: "Market Intelligence", desc: "Analyse marché Tunisie", kind: "O" },
    ],
  },
  {
    id: 3,
    titleKey: "nav.stage3",
    title: "Structuration & Startup Act",
    pole: "legal",
    items: [
      { to: "/formation/startup-montage", title: "Montage des startups", desc: "Créer sa société", kind: "A" },
      { to: "/ecosysteme", title: "Startup Act", desc: "Label et maturité", kind: "P" },
      { to: "/profil/conformite", title: "Conformité juridique", desc: "Obligations légales", kind: "O" },
      { to: "/formation/operating-model", title: "Operating Model", desc: "Organiser l'exécution", kind: "A" },
      { to: "/formation/platform-strategy", title: "Platform Strategy", desc: "Modèles de plateforme", kind: "A" },
    ],
  },
  {
    id: 4,
    titleKey: "nav.stage4",
    title: "Croissance & Levée",
    pole: "green",
    items: [
      { to: "/formation/growth-hacking", title: "Growth Hacking", desc: "Acquisition et rétention", kind: "A" },
      { to: "/formation/scaling-lean", title: "Scaling Lean", desc: "Traction et expérimentation", kind: "A" },
      { to: "/formation/metriques-croissance", title: "Métriques & Croissance", desc: "Formules, cap table, écosystèmes", kind: "A" },
      { to: "/formation/croissance", title: "Croissance & métriques", desc: "86 KPIs, heatmap", kind: "A" },
      { to: "/formation/startup-marketing", title: "Marketing des startups", desc: "Positionnement", kind: "A" },
      { to: "/financement", title: "Financement", desc: "Programmes et fonds", kind: "P" },
      { to: "/candidatures", title: "Mes candidatures", desc: "Suivi des dossiers", kind: "P" },
      { to: "/deal-room", title: "Deal Room", desc: "Documents investisseurs", kind: "O" },
      { to: "/communaute/invest", title: "Invest", desc: "Préparer sa levée", kind: "P" },
    ],
  },
];

/** Académie menu, second part: catalogue and resources that belong to no single stage. */
export const ACADEMY_NAV: NavItem[] = [
  { to: "/formations", title: "Formations, parcours & quiz", desc: "Catalogue complet", kind: "A" },
  { to: "/formation/lean-canvas", title: "Lean Canvas / Running Lean", desc: "Modèle et validation", kind: "A" },
  { to: "/formation/ai-business", title: "IA & Business", desc: "Formation", kind: "A" },
  { to: "/startups", title: "Fondements & glossaire", desc: "Vocabulaire startup", kind: "A" },
  { to: "/knowledge", title: "Ressources téléchargeables", desc: "Base de connaissances", kind: "A" },
  { to: "/recherche", title: "Recherche avancée", desc: "Slides, concepts, outils", kind: "O" },
  { to: "/roadmap", title: "Mon parcours", desc: "Étapes et badges", kind: "P" },
  { to: "/communaute/devenir-formateur", title: "Devenir formateur", desc: "Animer une formation", kind: "P" },
];

export const ECOSYSTEM_NAV: NavItem[] = [
  { to: "/ecosysteme", title: "Carte & acteurs", desc: "Écosystème tunisien" },
  { to: "/annuaire", title: "Partenaires & pépinières", desc: "Par gouvernorat" },
  { to: "/financement", title: "Programmes de financement", desc: "Fonds, subventions, VC" },
  { to: "/evenements", title: "Événements", desc: "Pitch days, meetups" },
  { to: "/market-intelligence", title: "Market Intelligence", desc: "Données marché" },
];

export const COMMUNITY_NAV: NavItem[] = [
  { to: "/communaute", title: "Espace communauté", desc: "Vue d'ensemble" },
  { to: "/feed", title: "Feed communautaire", desc: "Wins, questions, ressources" },
  { to: "/communaute/forum", title: "Forum", desc: "Discussions" },
  { to: "/mentors", title: "Mentors", desc: "Annuaire et réservation" },
  { to: "/marketplace", title: "Marketplace", desc: "Startups du programme" },
];

export const ACCOUNT_NAV: NavItem[] = [
  { to: "/dashboard", title: "Cockpit projet" },
  { to: "/mission-control", title: "Mission Control (accompagnement)" },
  { to: "/roadmap", title: "Mon parcours" },
  { to: "/pole-strategique", title: "Tous mes projets" },
  { to: "/notifications", title: "Notifications" },
  { to: "/onboarding", title: "Mon profil" },
  { to: "/profil/donnees", title: "Mes données (RGPD)" },
  { to: "/profil/consentement", title: "Mon consentement" },
  { to: "/profil/roles", title: "Mes rôles" },
];

/** Single founder cockpit (FounderWorkspace). */
export const COCKPIT_PATH = "/dashboard";

/** Founder stage (6 capital stages) → journey stage (1 → 4) whose tools are recommended. */
export function journeyStageForFounder(stage?: string | null): 1 | 2 | 3 | 4 | null {
  switch (stage as CapitalStage) {
    case "student":
    case "student-entrepreneur":
      return 1;
    case "pre-seed":
      return 2;
    case "seed":
      return 3;
    case "serie-a":
    case "accelerated":
      return 4;
    default:
      return null;
  }
}

export function recommendedTools(stage?: string | null, limit = 3): NavItem[] {
  const id = journeyStageForFounder(stage);
  if (!id) return [];
  return JOURNEY_NAV.find((s) => s.id === id)!.items.slice(0, limit);
}

/** Every path the navigation links to; used to check no route is orphaned. */
export function allNavPaths(): string[] {
  return [
    COCKPIT_PATH,
    ...JOURNEY_NAV.flatMap((s) => s.items),
    ...ACADEMY_NAV,
    ...ECOSYSTEM_NAV,
    ...COMMUNITY_NAV,
    ...ACCOUNT_NAV,
  ].map((i) => (typeof i === "string" ? i : i.to));
}
