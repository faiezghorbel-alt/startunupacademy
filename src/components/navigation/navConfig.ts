import type { CapitalStage } from "@/utils/stageTaxonomy";

export interface NavItem {
  to: string;
  title: string;
  desc?: string;
}

export type PoleKey = "academy" | "ai" | "legal" | "green";

export interface JourneyNavStage {
  /** Journey stage number (1 → 4). */
  id: 1 | 2 | 3 | 4;
  titleKey: string;
  title: string;
  pole: PoleKey;
  items: NavItem[];
}

/** "Parcours & Outils": every tool grouped by the 4 founder stages. */
export const JOURNEY_NAV: JourneyNavStage[] = [
  {
    id: 1,
    titleKey: "nav.stage1",
    title: "Idéation & Équipe",
    pole: "academy",
    items: [
      { to: "/fondements/effectuation", title: "Effectuation", desc: "Partir de ses moyens" },
      { to: "/formation/design-thinking", title: "Design Thinking", desc: "Comprendre le problème" },
      { to: "/cofounders", title: "Matching co-fondateurs", desc: "Trouver son binôme" },
      { to: "/c-chief", title: "Diagnostic équipe dirigeante", desc: "C-CHIEF" },
      { to: "/formation/disciplined-entrepreneurship", title: "Disciplined Entrepreneurship", desc: "24 étapes" },
      { to: "/formation/mental-models", title: "Mental Models", desc: "Mieux décider" },
    ],
  },
  {
    id: 2,
    titleKey: "nav.stage2",
    title: "Modèle & Validation",
    pole: "ai",
    items: [
      { to: "/communaute/lean-canvas-lab", title: "Lean Canvas Lab", desc: "Atelier interactif" },
      { to: "/startups", title: "Mom Test", desc: "Entretiens clients" },
      { to: "/pole-strategique", title: "MVP Validator & tests V1", desc: "Pôle Stratégique" },
      { to: "/formation/business-model", title: "Business Model", desc: "Patterns et canevas" },
      { to: "/formation/bm-comparison", title: "BMC vs Lean", desc: "Choisir son canevas" },
      { to: "/market-intelligence", title: "Market Intelligence", desc: "Analyse marché Tunisie" },
    ],
  },
  {
    id: 3,
    titleKey: "nav.stage3",
    title: "Structuration & Startup Act",
    pole: "legal",
    items: [
      { to: "/formation/startup-montage", title: "Montage des startups", desc: "Créer sa société" },
      { to: "/ecosysteme", title: "Startup Act", desc: "Label et maturité" },
      { to: "/profil/conformite", title: "Conformité juridique", desc: "Obligations légales" },
      { to: "/formation/operating-model", title: "Operating Model", desc: "Organiser l'exécution" },
      { to: "/formation/platform-strategy", title: "Platform Strategy", desc: "Modèles de plateforme" },
    ],
  },
  {
    id: 4,
    titleKey: "nav.stage4",
    title: "Croissance & Levée",
    pole: "green",
    items: [
      { to: "/formation/growth-hacking", title: "Growth Hacking", desc: "Acquisition et rétention" },
      { to: "/formation/croissance", title: "Croissance & métriques", desc: "86 KPIs, heatmap" },
      { to: "/formation/startup-marketing", title: "Marketing des startups", desc: "Positionnement" },
      { to: "/financement", title: "Financement", desc: "Programmes et fonds" },
      { to: "/candidatures", title: "Mes candidatures", desc: "Suivi des dossiers" },
      { to: "/deal-room", title: "Deal Room", desc: "Documents investisseurs" },
      { to: "/communaute/invest", title: "Invest", desc: "Préparer sa levée" },
    ],
  },
];

export const ACADEMY_NAV: NavItem[] = [
  { to: "/formations", title: "Formations, parcours & quiz", desc: "Catalogue complet" },
  { to: "/formation/lean-canvas", title: "Lean Canvas", desc: "Formation" },
  { to: "/formation/ai-business", title: "IA & Business", desc: "Formation" },
  { to: "/startups", title: "Fondements & glossaire", desc: "Vocabulaire startup" },
  { to: "/knowledge", title: "Ressources téléchargeables", desc: "Base de connaissances" },
  { to: "/recherche", title: "Recherche avancée", desc: "Slides, concepts, outils" },
  { to: "/communaute/devenir-formateur", title: "Devenir formateur", desc: "Animer une formation" },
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
  { to: "/mission-control", title: "Mission Control" },
  { to: "/roadmap", title: "Mon parcours" },
  { to: "/pole-strategique", title: "Tous mes projets" },
  { to: "/notifications", title: "Notifications" },
  { to: "/onboarding", title: "Mon profil" },
  { to: "/profil/donnees", title: "Mes données (RGPD)" },
  { to: "/profil/consentement", title: "Mon consentement" },
  { to: "/profil/roles", title: "Mes rôles" },
  { to: "/mentor-dashboard", title: "Espace mentor" },
  { to: "/coach-dashboard", title: "Espace coach" },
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
