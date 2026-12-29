// Deck written from the Academy's original "AI for Business" support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "ai-business",
  title: "IA & Business : créer de la valeur avec l’IA",
  subtitle: "Comprendre, choisir les bons cas d’usage, construire un produit, gouverner et adopter.",
  references: [
    "Support d’origine « AI For Business » de l’Académie StarTunUp (disponible aussi en anglais et en arabe).",
  ],
  chapters: [
    ch("Comprendre l’IA", "Support, introduction", [
      table("Les mots à connaître", ["Terme", "Définition"], [
        ["Intelligence artificielle", "Des machines qui simulent des capacités humaines"],
        ["Machine learning", "Apprendre à partir de données, sans règles écrites une à une"],
        ["Deep learning", "Réseaux de neurones à plusieurs couches"],
        ["IA générative", "Créer du texte, des images, du code"],
      ]),
      flow("Une brève histoire", [
        ["1950", "Turing pose la question de la machine qui pense."],
        ["1997", "Deep Blue bat le champion d’échecs."],
        ["2012", "AlexNet lance la vague du deep learning."],
        ["2017", "Le Transformer prépare les modèles de langage."],
      ]),
      pts("Pourquoi maintenant", ["Beaucoup de données disponibles.", "Puissance de calcul accessible dans le cloud.", "Des modèles prêts à l’emploi.", "Des interfaces en langage courant."]),
    ]),
    ch("L’IA comme avantage", "Support, stratégie", [
      cards("Quatre niveaux de maturité", [
        ["Découvrir", "Essais individuels d’outils."],
        ["Expérimenter", "Pilotes sur quelques cas."],
        ["Intégrer", "Dans les processus et produits."],
        ["Transformer", "Le modèle d’affaires en tient compte."],
      ], "Formulation des quatre niveaux par StarTunUp."),
      matrix("Choisir les premiers cas", "Faisabilité (données, outils)", "Valeur métier", [
        ["Préparer", "Forte valeur, données à construire."],
        ["Commencer ici", "Forte valeur et faisable."],
        ["Ignorer", "Peu de valeur, difficile."],
        ["Pratiquer", "Facile, faible valeur : apprendre."],
      ]),
      table("Mesurer le retour", ["Élément", "Exemple fictif"], [
        ["Temps gagné", "20 h par mois × 25 DT = 500 DT"],
        ["Coût de l’outil", "120 DT par mois"],
        ["Temps de contrôle", "4 h × 25 DT = 100 DT"],
        ["Gain net", "280 DT par mois"],
      ], "Compter la vérification humaine dans le coût."),
    ]),
    ch("Les usages par fonction", "Support, marketing à RH", [
      table("Où l’IA aide", ["Fonction", "Exemples d’usage", "À vérifier"], [
        ["Marketing", "Ciblage, variantes de contenu", "Exactitude et ton"],
        ["Ventes", "Priorisation, comptes rendus", "Consentement des prospects"],
        ["Opérations", "Prévision, contrôle qualité", "Qualité des données"],
        ["Finance", "Anomalies, prévisions de trésorerie", "Explications des alertes"],
        ["RH", "Tri, formation", "Biais et équité"],
      ]),
      cards("Écrire une bonne consigne", [
        ["Rôle et contexte", "Qui répond, pour qui."],
        ["Tâche", "Ce qu’on attend précisément."],
        ["Format", "Longueur, structure."],
        ["Exemples et limites", "Ce qu’il ne faut pas inventer."],
      ]),
      msg("Toujours relire", "Un modèle génératif peut inventer : ce qui engage l’entreprise est vérifié par une personne."),
    ]),
    ch("Construire un produit AI-first", "Support, produit", [
      flow("De l’idée au MVP", [
        ["Problème", "Douleur réelle, pas technologie."],
        ["Données", "Source, qualité, droits."],
        ["Test manuel", "Vérifier la valeur sans modèle propre."],
        ["Modèle existant", "Assembler avant d’entraîner."],
        ["Mesure", "Qualité, coût par requête, usage."],
      ]),
      table("Taille de marché : TAM, SAM, SOM", ["Niveau", "Sens"], [
        ["TAM", "Le marché total"],
        ["SAM", "La part que votre offre peut servir"],
        ["SOM", "La part atteignable à court terme"],
      ]),
      pts("La pile d’outils", ["Modèles de langage et d’images.", "Base de connaissances de l’entreprise.", "Automatisation des tâches.", "Suivi de la qualité et des coûts."]),
    ]),
    ch("Éthique, gouvernance et adoption", "Support, éthique et roadmap", [
      cards("Principes responsables", [
        ["Transparence", "Dire quand l’IA intervient."],
        ["Équité", "Tester les biais."],
        ["Vie privée", "Minimiser et protéger les données."],
        ["Responsabilité", "Une personne décide et répond."],
      ]),
      flow("Feuille de route en six étapes", [
        ["Diagnostiquer", "Processus et données."],
        ["Choisir", "Un à trois cas."],
        ["Gouverner", "Règles et responsables."],
        ["Piloter", "Avec une mesure."],
        ["Former", "Les équipes."],
        ["Étendre", "Ce qui a prouvé sa valeur."],
      ], "Étapes formulées par StarTunUp à partir du support."),
      pts("Les erreurs classiques", ["La technologie avant le problème.", "Sous-estimer les données.", "Ignorer le changement pour les équipes.", "Vouloir tout automatiser.", "Ne rien mesurer."]),
      story("Une clinique fictive en Tunisie", "Des patients manquent leurs rendez-vous.", ["Rassembler un an de rendez-vous, avec accord et protection des données.", "Envoyer des rappels et mesurer l’absentéisme.", "Ensuite seulement, prévoir les absences probables.", "Une personne garde la décision."], "Commencer simple : l’IA vient après la mesure."),
      nums("Votre plan", [["1", "cas d’usage chiffré"], ["1", "responsable"], ["90 j", "pilote"]], "Repères proposés par StarTunUp."),
    ]),
  ],
};

export default deck;
