// Formulas of the "Métriques & croissance" course: each metric has its inputs, its
// calculation and, only where a published source gives one, a reading threshold.
// The worked examples shown in the course are computed by these same functions.

export type MetricUnit = "DT" | "%" | "x" | "mois" | "h" | "";

export interface GrowthInput {
  label: string;
  /** Figure of the fictional example that runs through the whole course. */
  example: number;
  suffix?: string;
  /** A loss or a decline is a legitimate value. */
  negative?: boolean;
}

const input = (label: string, example: number, suffix?: string, negative?: boolean): GrowthInput => ({
  label,
  example,
  suffix,
  negative,
});

export const INPUTS = {
  // Problem
  interviews: input("Entretiens menés", 30),
  confirmed: input("Entretiens qui confirment le problème", 21),
  visitors: input("Visiteurs de la page d’attente", 800),
  signupsWeek: input("Inscrits cette semaine", 96),
  signupsPrevWeek: input("Inscrits la semaine précédente", 80),
  commitments: input("Engagements (lettre d’intention, acompte)", 6),
  // Product
  signups: input("Nouveaux comptes créés", 120),
  activated: input("Comptes ayant atteint la première valeur", 54),
  cohortStart: input("Clients de la cohorte au départ", 40),
  cohortActive: input("Clients de la cohorte encore actifs au mois 3", 22),
  dau: input("Utilisateurs actifs par jour (moyenne)", 180),
  mau: input("Utilisateurs actifs sur le mois", 600),
  veryDisappointed: input("Réponses « très déçu »", 27),
  respondents: input("Réponses au sondage", 60),
  customersStart: input("Clients au début du mois", 100),
  lostCustomers: input("Clients perdus dans le mois", 2),
  // Unit economics
  salesSpend: input("Dépenses ventes et marketing du mois, salaires compris", 15000, "DT"),
  newCustomers: input("Nouveaux clients du mois", 10),
  paidSpend: input("Dépenses des canaux payants", 9000, "DT"),
  paidCustomers: input("Clients venus des canaux payants", 4),
  arpu: input("Revenu mensuel moyen par client (ARPU)", 300, "DT"),
  grossMargin: input("Marge brute", 80, "%"),
  churnRate: input("Churn mensuel des clients", 2, "%"),
  gmv: input("Volume des transactions (GMV)", 200000, "DT"),
  platformRevenue: input("Revenu de la plateforme sur ce volume", 24000, "DT"),
  // Combined metrics (one quarter)
  mrrStart: input("MRR il y a 12 mois", 12000, "DT"),
  mrrNow: input("MRR aujourd’hui", 39900, "DT"),
  months: input("Nombre de mois écoulés", 12),
  mrrBase: input("MRR au début du trimestre", 30000, "DT"),
  newMrr: input("Nouveau MRR du trimestre", 9000, "DT"),
  expansionMrr: input("MRR d’expansion (montées en gamme)", 3000, "DT"),
  contractionMrr: input("MRR de contraction (baisses de formule)", 300, "DT"),
  churnedMrr: input("MRR perdu (résiliations)", 1800, "DT"),
  netBurn: input("Trésorerie nette consommée sur le trimestre", 90000, "DT", true),
  prevSalesSpend: input("Ventes et marketing du trimestre précédent", 45000, "DT"),
  cash: input("Trésorerie disponible", 480000, "DT"),
  monthlyBurn: input("Consommation nette par mois", 30000, "DT"),
  annualGrowth: input("Croissance annuelle du revenu", 232, "%", true),
  operatingMargin: input("Marge opérationnelle (négative si perte)", -75, "%", true),
  // Cap table
  preMoney: input("Valorisation pre-money", 1200000, "DT"),
  raise: input("Montant levé", 300000, "DT"),
  foundersBefore: input("Part des fondateurs avant le tour", 100, "%"),
  pool: input("Pool salariés créé, en % après le tour", 10, "%"),
  shares: input("Actions après le tour, pool compris", 10000),
  safeAmount: input("Montant du SAFE", 100000, "DT"),
  safeCap: input("Plafond post-money du SAFE", 1000000, "DT"),
  preMoney2: input("Tour suivant : pre-money", 6000000, "DT"),
  raise2: input("Tour suivant : montant levé", 1500000, "DT"),
  // Ecosystems
  members: input("Membres de la communauté", 400),
  activeMembers: input("Membres actifs sur le trimestre", 120),
  mentorHours: input("Heures de mentorat données", 180),
  mentoredStartups: input("Startups accompagnées", 30),
  startups: input("Startups actives dans la région", 45),
  population: input("Population de la région", 600000),
  births: input("Entreprises créées dans l’année", 320),
  activeFirms: input("Entreprises actives", 4000),
  created3: input("Entreprises créées il y a 3 ans", 50),
  survivors3: input("Parmi elles, encore actives", 31),
  firms10: input("Entreprises d’au moins 10 salariés", 240),
  highGrowth: input("Dont entreprises à forte croissance", 18),
  deals: input("Levées et subventions conclues", 24),
  years: input("Sur combien d’années", 2),
  seedCohort: input("Startups financées en amorçage une même année", 25),
  seriesA: input("Parmi elles, en série A sous 24 mois", 4),
  exits: input("Valeur des sorties sur 2 ans et demi", 5000000, "DT"),
  valuations: input("Valorisations des startups sur la même période", 45000000, "DT"),
  stInstitutions: input("Institutions formelles (moyenne nationale = 1)", 1.1),
  stCulture: input("Culture entrepreneuriale", 0.9),
  stInfrastructure: input("Infrastructure physique", 1.2),
  stDemand: input("Demande (marché)", 1),
  stNetworks: input("Réseaux", 0.8),
  stLeadership: input("Leadership", 0.9),
  stTalent: input("Talents", 1.3),
  stFinance: input("Financement", 0.6),
  stKnowledge: input("Nouvelles connaissances (R&D)", 1.1),
  stServices: input("Services intermédiaires", 1),
};

export type InputId = keyof typeof INPUTS;
export type Values = Record<InputId, number>;

export interface Reading {
  tone: "success" | "warning" | "danger";
  text: string;
}

export interface GrowthMetric {
  name: string;
  formula: string;
  inputs: InputId[];
  unit: MetricUnit;
  /** Null when the figures give no meaningful result. */
  compute: (v: Values) => number | null;
  /** The formula with its figures written in. */
  show: (f: (id: InputId) => string) => string;
  reading?: (result: number) => Reading;
  note?: string;
}

const ratio = (top: number, bottom: number, factor = 1) => (bottom > 0 ? (top / bottom) * factor : null);
const good = (text: string): Reading => ({ tone: "success", text });
const watch = (text: string): Reading => ({ tone: "warning", text });
const bad = (text: string): Reading => ({ tone: "danger", text });

const netNewArr = (v: Values) => 12 * (v.newMrr + v.expansionMrr - v.contractionMrr - v.churnedMrr);
const STAM: InputId[] = [
  "stInstitutions", "stCulture", "stInfrastructure", "stDemand", "stNetworks",
  "stLeadership", "stTalent", "stFinance", "stKnowledge", "stServices",
];

export const METRICS = {
  problemRate: {
    name: "Taux de confirmation du problème",
    formula: "Entretiens qui confirment ÷ entretiens menés × 100",
    inputs: ["confirmed", "interviews"],
    unit: "%",
    compute: (v) => ratio(v.confirmed, v.interviews, 100),
    show: (f) => `${f("confirmed")} ÷ ${f("interviews")} × 100`,
    note: "Écrivez avant les entretiens ce qui compte comme « confirmé » : le problème vécu récemment et déjà contourné.",
  },
  waitlistRate: {
    name: "Conversion de la liste d’attente",
    formula: "Inscrits ÷ visiteurs × 100",
    inputs: ["signupsWeek", "visitors"],
    unit: "%",
    compute: (v) => ratio(v.signupsWeek, v.visitors, 100),
    show: (f) => `${f("signupsWeek")} ÷ ${f("visitors")} × 100`,
  },
  waitlistGrowth: {
    name: "Vitesse de la liste d’attente (semaine sur semaine)",
    formula: "(Inscrits cette semaine − semaine précédente) ÷ semaine précédente × 100",
    inputs: ["signupsWeek", "signupsPrevWeek"],
    unit: "%",
    compute: (v) => ratio(v.signupsWeek - v.signupsPrevWeek, v.signupsPrevWeek, 100),
    show: (f) => `(${f("signupsWeek")} − ${f("signupsPrevWeek")}) ÷ ${f("signupsPrevWeek")} × 100`,
  },
  commitmentRate: {
    name: "Taux d’engagement réel",
    formula: "Engagements signés ou payés ÷ entretiens qui confirment × 100",
    inputs: ["commitments", "confirmed"],
    unit: "%",
    compute: (v) => ratio(v.commitments, v.confirmed, 100),
    show: (f) => `${f("commitments")} ÷ ${f("confirmed")} × 100`,
    note: "Un « oui, ça m’intéresse » ne compte pas : seul un engagement qui coûte quelque chose compte.",
  },
  activation: {
    name: "Taux d’activation",
    formula: "Comptes ayant atteint la première valeur ÷ comptes créés × 100",
    inputs: ["activated", "signups"],
    unit: "%",
    compute: (v) => ratio(v.activated, v.signups, 100),
    show: (f) => `${f("activated")} ÷ ${f("signups")} × 100`,
  },
  retention: {
    name: "Rétention de cohorte",
    formula: "Clients de la cohorte encore actifs au mois t ÷ clients de la cohorte au départ × 100",
    inputs: ["cohortActive", "cohortStart"],
    unit: "%",
    compute: (v) => ratio(v.cohortActive, v.cohortStart, 100),
    show: (f) => `${f("cohortActive")} ÷ ${f("cohortStart")} × 100`,
    note: "Le signal n’est pas un chiffre isolé mais une courbe qui cesse de descendre.",
  },
  stickiness: {
    name: "Intensité d’usage (DAU / MAU)",
    formula: "Utilisateurs actifs par jour ÷ utilisateurs actifs sur le mois × 100",
    inputs: ["dau", "mau"],
    unit: "%",
    compute: (v) => ratio(v.dau, v.mau, 100),
    show: (f) => `${f("dau")} ÷ ${f("mau")} × 100`,
    note: "À lire selon l’usage attendu : un outil quotidien et une déclaration annuelle ne se comparent pas.",
  },
  seanEllis: {
    name: "Test de Sean Ellis",
    formula: "Réponses « très déçu » (si le produit disparaissait) ÷ réponses × 100",
    inputs: ["veryDisappointed", "respondents"],
    unit: "%",
    compute: (v) => ratio(v.veryDisappointed, v.respondents, 100),
    show: (f) => `${f("veryDisappointed")} ÷ ${f("respondents")} × 100`,
    reading: (r) => (r >= 40 ? good("Au niveau du repère de 40 % de Sean Ellis ou au-dessus.") : watch("Sous le repère de 40 % : cherchez qui serait très déçu, et pourquoi.")),
  },
  churn: {
    name: "Churn mensuel des clients",
    formula: "Clients perdus dans le mois ÷ clients au début du mois × 100",
    inputs: ["lostCustomers", "customersStart"],
    unit: "%",
    compute: (v) => ratio(v.lostCustomers, v.customersStart, 100),
    show: (f) => `${f("lostCustomers")} ÷ ${f("customersStart")} × 100`,
  },
  cac: {
    name: "Coût d’acquisition client (CAC moyen)",
    formula: "Dépenses ventes et marketing ÷ nouveaux clients",
    inputs: ["salesSpend", "newCustomers"],
    unit: "DT",
    compute: (v) => ratio(v.salesSpend, v.newCustomers),
    show: (f) => `${f("salesSpend")} ÷ ${f("newCustomers")}`,
  },
  paidCac: {
    name: "CAC payant",
    formula: "Dépenses des canaux payants ÷ clients venus de ces canaux",
    inputs: ["paidSpend", "paidCustomers"],
    unit: "DT",
    compute: (v) => ratio(v.paidSpend, v.paidCustomers),
    show: (f) => `${f("paidSpend")} ÷ ${f("paidCustomers")}`,
    note: "Le CAC moyen mélange les clients gratuits (bouche-à-oreille) et peut cacher un canal payant trop cher.",
  },
  ltv: {
    name: "Valeur vie client (LTV)",
    formula: "ARPU mensuel × marge brute ÷ churn mensuel",
    inputs: ["arpu", "grossMargin", "churnRate"],
    unit: "DT",
    compute: (v) => ratio(v.arpu * (v.grossMargin / 100), v.churnRate / 100),
    show: (f) => `${f("arpu")} × ${f("grossMargin")} ÷ ${f("churnRate")}`,
    note: "Toujours en marge, jamais en chiffre d’affaires.",
  },
  ltvCac: {
    name: "Ratio LTV / CAC (combiné)",
    formula: "LTV ÷ CAC",
    inputs: ["arpu", "grossMargin", "churnRate", "salesSpend", "newCustomers"],
    unit: "x",
    compute: (v) => {
      const ltv = ratio(v.arpu * (v.grossMargin / 100), v.churnRate / 100);
      const cac = ratio(v.salesSpend, v.newCustomers);
      return ltv === null || cac === null || cac === 0 ? null : ltv / cac;
    },
    show: (f) => `(${f("arpu")} × ${f("grossMargin")} ÷ ${f("churnRate")}) ÷ (${f("salesSpend")} ÷ ${f("newCustomers")})`,
    reading: (r) =>
      r >= 3 ? good("Au-dessus du repère de 3 fois (David Skok).") : r >= 1 ? watch("Sous le repère de 3 fois : améliorez la marge, la rétention ou le CAC avant d’accélérer.") : bad("Chaque client coûte plus qu’il ne rapporte."),
  },
  payback: {
    name: "Délai de récupération du CAC",
    formula: "CAC ÷ (ARPU mensuel × marge brute)",
    inputs: ["salesSpend", "newCustomers", "arpu", "grossMargin"],
    unit: "mois",
    compute: (v) => {
      const cac = ratio(v.salesSpend, v.newCustomers);
      return cac === null ? null : ratio(cac, v.arpu * (v.grossMargin / 100));
    },
    show: (f) => `(${f("salesSpend")} ÷ ${f("newCustomers")}) ÷ (${f("arpu")} × ${f("grossMargin")})`,
    reading: (r) => (r <= 12 ? good("Sous les 12 mois recommandés par David Skok pour économiser le capital.") : watch("Plus de 12 mois : la croissance consomme beaucoup de trésorerie.")),
  },
  takeRate: {
    name: "Taux de commission (marketplace)",
    formula: "Revenu de la plateforme ÷ volume des transactions × 100",
    inputs: ["platformRevenue", "gmv"],
    unit: "%",
    compute: (v) => ratio(v.platformRevenue, v.gmv, 100),
    show: (f) => `${f("platformRevenue")} ÷ ${f("gmv")} × 100`,
    note: "Le volume des transactions n’est pas votre revenu : présentez les deux séparément.",
  },
  cmgr: {
    name: "Croissance mensuelle composée (CMGR)",
    formula: "(MRR d’arrivée ÷ MRR de départ) puissance (1 ÷ nombre de mois) − 1",
    inputs: ["mrrNow", "mrrStart", "months"],
    unit: "%",
    compute: (v) => (v.mrrStart > 0 && v.months > 0 ? (Math.pow(v.mrrNow / v.mrrStart, 1 / v.months) - 1) * 100 : null),
    show: (f) => `(${f("mrrNow")} ÷ ${f("mrrStart")}) ^ (1 ÷ ${f("months")}) − 1`,
  },
  quickRatio: {
    name: "Quick Ratio de croissance (combiné)",
    formula: "(Nouveau MRR + expansion) ÷ (MRR perdu + contraction)",
    inputs: ["newMrr", "expansionMrr", "churnedMrr", "contractionMrr"],
    unit: "x",
    compute: (v) => ratio(v.newMrr + v.expansionMrr, v.churnedMrr + v.contractionMrr),
    show: (f) => `(${f("newMrr")} + ${f("expansionMrr")}) ÷ (${f("churnedMrr")} + ${f("contractionMrr")})`,
    reading: (r) => (r >= 4 ? good("Au moins 4 : le repère associé à Mamoon Hamid.") : watch("Sous 4 : une part importante des ventes sert à remplacer ce qui fuit.")),
  },
  nrr: {
    name: "Rétention nette du revenu (NRR, combiné)",
    formula: "(MRR de départ + expansion − contraction − perdu) ÷ MRR de départ × 100",
    inputs: ["mrrBase", "expansionMrr", "contractionMrr", "churnedMrr"],
    unit: "%",
    compute: (v) => ratio(v.mrrBase + v.expansionMrr - v.contractionMrr - v.churnedMrr, v.mrrBase, 100),
    show: (f) => `(${f("mrrBase")} + ${f("expansionMrr")} − ${f("contractionMrr")} − ${f("churnedMrr")}) ÷ ${f("mrrBase")} × 100`,
    reading: (r) => (r >= 100 ? good("100 % ou plus : les clients déjà là suffisent à maintenir ou augmenter le revenu.") : watch("Sous 100 % : la base de clients rétrécit sans nouvelles ventes.")),
    note: "Les nouveaux clients n’entrent jamais dans ce calcul.",
  },
  burnMultiple: {
    name: "Burn Multiple (combiné)",
    formula: "Trésorerie nette consommée ÷ nouvel ARR net (12 × variation du MRR)",
    inputs: ["netBurn", "newMrr", "expansionMrr", "contractionMrr", "churnedMrr"],
    unit: "x",
    compute: (v) => (netNewArr(v) > 0 ? Math.max(v.netBurn, 0) / netNewArr(v) : null),
    show: (f) => `${f("netBurn")} ÷ [12 × (${f("newMrr")} + ${f("expansionMrr")} − ${f("contractionMrr")} − ${f("churnedMrr")})]`,
    reading: (r) =>
      r < 1
        ? good("Sous 1 : exceptionnel (grille de David Sacks).")
        : r < 1.5
          ? good("Entre 1 et 1,5 : très bon (grille de David Sacks).")
          : r <= 2
            ? good("Entre 1,5 et 2 : correct (grille de David Sacks).")
            : r <= 3
              ? watch("Entre 2 et 3 : à surveiller (grille de David Sacks).")
              : bad("Au-delà de 3 : la croissance coûte trop cher (grille de David Sacks)."),
    note: "Plus le chiffre est bas, mieux c’est. Sans nouvel ARR net, il n’a pas de sens.",
  },
  magicNumber: {
    name: "Magic Number (efficacité commerciale)",
    formula: "Nouvel ARR net du trimestre ÷ ventes et marketing du trimestre précédent",
    inputs: ["newMrr", "expansionMrr", "contractionMrr", "churnedMrr", "prevSalesSpend"],
    unit: "x",
    compute: (v) => ratio(netNewArr(v), v.prevSalesSpend),
    show: (f) => `[12 × (${f("newMrr")} + ${f("expansionMrr")} − ${f("contractionMrr")} − ${f("churnedMrr")})] ÷ ${f("prevSalesSpend")}`,
    reading: (r) => (r > 1 ? good("Au-dessus de 1 : dépense très efficace (repère Wall Street Prep).") : r >= 0.75 ? good("Entre 0,75 et 1 : efficacité moyenne.") : watch("Sous 0,75 : corrigez la vente avant d’augmenter le budget.")),
  },
  runway: {
    name: "Autonomie de trésorerie (runway)",
    formula: "Trésorerie disponible ÷ consommation nette par mois",
    inputs: ["cash", "monthlyBurn"],
    unit: "mois",
    compute: (v) => ratio(v.cash, v.monthlyBurn),
    show: (f) => `${f("cash")} ÷ ${f("monthlyBurn")}`,
  },
  ruleOf40: {
    name: "Règle des 40 (combiné)",
    formula: "Croissance annuelle (%) + marge opérationnelle (%)",
    inputs: ["annualGrowth", "operatingMargin"],
    unit: "%",
    compute: (v) => v.annualGrowth + v.operatingMargin,
    show: (f) => `${f("annualGrowth")} + (${f("operatingMargin")})`,
    reading: (r) => (r >= 40 ? good("40 ou plus : le repère popularisé par Brad Feld.") : watch("Sous 40 : ni la croissance ni la marge ne compensent l’autre.")),
    note: "Repère pensé pour des entreprises déjà grandes : en début de vie, il flatte facilement.",
  },
  postMoney: {
    name: "Valorisation post-money",
    formula: "Pre-money + montant levé",
    inputs: ["preMoney", "raise"],
    unit: "DT",
    compute: (v) => v.preMoney + v.raise,
    show: (f) => `${f("preMoney")} + ${f("raise")}`,
  },
  investorShare: {
    name: "Part de l’investisseur",
    formula: "Montant levé ÷ post-money × 100",
    inputs: ["raise", "preMoney"],
    unit: "%",
    compute: (v) => ratio(v.raise, v.preMoney + v.raise, 100),
    show: (f) => `${f("raise")} ÷ (${f("preMoney")} + ${f("raise")}) × 100`,
  },
  foundersAfter: {
    name: "Part des fondateurs après le tour (dilution)",
    formula: "Part avant × (1 − part investisseur − pool créé)",
    inputs: ["foundersBefore", "raise", "preMoney", "pool"],
    unit: "%",
    compute: (v) => {
      const post = v.preMoney + v.raise;
      if (post <= 0) return null;
      const kept = 1 - v.raise / post - v.pool / 100;
      return kept >= 0 ? v.foundersBefore * kept : null;
    },
    show: (f) => `${f("foundersBefore")} × (1 − ${f("raise")} ÷ (${f("preMoney")} + ${f("raise")}) − ${f("pool")})`,
    note: "Hypothèse : aucun pool disponible avant le tour, et le nouveau pool est compté dans la pre-money (« option pool shuffle »).",
  },
  effectivePre: {
    name: "Pre-money réelle des actionnaires actuels",
    formula: "Pre-money annoncée − pool créé × post-money",
    inputs: ["preMoney", "raise", "pool"],
    unit: "DT",
    compute: (v) => v.preMoney - (v.pool / 100) * (v.preMoney + v.raise),
    show: (f) => `${f("preMoney")} − ${f("pool")} × (${f("preMoney")} + ${f("raise")})`,
  },
  pricePerShare: {
    name: "Prix par action du tour",
    formula: "Post-money ÷ actions après le tour (pool compris)",
    inputs: ["preMoney", "raise", "shares"],
    unit: "DT",
    compute: (v) => ratio(v.preMoney + v.raise, v.shares),
    show: (f) => `(${f("preMoney")} + ${f("raise")}) ÷ ${f("shares")}`,
  },
  safeShare: {
    name: "Part cédée par un SAFE post-money",
    formula: "Montant du SAFE ÷ plafond post-money × 100",
    inputs: ["safeAmount", "safeCap"],
    unit: "%",
    compute: (v) => ratio(v.safeAmount, v.safeCap, 100),
    show: (f) => `${f("safeAmount")} ÷ ${f("safeCap")} × 100`,
    note: "Instrument conçu aux États-Unis par Y Combinator : faites vérifier son équivalent en droit tunisien.",
  },
  foundersTwoRounds: {
    name: "Part des fondateurs après un second tour",
    formula: "Part après le 1er tour × (1 − levée 2 ÷ post-money 2)",
    inputs: ["foundersBefore", "raise", "preMoney", "pool", "raise2", "preMoney2"],
    unit: "%",
    compute: (v) => {
      const post = v.preMoney + v.raise;
      const post2 = v.preMoney2 + v.raise2;
      if (post <= 0 || post2 <= 0) return null;
      const kept = 1 - v.raise / post - v.pool / 100;
      return kept >= 0 ? v.foundersBefore * kept * (1 - v.raise2 / post2) : null;
    },
    show: (f) => `${f("foundersBefore")} × (1 − ${f("raise")} ÷ (${f("preMoney")} + ${f("raise")}) − ${f("pool")}) × (1 − ${f("raise2")} ÷ (${f("preMoney2")} + ${f("raise2")}))`,
  },
  participation: {
    name: "Communauté · taux de participation",
    formula: "Membres actifs ÷ membres × 100",
    inputs: ["activeMembers", "members"],
    unit: "%",
    compute: (v) => ratio(v.activeMembers, v.members, 100),
    show: (f) => `${f("activeMembers")} ÷ ${f("members")} × 100`,
  },
  mentoring: {
    name: "Communauté · intensité du mentorat",
    formula: "Heures de mentorat ÷ startups accompagnées",
    inputs: ["mentorHours", "mentoredStartups"],
    unit: "h",
    compute: (v) => ratio(v.mentorHours, v.mentoredStartups),
    show: (f) => `${f("mentorHours")} ÷ ${f("mentoredStartups")}`,
  },
  density: {
    name: "Région · densité de startups (pour 100 000 habitants)",
    formula: "Startups actives ÷ population × 100 000",
    inputs: ["startups", "population"],
    unit: "",
    compute: (v) => ratio(v.startups, v.population, 100000),
    show: (f) => `${f("startups")} ÷ ${f("population")} × 100 000`,
    note: "Gardez la même définition de « startup » et la même population d’une année à l’autre.",
  },
  birthRate: {
    name: "Région · taux de création d’entreprises",
    formula: "Créations de l’année ÷ entreprises actives × 100",
    inputs: ["births", "activeFirms"],
    unit: "%",
    compute: (v) => ratio(v.births, v.activeFirms, 100),
    show: (f) => `${f("births")} ÷ ${f("activeFirms")} × 100`,
    note: "Définition Eurostat : les fusions, scissions et réactivations ne sont pas des créations.",
  },
  survival: {
    name: "Région · taux de survie à 3 ans",
    formula: "Entreprises encore actives ÷ entreprises créées 3 ans plus tôt × 100",
    inputs: ["survivors3", "created3"],
    unit: "%",
    compute: (v) => ratio(v.survivors3, v.created3, 100),
    show: (f) => `${f("survivors3")} ÷ ${f("created3")} × 100`,
  },
  highGrowthShare: {
    name: "Pays · part d’entreprises à forte croissance",
    formula: "Entreprises à forte croissance ÷ entreprises d’au moins 10 salariés × 100",
    inputs: ["highGrowth", "firms10"],
    unit: "%",
    compute: (v) => ratio(v.highGrowth, v.firms10, 100),
    show: (f) => `${f("highGrowth")} ÷ ${f("firms10")} × 100`,
    note: "Eurostat : au moins 10 salariés au départ et plus de 10 % de croissance de l’emploi par an en moyenne sur 3 ans.",
  },
  dealVelocity: {
    name: "Pays · vélocité des financements (par an)",
    formula: "Levées et subventions conclues ÷ nombre d’années",
    inputs: ["deals", "years"],
    unit: "",
    compute: (v) => ratio(v.deals, v.years),
    show: (f) => `${f("deals")} ÷ ${f("years")}`,
    note: "À calculer par stade (amorçage, série A) pour voir où le flux se bloque.",
  },
  seedToA: {
    name: "Pays · passage de l’amorçage à la série A",
    formula: "Startups en série A sous 24 mois ÷ cohorte financée en amorçage × 100",
    inputs: ["seriesA", "seedCohort"],
    unit: "%",
    compute: (v) => ratio(v.seriesA, v.seedCohort, 100),
    show: (f) => `${f("seriesA")} ÷ ${f("seedCohort")} × 100`,
  },
  ecosystemValue: {
    name: "Pays · valeur de l’écosystème",
    formula: "Valeur des sorties + valorisations des startups (sur 2 ans et demi)",
    inputs: ["exits", "valuations"],
    unit: "DT",
    compute: (v) => v.exits + v.valuations,
    show: (f) => `${f("exits")} + ${f("valuations")}`,
    note: "Définition de Startup Genome. Ne comptez pas deux fois une startup vendue.",
  },
  stamSum: {
    name: "Indice de Stam, version additive (moyenne = 10)",
    formula: "Somme des 10 éléments, chacun rapporté à la moyenne (= 1)",
    inputs: STAM,
    unit: "",
    compute: (v) => STAM.reduce((sum, id) => sum + v[id], 0),
    show: (f) => STAM.map(f).join(" + "),
    reading: (r) => (r >= 10 ? good("Au niveau de la moyenne ou au-dessus.") : watch("Sous la moyenne : regardez les éléments inférieurs à 1.")),
  },
  stamProduct: {
    name: "Indice de Stam, version multiplicative (moyenne = 1)",
    formula: "Produit des 10 éléments : un maillon faible pèse lourd",
    inputs: STAM,
    unit: "",
    compute: (v) => STAM.reduce((product, id) => product * v[id], 1),
    show: (f) => STAM.map(f).join(" × "),
    reading: (r) => (r >= 1 ? good("Au niveau de la moyenne ou au-dessus.") : watch("Sous la moyenne : un ou deux éléments faibles freinent l’ensemble.")),
  },
} satisfies Record<string, GrowthMetric>;

export type MetricId = keyof typeof METRICS;

export const EXAMPLE = Object.fromEntries(
  Object.entries(INPUTS).map(([id, field]) => [id, field.example]),
) as Values;

/** Key of a calculator figure inside the learner's course workbook. */
export const calcKey = (id: InputId) => `calc.${id}`;

export function readNumber(raw: string | undefined, negative = false): number | null {
  const text = (raw ?? "").replace(/\s/g, "").replace("−", "-").replace(",", ".");
  if (!text) return null;
  const n = Number(text);
  return Number.isFinite(n) && (negative || n >= 0) ? n : null;
}

export const inputsOf = (ids: readonly MetricId[]): InputId[] => [
  ...new Set(ids.flatMap((id) => METRICS[id].inputs as InputId[])),
];

/** Result of a metric from the learner's answers; `missing` while a figure is absent or invalid. */
export function computeFromAnswers(id: MetricId, answers: Record<string, string>) {
  const metric: GrowthMetric = METRICS[id];
  const values = {} as Values;
  for (const key of metric.inputs) {
    const n = readNumber(answers[calcKey(key)], (INPUTS[key] as GrowthInput).negative);
    if (n === null) return { missing: true, value: null };
    values[key] = n;
  }
  return { missing: false, value: metric.compute(values) };
}

export const formatNumber = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });

export function formatValue(n: number, unit: MetricUnit) {
  const suffix = unit === "x" ? " fois" : unit ? ` ${unit}` : "";
  return `${formatNumber(n)}${suffix}`;
}

/** Figure of the example with its unit, as written inside a formula. */
export function exampleFigure(id: InputId) {
  const { example, suffix } = INPUTS[id] as GrowthInput;
  return suffix ? `${formatNumber(example)} ${suffix}` : formatNumber(example);
}
