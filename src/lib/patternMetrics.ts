// Rules of the Scaling Lean calculator: metrics, business model patterns, founder
// phases, sectors and ecosystems. Pure functions only, tested in src/test/patternMetrics.test.ts.

export type Phase = "probleme" | "produit" | "echelle";

export const PHASES: { id: Phase; label: string; question: string }[] = [
  { id: "probleme", label: "Problème / Solution", question: "Le problème mérite-t-il d’être résolu ?" },
  { id: "produit", label: "Produit / Marché", question: "Les clients obtiennent-ils de la valeur et reviennent-ils ?" },
  { id: "echelle", label: "Passage à l’échelle", question: "La croissance est-elle rentable et reproductible ?" },
];

/** Product stage of the active project → calculator phase. */
export function phaseForProductStage(stage?: string | null): Phase | null {
  if (stage === "idee" || stage === "prototype") return "probleme";
  if (stage === "mvp") return "produit";
  if (stage === "traction") return "echelle";
  return null;
}

export type Unit = "DT" | "%" | "x" | "mois" | "nombre";

export interface MetricInput {
  id: string;
  label: string;
  placeholder: string;
  suffix?: string;
}

export interface Metric {
  id: string;
  name: string;
  formula: string;
  unit: Unit;
  /** Whether a result above or below the learner's target is the good side. */
  better: "higher" | "lower";
  inputs: MetricInput[];
  /** Null when the figures cannot give a result (division by zero). */
  compute: (v: Record<string, number>) => number | null;
  note: string;
}

const ratio = (top: number, bottom: number, factor = 1) => (bottom > 0 ? (top / bottom) * factor : null);
const i = (id: string, label: string, placeholder: string, suffix?: string): MetricInput => ({ id, label, placeholder, suffix });

const arpu = i("arpu", "Revenu mensuel moyen par client (ARPU)", "100", "DT");
const margin = i("margin", "Marge brute", "70", "%");
const lifetime = i("lifetime", "Durée de vie d’un client (mois)", "24");
const cac = i("cac", "Coût d’acquisition d’un client (CAC)", "500", "DT");

export const METRICS: Metric[] = [
  {
    id: "customers-needed", name: "Clients nécessaires", formula: "Objectif de revenu annuel ÷ (ARPU × 12)", unit: "nombre", better: "lower",
    inputs: [i("yearGoal", "Revenu annuel visé", "300000", "DT"), arpu],
    compute: (v) => (v.arpu > 0 ? Math.ceil(v.yearGoal / (v.arpu * 12)) : null),
    note: "L’estimation de départ d’Ash Maurya : ce nombre de clients actifs est-il atteignable ?",
  },
  {
    id: "cac", name: "Coût d’acquisition (CAC)", formula: "Dépenses d’acquisition ÷ nouveaux clients", unit: "DT", better: "lower",
    inputs: [i("acqSpend", "Dépenses marketing et vente du mois", "3000", "DT"), i("newCustomers", "Nouveaux clients du mois", "30")],
    compute: (v) => ratio(v.acqSpend, v.newCustomers),
    note: "Comptez aussi le temps de vente et les outils, sinon le CAC est sous-estimé.",
  },
  {
    id: "ltv-cac", name: "LTV / CAC", formula: "(ARPU × marge × durée de vie) ÷ CAC", unit: "x", better: "higher",
    inputs: [arpu, lifetime, margin, cac],
    compute: (v) => ratio(v.arpu * v.lifetime * (v.margin / 100), v.cac),
    note: "Sous 1, chaque client coûte plus qu’il ne rapporte.",
  },
  {
    id: "cac-payback", name: "Délai de récupération du CAC", formula: "CAC ÷ (ARPU × marge)", unit: "mois", better: "lower",
    inputs: [cac, arpu, margin],
    compute: (v) => ratio(v.cac, v.arpu * (v.margin / 100)),
    note: "Plus il est long, plus la croissance consomme de trésorerie.",
  },
  {
    id: "unit-economics", name: "Gain net par client", formula: "LTV − CAC", unit: "DT", better: "higher",
    inputs: [arpu, lifetime, margin, cac],
    compute: (v) => v.arpu * v.lifetime * (v.margin / 100) - v.cac,
    note: "Un résultat négatif signifie que la croissance détruit de la valeur.",
  },
  {
    id: "runway", name: "Autonomie de trésorerie", formula: "Trésorerie ÷ (dépenses − revenus)", unit: "mois", better: "higher",
    inputs: [i("cash", "Trésorerie disponible", "100000", "DT"), i("revenue", "Revenus mensuels", "20000", "DT"), i("expenses", "Dépenses mensuelles", "35000", "DT")],
    compute: (v) => ratio(v.cash, v.expenses - v.revenue),
    note: "Si les revenus couvrent les dépenses, l’autonomie n’a pas de limite.",
  },
  {
    id: "churn", name: "Taux d’attrition (churn)", formula: "Clients perdus ÷ clients en début de mois", unit: "%", better: "lower",
    inputs: [i("customersStart", "Clients en début de mois", "200"), i("customersLost", "Clients perdus dans le mois", "8")],
    compute: (v) => ratio(v.customersLost, v.customersStart, 100),
    note: "Comparez les clients arrivés le même mois pour voir si le produit progresse.",
  },
  {
    id: "mrr", name: "Revenu mensuel récurrent (MRR)", formula: "Abonnés × ARPU", unit: "DT", better: "higher",
    inputs: [i("subscribers", "Abonnés payants", "150"), arpu],
    compute: (v) => v.subscribers * v.arpu,
    note: "N’ajoutez pas les ventes ponctuelles : elles ne sont pas récurrentes.",
  },
  {
    id: "nrr", name: "Rétention nette du revenu (NRR)", formula: "(MRR début − perdu + expansion) ÷ MRR début", unit: "%", better: "higher",
    inputs: [i("mrrStart", "MRR en début de période", "50000", "DT"), i("churn", "MRR perdu", "3000", "DT"), i("expansion", "MRR gagné chez les clients existants", "8000", "DT")],
    compute: (v) => ratio(v.mrrStart - v.churn + v.expansion, v.mrrStart, 100),
    note: "Sous 100 %, la base existante rétrécit.",
  },
  {
    id: "activation", name: "Taux d’activation", formula: "Inscrits ayant obtenu la valeur ÷ inscrits", unit: "%", better: "higher",
    inputs: [i("signups", "Nouveaux inscrits", "500"), i("activated", "Inscrits ayant réalisé l’action clé", "150")],
    compute: (v) => ratio(v.activated, v.signups, 100),
    note: "Définissez d’abord l’action qui prouve que l’utilisateur a obtenu de la valeur.",
  },
  {
    id: "conversion", name: "Conversion gratuit → payant", formula: "Nouveaux payants ÷ utilisateurs gratuits", unit: "%", better: "higher",
    inputs: [i("freeUsers", "Utilisateurs gratuits d’une même cohorte", "1000"), i("paidUsers", "Parmi eux, devenus payants", "30")],
    compute: (v) => ratio(v.paidUsers, v.freeUsers, 100),
    note: "Suivez une cohorte dans le temps, pas le total cumulé.",
  },
  {
    id: "viral", name: "Coefficient viral (k)", formula: "Invitations par utilisateur × taux d’acceptation", unit: "x", better: "higher",
    inputs: [i("invites", "Invitations envoyées par utilisateur", "4"), i("inviteRate", "Invitations qui deviennent des utilisateurs", "15", "%")],
    compute: (v) => v.invites * (v.inviteRate / 100),
    note: "Au-dessus de 1, chaque génération d’utilisateurs en amène une plus grande.",
  },
  {
    id: "liquidity", name: "Liquidité de la place de marché", formula: "Offres ayant trouvé preneur ÷ offres publiées", unit: "%", better: "higher",
    inputs: [i("listings", "Offres publiées", "200"), i("matched", "Offres ayant abouti", "60")],
    compute: (v) => ratio(v.matched, v.listings, 100),
    note: "Mesurez-la par ville ou par catégorie : une moyenne cache les zones vides.",
  },
  {
    id: "gmv", name: "Volume d’affaires (GMV)", formula: "Transactions × panier moyen", unit: "DT", better: "higher",
    inputs: [i("transactions", "Transactions du mois", "400"), i("aov", "Montant moyen d’une transaction", "80", "DT")],
    compute: (v) => v.transactions * v.aov,
    note: "Ce n’est pas votre revenu : seul votre pourcentage vous revient.",
  },
  {
    id: "take-rate", name: "Taux de commission réel (take rate)", formula: "Votre revenu ÷ GMV", unit: "%", better: "higher",
    inputs: [i("platformRevenue", "Votre revenu du mois", "3200", "DT"), i("gmvTotal", "Volume d’affaires du mois", "32000", "DT")],
    compute: (v) => ratio(v.platformRevenue, v.gmvTotal, 100),
    note: "Une commission trop élevée pousse les deux côtés à se passer de vous.",
  },
  {
    id: "transaction-margin", name: "Marge par transaction", formula: "Panier × commission − coûts par transaction", unit: "DT", better: "higher",
    inputs: [i("aov", "Montant moyen d’une transaction", "80", "DT"), i("commission", "Commission", "10", "%"), i("transactionCost", "Coûts par transaction (paiement, support, livraison)", "3", "DT")],
    compute: (v) => v.aov * (v.commission / 100) - v.transactionCost,
    note: "Si elle est négative, le volume aggrave la perte.",
  },
  {
    id: "repeat", name: "Taux de réachat", formula: "Clients ayant acheté 2 fois ou plus ÷ clients", unit: "%", better: "higher",
    inputs: [i("buyers", "Clients de la période", "300"), i("repeatBuyers", "Clients ayant acheté au moins 2 fois", "75")],
    compute: (v) => ratio(v.repeatBuyers, v.buyers, 100),
    note: "Choisissez une période adaptée à la fréquence normale d’achat.",
  },
  {
    id: "visit-conversion", name: "Conversion visite → commande", formula: "Commandes ÷ visites", unit: "%", better: "higher",
    inputs: [i("visits", "Visites du mois", "5000"), i("orders", "Commandes du mois", "100")],
    compute: (v) => ratio(v.orders, v.visits, 100),
    note: "Séparez les canaux : ils n’amènent pas les mêmes acheteurs.",
  },
  {
    id: "order-margin", name: "Marge de contribution par commande", formula: "Panier − produit − livraison − acquisition", unit: "DT", better: "higher",
    inputs: [i("aov", "Panier moyen", "80", "DT"), i("productCost", "Coût du produit", "35", "DT"), i("delivery", "Livraison, emballage et paiement", "10", "DT"), i("acqPerOrder", "Acquisition par commande", "12", "DT")],
    compute: (v) => v.aov - v.productCost - v.delivery - v.acqPerOrder,
    note: "Intégrez les retours et les commandes refusées à la livraison.",
  },
  {
    id: "usage-margin", name: "Marge par client à l’usage", formula: "Unités consommées × (prix − coût)", unit: "DT", better: "higher",
    inputs: [i("units", "Unités consommées par client et par mois", "500"), i("unitPrice", "Prix d’une unité", "0.2", "DT"), i("unitCost", "Coût d’une unité", "0.05", "DT")],
    compute: (v) => v.units * (v.unitPrice - v.unitCost),
    note: "Vérifiez la marge des plus gros et des plus petits consommateurs.",
  },
  {
    id: "attach", name: "Taux d’attachement", formula: "Acheteurs de recharges ÷ équipements installés", unit: "%", better: "higher",
    inputs: [i("devices", "Équipements installés", "400"), i("refillBuyers", "Clients achetant les recharges", "260")],
    compute: (v) => ratio(v.refillBuyers, v.devices, 100),
    note: "Les recharges concurrentes compatibles font baisser ce taux.",
  },
  {
    id: "razor-value", name: "Valeur d’un équipement vendu", formula: "Marge appareil + marge recharge × mois", unit: "DT", better: "higher",
    inputs: [i("deviceMargin", "Marge sur l’appareil (peut être négative)", "-20", "DT"), i("refillMargin", "Marge mensuelle sur les recharges", "12", "DT"), i("refillMonths", "Mois d’utilisation", "18")],
    compute: (v) => v.deviceMargin + v.refillMargin * v.refillMonths,
    note: "L’appareil vendu à perte n’est justifié que si les recharges le remboursent.",
  },
  {
    id: "stickiness", name: "Fidélité d’usage (DAU / MAU)", formula: "Actifs par jour ÷ actifs par mois", unit: "%", better: "higher",
    inputs: [i("dau", "Utilisateurs actifs par jour (moyenne)", "800"), i("mau", "Utilisateurs actifs sur le mois", "5000")],
    compute: (v) => ratio(v.dau, v.mau, 100),
    note: "Pertinent si votre service est censé servir souvent.",
  },
  {
    id: "ad-arpu", name: "Revenu publicitaire par utilisateur", formula: "(Affichages ÷ 1000 × CPM) ÷ utilisateurs", unit: "DT", better: "higher",
    inputs: [i("impressions", "Publicités affichées dans le mois", "200000"), i("cpm", "Revenu pour 1000 affichages (CPM)", "4", "DT"), i("activeUsers", "Utilisateurs actifs", "5000")],
    compute: (v) => ratio((v.impressions / 1000) * v.cpm, v.activeUsers),
    note: "La publicité exige en général une large audience : comparez à vos coûts par utilisateur.",
  },
  {
    id: "active-partners", name: "Partenaires actifs", formula: "Partenaires ayant produit une transaction ÷ inscrits", unit: "%", better: "higher",
    inputs: [i("partners", "Partenaires inscrits", "40"), i("activePartners", "Partenaires actifs ce mois-ci", "14")],
    compute: (v) => ratio(v.activePartners, v.partners, 100),
    note: "Un annuaire de partenaires inactifs ne crée pas d’effet d’écosystème.",
  },
  {
    id: "partner-share", name: "Revenu apporté par l’écosystème", formula: "Revenu via partenaires ÷ revenu total", unit: "%", better: "higher",
    inputs: [i("partnerRevenue", "Revenu venu des partenaires", "9000", "DT"), i("totalRevenue", "Revenu total", "30000", "DT")],
    compute: (v) => ratio(v.partnerRevenue, v.totalRevenue, 100),
    note: "Surveillez aussi le poids du plus gros partenaire : c’est un risque de dépendance.",
  },
  {
    id: "royalties", name: "Redevances du réseau", formula: "Franchisés × chiffre d’affaires moyen × redevance", unit: "DT", better: "higher",
    inputs: [i("outlets", "Points de vente franchisés", "8"), i("outletRevenue", "Chiffre d’affaires mensuel moyen par point", "25000", "DT"), i("royaltyRate", "Redevance", "6", "%")],
    compute: (v) => v.outlets * v.outletRevenue * (v.royaltyRate / 100),
    note: "La redevance doit laisser au franchisé de quoi vivre.",
  },
  {
    id: "franchise-payback", name: "Retour sur investissement du franchisé", formula: "Investissement ÷ profit mensuel du point", unit: "mois", better: "lower",
    inputs: [i("outletInvestment", "Investissement d’ouverture", "60000", "DT"), i("outletProfit", "Profit mensuel après redevance", "3000", "DT")],
    compute: (v) => ratio(v.outletInvestment, v.outletProfit),
    note: "Testez-le sur un point pilote avant de vendre la franchise.",
  },
  {
    id: "renewal", name: "Taux de renouvellement", formula: "Contrats renouvelés ÷ contrats échus", unit: "%", better: "higher",
    inputs: [i("expired", "Contrats arrivés à échéance", "20"), i("renewed", "Contrats renouvelés", "16")],
    compute: (v) => ratio(v.renewed, v.expired, 100),
    note: "Préparez le renouvellement plusieurs mois avant l’échéance.",
  },
  {
    id: "concentration", name: "Poids du plus gros client", formula: "Revenu du 1er client ÷ revenu total", unit: "%", better: "lower",
    inputs: [i("topRevenue", "Revenu du plus gros client", "12000", "DT"), i("totalRevenue", "Revenu total", "30000", "DT")],
    compute: (v) => ratio(v.topRevenue, v.totalRevenue, 100),
    note: "Un client dominant peut imposer ses prix ou emporter l’activité.",
  },
  {
    id: "utilization", name: "Taux d’utilisation du parc", formula: "Jours loués ÷ jours disponibles", unit: "%", better: "higher",
    inputs: [i("rentedDays", "Jours-équipement loués", "420"), i("availableDays", "Jours-équipement disponibles", "600")],
    compute: (v) => ratio(v.rentedDays, v.availableDays, 100),
    note: "Prévoyez les jours d’entretien et de transport.",
  },
  {
    id: "asset-payback", name: "Amortissement d’un équipement", formula: "Coût de l’équipement ÷ marge mensuelle", unit: "mois", better: "lower",
    inputs: [i("assetCost", "Coût d’un équipement", "2400", "DT"), i("assetMargin", "Marge mensuelle après entretien", "150", "DT")],
    compute: (v) => ratio(v.assetCost, v.assetMargin),
    note: "Il doit être bien inférieur à la durée de vie de l’équipement.",
  },
  {
    id: "recovery", name: "Taux de récupération de matière", formula: "Quantité récupérée ÷ quantité mise sur le marché", unit: "%", better: "higher",
    inputs: [i("soldQty", "Quantité vendue (kg ou unités)", "1000"), i("recoveredQty", "Quantité récupérée et réutilisée", "350")],
    compute: (v) => ratio(v.recoveredQty, v.soldQty, 100),
    note: "Ne comptez que ce qui est réellement réutilisé ou recyclé.",
  },
  {
    id: "co2", name: "CO₂ évité", formula: "Unités × facteur d’émission évité", unit: "nombre", better: "higher",
    inputs: [i("impactUnits", "Unités concernées dans la période", "1000"), i("co2Factor", "CO₂ évité par unité (kg), source à citer", "2.5", "kg")],
    compute: (v) => v.impactUnits * v.co2Factor,
    note: "Résultat en kg. Citez la source du facteur, sinon le chiffre n’est pas défendable.",
  },
  {
    id: "sroi", name: "Retour social (SROI)", formula: "Valeur sociale créée ÷ investissement", unit: "x", better: "higher",
    inputs: [i("socialValue", "Valeur sociale estimée", "500000", "DT"), i("investment", "Investissement total", "100000", "DT")],
    compute: (v) => ratio(v.socialValue, v.investment),
    note: "Écrivez les hypothèses qui permettent d’estimer la valeur sociale.",
  },
  {
    id: "cross-subsidy", name: "Couverture solidaire", formula: "Marge des payants ÷ coût des bénéficiaires aidés", unit: "%", better: "higher",
    inputs: [i("paidMargin", "Marge dégagée par les clients payants", "9000", "DT"), i("aidCost", "Coût de service des bénéficiaires aidés", "7000", "DT")],
    compute: (v) => ratio(v.paidMargin, v.aidCost, 100),
    note: "Sous 100 %, les clients payants ne financent pas toute la mission.",
  },
  // Ecosystem metrics: community, region, country.
  {
    id: "community-engagement", name: "Engagement de la communauté", formula: "Membres actifs dans le mois ÷ membres", unit: "%", better: "higher",
    inputs: [i("members", "Membres de la communauté", "300"), i("activeMembers", "Membres actifs ce mois-ci", "90")],
    compute: (v) => ratio(v.activeMembers, v.members, 100),
    note: "Définissez ce qu’est un membre actif : venir, répondre, contribuer ou acheter.",
  },
  {
    id: "community-conversion", name: "Membres devenus clients", formula: "Membres clients ÷ membres", unit: "%", better: "higher",
    inputs: [i("members", "Membres de la communauté", "300"), i("memberClients", "Membres qui ont payé", "45")],
    compute: (v) => ratio(v.memberClients, v.members, 100),
    note: "Une communauté qui applaudit sans payer n’a pas encore validé votre offre.",
  },
  {
    id: "referral", name: "Clients venus par recommandation", formula: "Nouveaux clients recommandés ÷ nouveaux clients", unit: "%", better: "higher",
    inputs: [i("newCustomers", "Nouveaux clients du mois", "30"), i("referred", "Parmi eux, venus par un membre ou un client", "12")],
    compute: (v) => ratio(v.referred, v.newCustomers, 100),
    note: "Demandez à chaque nouveau client qui lui a parlé de vous.",
  },
  {
    id: "community-contribution", name: "Contribution des membres", formula: "Membres contributeurs ÷ membres actifs", unit: "%", better: "higher",
    inputs: [i("activeMembers", "Membres actifs ce mois-ci", "90"), i("contributors", "Membres qui ont proposé, testé ou aidé", "18")],
    compute: (v) => ratio(v.contributors, v.activeMembers, 100),
    note: "La co-conception montre que la communauté s’approprie le projet.",
  },
  {
    id: "community-value", name: "Valeur rendue à la communauté", formula: "Sommes reversées localement ÷ revenu", unit: "%", better: "higher",
    inputs: [i("returned", "Reversé aux membres ou à la communauté (parts, achats, actions)", "4500", "DT"), i("totalRevenue", "Revenu total", "30000", "DT")],
    compute: (v) => ratio(v.returned, v.totalRevenue, 100),
    note: "Rendez ce chiffre visible : il entretient la confiance.",
  },
  {
    id: "market-size", name: "Marché accessible dans la zone", formula: "Clients potentiels × dépense annuelle par client", unit: "DT", better: "higher",
    inputs: [i("potential", "Clients potentiels dans la zone visée", "4000"), i("yearSpend", "Dépense annuelle par client", "600", "DT")],
    compute: (v) => v.potential * v.yearSpend,
    note: "Citez d’où vient le nombre de clients potentiels (recensement, registre, enquête).",
  },
  {
    id: "zone-reach", name: "Pénétration de la zone", formula: "Clients actifs ÷ clients potentiels", unit: "%", better: "higher",
    inputs: [i("zoneClients", "Clients actifs dans la zone", "120"), i("potential", "Clients potentiels dans la zone visée", "4000")],
    compute: (v) => ratio(v.zoneClients, v.potential, 100),
    note: "Saturez une zone avant d’en ouvrir une autre : le bouche-à-oreille y coûte moins cher.",
  },
  {
    id: "zone-coverage", name: "Délégations couvertes", formula: "Délégations servies ÷ délégations visées", unit: "%", better: "higher",
    inputs: [i("targetZones", "Délégations visées", "12"), i("servedZones", "Délégations avec au moins un client", "5")],
    compute: (v) => ratio(v.servedZones, v.targetZones, 100),
    note: "Une couverture large et faible coûte souvent plus cher qu’une présence dense.",
  },
  {
    id: "local-sourcing", name: "Achats locaux", formula: "Achats dans la région ÷ achats totaux", unit: "%", better: "higher",
    inputs: [i("totalPurchases", "Achats du mois", "12000", "DT"), i("localPurchases", "Dont auprès de fournisseurs de la région", "7800", "DT")],
    compute: (v) => ratio(v.localPurchases, v.totalPurchases, 100),
    note: "Précisez la limite de la région retenue, et gardez-la d’une période à l’autre.",
  },
  {
    id: "local-jobs", name: "Emplois locaux pour 100 000 DT", formula: "Emplois créés ÷ investissement × 100 000", unit: "nombre", better: "higher",
    inputs: [i("jobs", "Emplois créés dans la région (équivalent temps plein)", "6"), i("investment", "Investissement total", "150000", "DT")],
    compute: (v) => ratio(v.jobs, v.investment, 100000),
    note: "Comptez les emplois réellement pourvus, pas les emplois espérés.",
  },
  {
    id: "serve-cost", name: "Coût de desserte par client", formula: "Déplacements et livraisons ÷ clients servis", unit: "DT", better: "lower",
    inputs: [i("logistics", "Déplacements et livraisons du mois", "1800", "DT"), i("served", "Clients servis dans le mois", "120")],
    compute: (v) => ratio(v.logistics, v.served),
    note: "Calculez-le zone par zone : l’intérieur et le littoral n’ont pas le même coût.",
  },
  {
    id: "market-share", name: "Part du marché accessible", formula: "Revenu annuel ÷ marché accessible", unit: "%", better: "higher",
    inputs: [i("yearRevenue", "Votre revenu annuel", "120000", "DT"), i("market", "Marché accessible annuel", "2400000", "DT")],
    compute: (v) => ratio(v.yearRevenue, v.market, 100),
    note: "Calculez d’abord le marché accessible, avec sa source.",
  },
  {
    id: "governorates", name: "Couverture nationale", formula: "Gouvernorats avec des clients ÷ gouvernorats visés", unit: "%", better: "higher",
    inputs: [i("targetGovernorates", "Gouvernorats visés (24 au plus)", "24"), i("servedGovernorates", "Gouvernorats avec au moins un client", "7")],
    compute: (v) => ratio(v.servedGovernorates, v.targetGovernorates, 100),
    note: "Regardez aussi la part des régions intérieures, pas seulement le nombre.",
  },
  {
    id: "zone-concentration", name: "Poids du premier gouvernorat", formula: "Revenu du 1er gouvernorat ÷ revenu total", unit: "%", better: "lower",
    inputs: [i("topZoneRevenue", "Revenu du premier gouvernorat", "18000", "DT"), i("totalRevenue", "Revenu total", "30000", "DT")],
    compute: (v) => ratio(v.topZoneRevenue, v.totalRevenue, 100),
    note: "Une activité très concentrée dépend des aléas d’une seule zone.",
  },
  {
    id: "export-share", name: "Part à l’export", formula: "Revenu à l’export ÷ revenu total", unit: "%", better: "higher",
    inputs: [i("exportRevenue", "Revenu venu de l’étranger", "6000", "DT"), i("totalRevenue", "Revenu total", "30000", "DT")],
    compute: (v) => ratio(v.exportRevenue, v.totalRevenue, 100),
    note: "Suivez chaque pays à part : règles, paiement et délais diffèrent.",
  },
];

export interface Pattern {
  id: string;
  name: string;
  description: string;
  examples: string;
  /** The single metric to watch first in each phase. */
  focus: Record<Phase, string>;
  metrics: string[];
}

const p = (id: string, name: string, description: string, examples: string, focus: [string, string, string], extra: string[]): Pattern => ({
  id,
  name,
  description,
  examples,
  focus: { probleme: focus[0], produit: focus[1], echelle: focus[2] },
  metrics: [...new Set([...focus, ...extra, "runway"])],
});

// Ids saas, marketplace, circular, product-service, freemium and impact are older calculator types.
export const PATTERNS: Pattern[] = [
  p("saas", "Abonnement / SaaS", "Un paiement régulier contre un service continu.", "Logiciels en ligne, box mensuelle", ["customers-needed", "churn", "nrr"], ["mrr", "ltv-cac", "cac-payback", "unit-economics"]),
  p("freemium", "Freemium", "Une base gratuite, des options payantes.", "Outils collaboratifs, applications mobiles", ["activation", "conversion", "ltv-cac"], ["viral", "stickiness", "cac-payback"]),
  p("marketplace", "Place de marché", "Vous reliez acheteurs et vendeurs et prenez une commission.", "Livraison, services à domicile", ["liquidity", "transaction-margin", "gmv"], ["take-rate", "repeat", "cac", "ltv-cac"]),
  p("ecosystem", "Plateforme d’écosystème", "Des partenaires créent de la valeur autour de votre socle.", "Magasins d’applications, API ouvertes", ["active-partners", "partner-share", "nrr"], ["viral", "gmv", "take-rate"]),
  p("ecommerce", "E-commerce / vente directe", "Vous vendez en ligne sans intermédiaire.", "Marques artisanales en ligne", ["visit-conversion", "order-margin", "repeat"], ["cac", "ltv-cac"]),
  p("usage", "Paiement à l’usage", "Le client paie ce qu’il consomme.", "Cloud, SMS, paiements", ["customers-needed", "usage-margin", "nrr"], ["churn", "cac-payback"]),
  p("razor", "Rasoir et lames", "Un équipement accessible, des recharges récurrentes.", "Capsules, cartouches, analyses médicales", ["razor-value", "attach", "cac-payback"], ["cac"]),
  p("advertising", "Audience financée par la publicité", "Les utilisateurs ne paient pas ; des annonceurs financent.", "Médias, réseaux, applications gratuites", ["activation", "stickiness", "ad-arpu"], ["viral"]),
  p("licensing", "Licence / marque blanche", "D’autres entreprises utilisent ou revendent votre solution.", "Logiciel intégré, fabrication pour des marques", ["customers-needed", "renewal", "concentration"], ["cac", "cac-payback"]),
  p("franchise", "Franchise", "Des indépendants reproduisent votre concept.", "Restauration, services de proximité", ["franchise-payback", "royalties", "royalties"], ["cac"]),
  p("product-service", "Produit en tant que service / location", "Le client paie l’usage, vous gardez l’équipement.", "Location de matériel, mobilité partagée", ["asset-payback", "utilization", "churn"], ["mrr", "ltv-cac"]),
  p("circular", "Économie circulaire", "Réemploi, réparation ou valorisation des déchets.", "Consigne, reconditionné, compost", ["transaction-margin", "recovery", "co2"], ["order-margin", "sroi"]),
  p("impact", "Impact social et solidaire", "Un modèle viable au service d’une mission.", "Inclusion, tarifs solidaires", ["sroi", "cross-subsidy", "cross-subsidy"], ["unit-economics"]),
];

export interface Sector {
  id: string;
  name: string;
  /** Matches the sector saved on a project. */
  match: RegExp;
  patterns: string[];
  watch: string;
}

/** Teaching suggestions, not market statistics. */
export const SECTORS: Sector[] = [
  { id: "saas-b2b", name: "Logiciel et services B2B", match: /saas|deeptech|^ai$|^tech$|^iot$/i, patterns: ["saas", "usage", "freemium", "ecosystem", "licensing"], watch: "Les cycles de vente B2B sont longs : suivez aussi le temps entre premier contact et paiement." },
  { id: "fintech", name: "Fintech", match: /fintech/i, patterns: ["usage", "saas", "marketplace", "ecosystem", "licensing"], watch: "Vérifiez les agréments nécessaires avant tout test avec de l’argent réel." },
  { id: "commerce", name: "Commerce et marketplaces", match: /commerce|marketplace/i, patterns: ["marketplace", "ecommerce", "franchise", "advertising"], watch: "Mesurez les retours, les commandes refusées et le coût de la livraison." },
  { id: "agri", name: "AgriTech et agroalimentaire", match: /agri|food/i, patterns: ["marketplace", "product-service", "razor", "circular", "ecommerce"], watch: "Raisonnez par saison : un mois isolé ne représente pas l’activité." },
  { id: "education", name: "EdTech", match: /edtech|éducation|education/i, patterns: ["freemium", "saas", "licensing", "marketplace"], watch: "Distinguez l’apprenant qui utilise de celui qui paie (parent, école, entreprise)." },
  { id: "health", name: "HealthTech", match: /health|santé/i, patterns: ["saas", "razor", "licensing", "usage", "impact"], watch: "Les données de santé et les dispositifs médicaux sont réglementés : vérifiez avant de tester." },
  { id: "green", name: "GreenTech et circularité", match: /green|clean|énergie/i, patterns: ["circular", "product-service", "usage", "impact"], watch: "Chaque affirmation d’impact doit avoir une mesure et une source." },
  { id: "tourism", name: "Tourisme et culture", match: /tour|culture/i, patterns: ["marketplace", "ecommerce", "saas", "franchise"], watch: "Comparez haute et basse saison avant de conclure." },
  { id: "social", name: "Économie sociale et solidaire", match: /social|impact/i, patterns: ["impact", "circular", "marketplace", "freemium"], watch: "Suivez ensemble la viabilité économique et le résultat social." },
];

export const sectorKeyFor = (sector?: string | null) =>
  sector ? SECTORS.find((e) => e.match.test(sector.trim()))?.id ?? null : null;

/** Patterns frequent in the sector first, in its order; the others keep the general order. */
export function patternsForSector(sectorId: string | null) {
  const frequent = SECTORS.find((e) => e.id === sectorId)?.patterns ?? [];
  const rank = (id: string) => (frequent.includes(id) ? frequent.indexOf(id) : frequent.length);
  return [...PATTERNS].sort((a, b) => rank(a.id) - rank(b.id));
}

export type EcosystemId = "communaute" | "region" | "pays";

export interface Ecosystem {
  id: EcosystemId;
  name: string;
  question: string;
  /** The single ecosystem metric to watch first in each phase. */
  focus: Record<Phase, string>;
  metrics: string[];
  watch: string;
}

/** The founder's ecosystem: the community, region or country the project grows in. */
export const ECOSYSTEMS: Ecosystem[] = [
  {
    id: "communaute", name: "Communauté", question: "Un groupe qui partage un besoin ou un lieu",
    focus: { probleme: "community-engagement", produit: "community-conversion", echelle: "referral" },
    metrics: ["community-engagement", "community-conversion", "referral", "community-contribution", "community-value"],
    watch: "Coopérative, quartier, étudiants, diaspora ou métier : nommez la communauté et les personnes relais.",
  },
  {
    id: "region", name: "Région", question: "Un gouvernorat ou une région",
    focus: { probleme: "market-size", produit: "zone-reach", echelle: "zone-coverage" },
    metrics: ["market-size", "zone-reach", "zone-coverage", "local-sourcing", "local-jobs", "serve-cost"],
    watch: "Repérez les acteurs de la région (pépinière, université, collectivité) et les contraintes de transport.",
  },
  {
    id: "pays", name: "Pays", question: "Le marché national et l’export",
    focus: { probleme: "market-size", produit: "market-share", echelle: "governorates" },
    metrics: ["market-size", "market-share", "governorates", "zone-concentration", "export-share"],
    watch: "Vérifiez la réglementation nationale, et les règles de chaque pays avant d’exporter.",
  },
];

/** Reads the typed figures; returns the labels still missing or invalid. */
export function readInputs(metric: Metric, raw: Record<string, string>) {
  const values: Record<string, number> = {};
  const missing: string[] = [];
  for (const input of metric.inputs) {
    const text = (raw[input.id] ?? "").replace(/\s/g, "").replace(",", ".");
    const n = Number(text);
    // Only a margin on a subsidised device may be negative.
    if (!text || !Number.isFinite(n) || (n < 0 && input.id !== "deviceMargin")) missing.push(input.label);
    else values[input.id] = n;
  }
  return { values, missing };
}

export function formatMetric(value: number, unit: Unit) {
  const n = value.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  if (unit === "%") return `${n} %`;
  if (unit === "x") return `${n} ×`;
  if (unit === "nombre") return n;
  return `${n} ${unit}`;
}

/** Compares a result with the learner's own target. */
export function meetsTarget(metric: Metric, value: number, target: number) {
  return metric.better === "higher" ? value >= target : value <= target;
}
