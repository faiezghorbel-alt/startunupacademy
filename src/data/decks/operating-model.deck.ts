// Deck written from the Academy's original Operating Model Canvas support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "operating-model",
  title: "Operating Model : exécuter la stratégie",
  subtitle: "Six piliers POLISM pour passer de la promesse du business model à une organisation qui la tient.",
  references: [
    "Support d’origine « Operating Model Canvas » de l’Académie StarTunUp.",
    "Cadre POLISM de l’Operating Model Canvas (A. Campbell et M. Gutierrez), cité par ce support.",
  ],
  chapters: [
    ch("Comprendre le modèle opérationnel", "Support, introduction", [
      vs("Business model et operating model", ["Business model", ["Comment l’entreprise crée et capte la valeur", "Client, offre, revenus"]], ["Operating model", ["Comment le travail est organisé pour la livrer", "Processus, personnes, lieux, systèmes, partenaires, pilotage"]], "Deux faces d’une même pièce."),
      table("Les six piliers POLISM", ["Lettre", "Pilier", "Question"], [
        ["P", "Processus", "Quel travail doit être fait ?"],
        ["O", "Organisation", "Qui le fait et comment est-on structuré ?"],
        ["L", "Lieux", "Où le travail est-il fait ?"],
        ["I", "Information", "Quels systèmes et quelles données ?"],
        ["S", "Fournisseurs", "Avec quels partenaires ?"],
        ["M", "Management", "Comment pilote-t-on et améliore-t-on ?"],
      ]),
      vs("Existant et cible", ["AS-IS", ["Décrire comment on travaille réellement", "Repérer douleurs et doublons"]], ["TO-BE", ["Concevoir l’organisation voulue", "Planifier la transition"]], "S’applique au groupe comme à un service."),
      pts("Quand l’utiliser", ["Nouvelle stratégie ou nouvelle activité.", "Croissance rapide qui casse l’organisation.", "Fusion, réorganisation, internationalisation.", "Coûts ou délais devenus trop élevés."]),
    ]),
    ch("P : les processus", "Support, Processes", [
      flow("La chaîne de valeur", [
        ["Concevoir", "L’offre."],
        ["Acquérir", "Les clients."],
        ["Livrer", "La valeur."],
        ["Servir", "Accompagner."],
      ], "Distinguer les processus au cœur de la promesse des processus de support."),
      table("Décomposer avec SIPOC", ["Lettre", "Élément", "Exemple : commande en ligne"], [
        ["S", "Fournisseurs", "Atelier, transporteur"],
        ["I", "Entrées", "Commande, stock"],
        ["P", "Processus", "Préparer et expédier"],
        ["O", "Sorties", "Colis livré"],
        ["C", "Clients", "Acheteur"],
      ], "Exemple fictif."),
      pts("Améliorer", ["Vu du client : parcours et points de friction.", "Un responsable nommé par processus clé.", "Simplifier avant de numériser.", "Automatiser ce qui est stable et répétitif."]),
    ]),
    ch("O : l’organisation", "Support, Organization", [
      cards("Structures types", [
        ["Fonctionnelle", "Experte, mais en silos."],
        ["Par produit ou client", "Réactive, avec doublons possibles."],
        ["Matricielle", "Partage les ressources, complexifie la décision."],
        ["Équipes transverses", "Autour d’un parcours ou d’un objectif."],
      ]),
      table("La matrice RACI", ["Lettre", "Rôle"], [
        ["R", "Réalise"],
        ["A", "Rend compte et décide (un seul)"],
        ["C", "Consulté avant"],
        ["I", "Informé après"],
      ]),
      pts("Personnes et culture", ["Cartographier les compétences nécessaires.", "Écrire les droits de décision : qui décide quoi.", "Adapter le nombre de personnes encadrées.", "Gérer les talents et les façons de travailler."]),
    ]),
    ch("L : les lieux", "Support, Locations", [
      vs("Centraliser ou distribuer", ["Centraliser", ["Économies d’échelle", "Expertise concentrée", "Services partagés"]], ["Distribuer", ["Proximité du client", "Réactivité", "Accès à d’autres talents"]]),
      cards("Choisir où travailler", [
        ["Services partagés", "Mutualiser les fonctions support."],
        ["Répartition mondiale", "Suivre les fuseaux et les compétences."],
        ["Bureaux et hybride", "Un lieu pour ce qui demande la présence."],
        ["Actifs physiques", "Entretien et utilisation."],
      ]),
    ]),
    ch("I et S : information et partenaires", "Support, Information et Suppliers", [
      cards("Le plan informatique", [
        ["Applications", "Lesquelles pour quels processus."],
        ["Données", "Une source de vérité et un responsable."],
        ["Intégration", "Les systèmes se parlent."],
        ["Cloud et sécurité", "Infrastructure et protection des actifs."],
      ]),
      matrix("Faire ou faire faire", "Importance stratégique", "Capacité interne", [
        ["Développer", "Stratégique mais à construire."],
        ["Internaliser", "Stratégique et maîtrisé."],
        ["Externaliser", "Ni stratégique ni maîtrisé."],
        ["Mutualiser", "Maîtrisé mais standard."],
      ]),
      pts("Gérer les partenaires", ["Cartographier fournisseurs stratégiques et standards.", "Contrats, niveaux de service et revues régulières.", "Risque de dépendance : une seconde source.", "Penser écosystème, au-delà de l’achat."]),
    ]),
    ch("M : le pilotage", "Support, Management Systems", [
      table("Le tableau de bord équilibré", ["Perspective", "Exemple d’indicateur"], [
        ["Finance", "Marge, trésorerie"],
        ["Client", "Satisfaction, rétention"],
        ["Processus", "Délai, taux d’erreur"],
        ["Apprentissage", "Compétences, améliorations livrées"],
      ]),
      flow("Le calendrier de gouvernance", [
        ["Hebdomadaire", "Opérations et blocages."],
        ["Mensuel", "Indicateurs et arbitrages."],
        ["Trimestriel", "Objectifs et priorités."],
        ["Annuel", "Plan et budget."],
      ]),
      pts("Améliorer en continu", ["Petites améliorations régulières (Kaizen).", "Registre des risques et plans d’action.", "Conduire le changement : expliquer, former, accompagner."]),
    ]),
    ch("Mettre en œuvre", "Support, outils et transformation", [
      cards("Les cinq outils centraux", [
        ["Carte de chaîne de valeur", "Le travail."],
        ["Grille organisationnelle", "Qui fait quoi."],
        ["Carte des lieux", "Où."],
        ["Plan informatique", "Avec quels systèmes."],
        ["Matrice fournisseurs", "Avec qui."],
      ]),
      flow("La feuille de route", [
        ["Vague 1", "Corriger les douleurs rapides."],
        ["Vague 2", "Réorganiser les processus clés."],
        ["Vague 3", "Systèmes et partenaires."],
        ["Revue", "Mesurer et ajuster."],
      ]),
      story("Une boulangerie qui ouvre un second point (fictif)", "La promesse : pain frais à 7 h dans les deux boutiques.", ["Centraliser la préparation de la pâte, cuire sur place.", "Nommer un responsable de la qualité.", "Commander les matières pour les deux sites.", "Suivre les invendus et les ruptures chaque jour."], "Le modèle opérationnel se juge à la promesse tenue."),
      nums("Votre canevas", [["6", "piliers décrits"], ["1", "cible TO-BE"], ["3", "vagues planifiées"]]),
    ]),
  ],
};

export default deck;
