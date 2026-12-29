// Deck written from the public references listed below. LogiTunis and "Région A" are fictitious.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "metriques-croissance",
  title: "Métriques & Croissance : du signal à la levée",
  subtitle: "Les métriques d’une startup et de son écosystème, phase par phase, avec leurs formules et un exemple fil rouge fictif : LogiTunis.",
  references: [
    "a16z, « 16 Startup Metrics » et « 13 Metrics for Marketplace Companies » ; D. Skok, « SaaS Metrics 2.0 ».",
    "Sean Ellis (test d’adéquation) ; D. Sacks, « The Burn Multiple » ; M. Hamid (Quick Ratio) ; B. Feld (règle des 40).",
    "Wall Street Prep (Magic Number) ; Venture Hacks (option pool) ; Y Combinator (SAFE).",
    "Eurostat (entreprises à forte croissance) ; E. Stam (écosystèmes) ; Startup Genome ; Notion (data room).",
    "LogiTunis et la « Région A » sont fictives. Les seuils sont des repères de praticiens, pas des règles.",
  ],
  chapters: [
    ch("Mesurer pour décider", "a16z ; D. Skok", [
      msg("La règle", "Un chiffre n’a de valeur que s’il peut changer une décision."),
      table("À chaque phase sa métrique", ["Phase", "Question", "Métrique directrice"], [
        ["Problème", "Le problème est-il réel ?", "Engagements obtenus"],
        ["Produit-marché", "Reviennent-ils ?", "Rétention de cohorte"],
        ["Économie unitaire", "Un client rapporte-t-il ?", "LTV / CAC et récupération"],
        ["Croissance", "Est-elle saine ?", "NRR, Burn Multiple"],
        ["Levée", "Peut-on le prouver ?", "Data room, cap table"],
      ]),
      vs("Vanité ou décision", ["Vanité", ["Inscrits cumulés", "Abonnés", "Volume brut présenté comme un revenu"]], ["Décision", ["Taux par cohorte", "Marge par client", "Ratios avec leur période"]]),
      pts("Réservations, facturation, revenu", ["Un contrat signé n’est pas encore un revenu.", "Le revenu est reconnu quand le service est rendu.", "Une lettre d’intention n’est ni l’un ni l’autre.", "Ne pas mêler revenu récurrent, prestations ponctuelles et subventions dans le MRR."]),
    ]),
    ch("Phase problème : les premiers signaux", "Références publiques ; exemple fictif", [
      table("Quatre formules avant le produit", ["Métrique", "Formule", "LogiTunis (fictif)"], [
        ["Confirmation du problème", "Entretiens qui confirment ÷ entretiens × 100", "18 ÷ 25 = 72 %"],
        ["Conversion de la liste d’attente", "Inscrits ÷ visiteurs × 100", "90 ÷ 1 000 = 9 %"],
        ["Vitesse (semaine sur semaine)", "(Cette semaine − précédente) ÷ précédente", "(36 − 30) ÷ 30 = 20 %"],
        ["Engagement réel", "Engagés ÷ confirmés × 100", "6 ÷ 18 ≈ 33 %"],
      ], "Le chiffre qui décide est le dernier : des entreprises prêtes à s’engager."),
      msg("Fixer le seuil avant", "Un seuil choisi après les résultats est toujours atteint."),
      pts("Petits effectifs", ["Écrire « 3 sur 5 » à côté de « 60 % ».", "Ne pas extrapoler une tendance sur quelques jours.", "Préférer un engagement payé à cent « j’aime »."]),
    ]),
    ch("Adéquation produit-marché", "Sean Ellis ; a16z", [
      table("Activation, rétention, usage", ["Métrique", "Formule", "Point de lecture"], [
        ["Activation", "Comptes à la première valeur ÷ comptes créés", "L’étape à corriger d’abord"],
        ["Rétention de cohorte", "Actifs au mois t ÷ cohorte de départ", "La courbe doit s’aplatir"],
        ["Intensité DAU / MAU", "Actifs par jour ÷ actifs par mois", "Dépend de la fréquence naturelle"],
        ["Test de Sean Ellis", "« Très déçu » ÷ réponses", "Repère d’Ellis : 40 %"],
        ["Churn clients", "Perdus dans le mois ÷ clients au début", "À lire par cohorte"],
      ]),
      story("LogiTunis : la première version", "Une application de planification de tournées, fictive.", ["40 comptes créés, 22 planifient une première tournée : activation 55 %.", "La cohorte se stabilise après quelques mois.", "Le test d’Ellis interroge les utilisateurs récents."], "Le produit retient ses clients ; la marche à corriger est l’activation."),
      msg("Le meilleur signe", "Une courbe de rétention qui s’aplatit montre qu’un marché existe."),
    ]),
    ch("Économie unitaire", "D. Skok ; a16z", [
      table("Les formules", ["Métrique", "Formule"], [
        ["CAC moyen", "Ventes et marketing ÷ nouveaux clients"],
        ["CAC payant", "Dépenses payantes ÷ clients issus de ces canaux"],
        ["LTV", "ARPU mensuel × marge brute ÷ churn mensuel"],
        ["LTV / CAC", "LTV ÷ CAC"],
        ["Récupération du CAC", "CAC ÷ (ARPU mensuel × marge brute)"],
      ]),
      table("Exemple chiffré (fictif)", ["Donnée", "Valeur"], [
        ["ARPU", "300 DT par mois"],
        ["Marge brute", "70 %"],
        ["Churn mensuel", "3 %"],
        ["CAC", "1 800 DT"],
        ["LTV = 300 × 0,7 ÷ 0,03", "7 000 DT"],
        ["LTV / CAC", "≈ 3,9"],
        ["Récupération = 1 800 ÷ 210", "≈ 8,6 mois"],
      ]),
      cards("Deux questions", [
        ["Combien de fois le CAC ?", "Repère courant : au moins 3."],
        ["En combien de mois ?", "Repère de Skok : moins de 12 mois pour un SaaS."],
        ["Quel canal ?", "Le CAC payant peut être bien plus élevé que la moyenne."],
      ], "Ne pas calculer la LTV sur le chiffre d’affaires avec une durée infinie."),
    ]),
    ch("Croissance et métriques combinées", "Skok ; Sacks ; Hamid ; Feld", [
      table("Croissance et rétention du revenu", ["Métrique", "Formule"], [
        ["CMGR", "(MRR final ÷ MRR initial)^(1 ÷ mois) − 1"],
        ["Quick Ratio", "(Nouveau + expansion) ÷ (perdu + contraction)"],
        ["NRR", "(Départ + expansion − contraction − perdu) ÷ départ"],
      ], "Croître en perdant beaucoup de clients, c’est remplir un seau percé."),
      table("Efficacité du capital", ["Métrique", "Formule", "Lecture"], [
        ["Burn Multiple", "Trésorerie consommée ÷ nouvel ARR net", "D. Sacks : au-delà de 3, mauvais"],
        ["Magic Number", "Nouvel ARR net du trimestre ÷ ventes et marketing du précédent", "Efficacité commerciale"],
        ["Runway", "Trésorerie ÷ consommation mensuelle", "Mois restants"],
        ["Règle des 40", "Croissance annuelle % + marge opérationnelle %", "Entreprises logicielles établies"],
      ]),
      table("LogiTunis : le trimestre avant la levée", ["Calcul", "Résultat"], [
        ["MRR départ 20 000, nouveau 9 000, expansion 2 000", "—"],
        ["Perdu 2 000, contraction 500", "—"],
        ["Quick Ratio = 11 000 ÷ 2 500", "4,4"],
        ["NRR = (20 000 + 2 000 − 500 − 2 000) ÷ 20 000", "97,5 %"],
        ["MRR final", "28 500 DT"],
      ], "Exemple fictif : efficace, à confirmer sur quatre trimestres."),
      cards("Marketplaces", [
        ["Volume des transactions", "Ce qui passe par la plateforme."],
        ["Taux de commission", "Revenu ÷ volume."],
        ["Liquidité", "Taux de mise en relation réussie entre offre et demande."],
      ], "Le volume n’est pas le revenu."),
    ]),
    ch("Lever des fonds : cap table et data room", "Y Combinator ; Venture Hacks ; Notion", [
      table("Les formules du tour", ["Élément", "Formule"], [
        ["Post-money", "Pre-money + montant levé"],
        ["Part de l’investisseur", "Montant ÷ post-money"],
        ["Part des fondateurs après", "Part avant × (1 − investisseur − pool)"],
        ["Pre-money réelle", "Pre-money annoncée − pool créé × post-money"],
        ["SAFE post-money", "Montant ÷ plafond post-money"],
      ]),
      story("LogiTunis : 300 000 DT à 1 200 000 DT pre-money", "Tour fictif avec création d’un pool de 10 % inclus dans la pre-money.", ["Post-money : 1 500 000 DT ; investisseur : 20 %.", "Fondateurs à 100 % avant : 100 % × (1 − 0,20 − 0,10) = 70 %.", "Pre-money réelle : 1 200 000 − 150 000 = 1 050 000 DT."], "Le pool est une clause de prix : chiffrez-le avec un plan de recrutement."),
      msg("Plusieurs SAFE s’additionnent", "Chaque SAFE post-money cède sa part ; faites le total avant d’en signer un nouveau et simulez deux tours."),
      pts("Construire sa data room", ["Société : statuts, registre, pacte, cap table.", "Finances : comptes, prévisions, relevés, méthode des métriques.", "Produit et technologie : feuille de route, droits sur le code.", "Commercial : contrats clients, pipeline, cohortes.", "Équipe : contrats, cession de propriété intellectuelle.", "Dans Notion : une base avec responsable, statut et lien par document."]),
    ]),
    ch("Mesurer un écosystème de startups", "Eurostat ; E. Stam ; Startup Genome", [
      vs("Conditions et résultats", ["Conditions", ["Institutions, culture, réseaux", "Infrastructures, demande", "Talents, finance, savoir, leadership, services"]], ["Résultats", ["Entreprises créées et actives", "Entreprises à forte croissance", "Emplois et levées"]], "Cadre des conditions d’écosystème d’E. Stam."),
      table("Trois niveaux de mesure", ["Niveau", "Exemples d’indicateurs"], [
        ["Communauté", "Événements avec suites, mentorats tenus"],
        ["Région", "Créations pour 10 000 habitants, survie à 3 ans"],
        ["Pays", "Entreprises à forte croissance, montants levés"],
      ], "Peu d’indicateurs, les mêmes chaque année, avec la source et l’année."),
      msg("Forte croissance (Eurostat)", "Croissance moyenne d’au moins 10 % par an sur trois ans, pour les entreprises d’au moins 10 salariés au départ."),
      story("Région A : un tableau de bord territorial", "Exemple fictif comparant des conditions notées.", ["Une somme de scores compense un point faible par un point fort.", "Un produit des conditions révèle le maillon faible.", "Comparer avec les mêmes définitions, périodes et populations."], "La version multiplicative montre ce que la somme cache."),
    ]),
    ch("Assembler et défendre son tableau de bord", "Synthèse", [
      matrix("Choisir ses chiffres", "Actionnable", "Important", [
        ["À surveiller", "Important, peu actionnable : garde-fou."],
        ["Métrique directrice", "Important et actionnable."],
        ["À retirer", "Ni l’un ni l’autre."],
        ["Leviers", "Actionnables : causes à tester."],
      ]),
      flow("La revue mensuelle", [
        ["Directrice", "Un chiffre pour la phase."],
        ["Causes", "Deux ou trois leviers."],
        ["Garde-fous", "Trésorerie, qualité, churn."],
        ["Décision", "Un responsable, une action."],
      ], "Une page honnête, point faible visible, inspire plus confiance."),
      nums("En sortie de formation", [["1", "métrique directrice"], ["6", "formules calculées sur vos données"], ["1", "cap table à deux tours"], ["1", "data room listée"]], "Livrables proposés par StarTunUp."),
    ]),
  ],
};

export default deck;
