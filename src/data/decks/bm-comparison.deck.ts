// Deck written from the Academy's original comparison support (BMC and Lean Canvas).
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "bm-comparison",
  title: "BMC ou Lean Canvas : choisir le bon outil",
  subtitle: "Deux canevas d’une page, leurs différences bloc par bloc et la façon de passer de l’un à l’autre.",
  references: [
    "Support d’origine « Comparatif BMC et Lean Canvas » de l’Académie StarTunUp.",
    "Business Model Canvas (A. Osterwalder) et Lean Canvas (A. Maurya), les deux outils comparés.",
  ],
  chapters: [
    ch("Deux outils, une page", "Support, comparaison", [
      vs("Ce que chacun cherche", ["Business Model Canvas", ["Décrire et concevoir un modèle entier", "Vue des partenaires et des opérations", "Activité connue ou établie"]], ["Lean Canvas", ["Réduire le risque d’une idée", "Vue du problème et des indicateurs", "Startup en forte incertitude"]]),
      msg("La bonne question", "Que savez-vous déjà ? Plus l’incertitude est forte, plus le Lean Canvas est utile."),
      table("Les quatre remplacements", ["Bloc du BMC", "Bloc du Lean Canvas", "Pourquoi"], [
        ["Partenaires clés", "Problème", "Comprendre avant de s’allier"],
        ["Activités clés", "Solution", "Définir le minimum à proposer"],
        ["Ressources clés", "Indicateurs clés", "Mesurer guide la validation"],
        ["Relations clients", "Avantage injuste", "Ce qui ne se copie pas"],
      ]),
      table("Comment remplir chacun", ["Question", "Business Model Canvas", "Lean Canvas"], [
        ["Par où commencer ?", "Segments et proposition de valeur", "Problème et segments"],
        ["Unité de travail", "Le modèle de l’organisation", "Une idée pour un segment"],
        ["À revoir", "Lors des choix stratégiques", "Après chaque série de tests"],
        ["Preuve attendue", "Cohérence des blocs", "Comportement des clients"],
      ]),
      pts("Les blocs communs", ["Segments de clients.", "Proposition de valeur (unique sur le Lean Canvas).", "Canaux.", "Structure de coûts.", "Sources de revenus."]),
    ]),
    ch("Bloc par bloc", "Support, comparatif interactif", [
      cards("Côté demande", [
        ["Segments", "BMC : tous les clients servis. Lean : premiers adoptants précis."],
        ["Proposition", "BMC : l’offre par segment. Lean : une promesse qui attire l’attention."],
        ["Canaux", "Les deux : comment atteindre et livrer."],
      ]),
      cards("Côté économie", [
        ["Coûts", "BMC : ceux de l’organisation. Lean : ceux pour apprendre et vendre."],
        ["Revenus", "BMC : flux et mécanismes. Lean : prix testé tôt."],
      ]),
      cards("Ce que le Lean Canvas ajoute", [
        ["Alternatives existantes", "Comment le client s’en sort aujourd’hui."],
        ["Premiers adoptants", "Ceux qui cherchent déjà une solution."],
        ["Indicateurs clés", "Les chiffres qui disent si l’hypothèse tient."],
        ["Avantage injuste", "Ce qui ne peut ni se copier ni s’acheter facilement."],
      ]),
      story("Une même idée, deux lectures (fictif)", "Une application qui relie des agriculteurs à des restaurants.", ["Lean Canvas : le problème est la perte de légumes invendus ; indicateur : commandes répétées.", "BMC : partenaires transporteurs, activités logistiques, relations par conseiller.", "Commencer par le Lean Canvas, passer au BMC quand les commandes se répètent."], "Les deux se complètent dans le temps."),
    ]),
    ch("Décider et passer de l’un à l’autre", "Support, guide décisionnel", [
      matrix("Quel canevas maintenant ?", "Incertitude", "Besoin de coordonner des acteurs", [
        ["BMC", "Peu d’incertitude, beaucoup d’acteurs."],
        ["Les deux", "Forte incertitude et plusieurs côtés."],
        ["Plan d’action", "Peu d’incertitude et peu d’acteurs."],
        ["Lean Canvas", "Forte incertitude, petite équipe."],
      ]),
      flow("La transition", [
        ["Lean Canvas", "Tester problème et solution."],
        ["Preuves", "Clients qui paient et reviennent."],
        ["BMC", "Structurer partenaires et activités."],
        ["Operating model", "Organiser l’exécution."],
      ]),
      pts("Les erreurs à éviter", ["Détailler partenaires et ressources d’un produit que personne n’a demandé.", "Remplir une seule fois et ne plus y toucher.", "Mélanger plusieurs segments dans un même canevas.", "Confondre une case remplie et une hypothèse validée."]),
      table("Trois situations", ["Situation", "Canevas conseillé"], [
        ["Idée sans client", "Lean Canvas"],
        ["Entreprise qui lance une nouvelle offre", "Lean Canvas pour l’offre, BMC pour l’ensemble"],
        ["Activité stable à réorganiser", "BMC puis Operating Model"],
      ], "Repères proposés par StarTunUp."),
      cards("Pour aller plus loin", [
        ["Business Model", "La formation dédiée détaille les patterns et le seuil d’équilibre."],
        ["Lean Canvas", "La formation dédiée détaille Running Lean."],
      ]),
      nums("Votre exercice", [["1", "Lean Canvas"], ["1", "BMC"], ["4", "différences commentées"]]),
    ]),
  ],
};

export default deck;
