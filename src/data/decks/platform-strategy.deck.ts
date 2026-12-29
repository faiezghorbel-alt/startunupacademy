// Deck written from the Academy's original Platform Strategy support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "platform-strategy",
  title: "Platform Strategy : orchestrer un marché en réseau",
  subtitle: "Effets de réseau, lancement, monétisation, confiance, gouvernance et concurrence des plateformes.",
  references: [
    "Support d’origine « Platform Strategy » de l’Académie StarTunUp.",
    "Auteurs cités par ce support : M. Cusumano, A. Gawer et D. Yoffie ; G. Parker, M. Van Alstyne et S. Choudary ; F. Mazzella (BlaBlaCar).",
  ],
  chapters: [
    ch("Qu’est-ce qu’une plateforme ?", "Support, fondamentaux", [
      vs("Pipeline ou plateforme", ["Pipeline", ["Produit puis vend", "Contrôle ses ressources", "Avantage par la production"]], ["Plateforme", ["Met en relation et facilite", "Orchestre des ressources externes", "Avantage par le réseau"]]),
      cards("Deux grands types", [
        ["De transaction", "Met en relation pour échanger : covoiturage, place de marché."],
        ["D’innovation", "D’autres construisent dessus : systèmes et boutiques d’applications."],
      ], "Certaines entreprises combinent les deux."),
      flow("L’architecture", [
        ["Participants", "Producteurs et consommateurs."],
        ["Unité de valeur", "Une annonce, un trajet, une application."],
        ["Filtre", "Apparier la bonne offre."],
        ["Règles", "Gouvernance et confiance."],
      ]),
    ]),
    ch("Les effets de réseau", "Support", [
      table("Les types d’effets", ["Effet", "Exemple"], [
        ["Direct, même côté", "Plus de correspondants rend la messagerie plus utile"],
        ["Croisé, deux côtés", "Plus de conducteurs attire plus de passagers"],
        ["Négatif", "Trop d’offres ou de spam dégradent l’expérience"],
      ]),
      msg("La liquidité", "La métrique clé : la probabilité qu’une demande trouve rapidement une offre satisfaisante."),
      vs("Le marché bascule-t-il ?", ["Winner-take-all", ["Effets de réseau forts", "Peu de multi-hébergement", "Coûts de changement élevés"]], ["Winner-take-most ou fragmenté", ["Utilisateurs sur plusieurs plateformes", "Besoins très différents", "Réseaux locaux"]], "Le multi-homing affaiblit la position dominante."),
    ]),
    ch("Démarrer : la poule et l’œuf", "Support, stratégies de lancement", [
      cards("Huit façons de lancer", [
        ["Suivre le lapin", "Démontrer avec sa propre activité."],
        ["Se greffer", "S’appuyer sur une plateforme existante."],
        ["Semer", "Créer soi-même les premières unités de valeur."],
        ["Vedettes", "Attirer des participants très recherchés."],
        ["Un côté d’abord", "Offrir un outil utile même seul."],
        ["Côté producteurs", "Convaincre ceux qui apportent l’audience."],
        ["Big bang", "Un événement pour concentrer l’arrivée."],
        ["Micro-marché", "Une ville, un campus, une niche."],
      ], "Commencer petit et dense vaut mieux que grand et vide."),
      msg("La masse critique", "Le point où le réseau s’entretient : il se mesure marché local par marché local."),
    ]),
    ch("Monétiser", "Support", [
      cards("Quatre façons de capter la valeur", [
        ["Frais de transaction", "Une commission par échange."],
        ["Accès", "Faire payer pour toucher les utilisateurs."],
        ["Accès amélioré", "Visibilité ou outils premium."],
        ["Sélection", "Payer pour une offre vérifiée."],
      ]),
      vs("Le prix asymétrique", ["Côté subventionné", ["Sensible au prix", "Attire l’autre côté"]], ["Côté payant", ["Tire plus de valeur", "Paie la plateforme"]], "Erreur fatale : faire payer trop tôt le côté qui fait venir l’autre."),
    ]),
    ch("Confiance et gouvernance", "Support", [
      flow("La confiance selon BlaBlaCar (F. Mazzella)", [
        ["Se déclarer", "Profil complet."],
        ["Évaluer", "Notes et avis."],
        ["S’engager", "Paiement à l’avance."],
        ["Modérer", "Vérification et recours."],
      ]),
      pts("Gouverner", ["Des règles claires d’entrée et de comportement.", "Ouvrir assez pour innover, contrôler assez pour la qualité (paradoxe de l’ouverture).", "Des décisions expliquées et des recours.", "Partager la valeur pour retenir les producteurs."]),
      cards("Enjeux à surveiller", [
        ["Réglementation", "Données, concurrence, consommation."],
        ["Pouvoir", "Risque d’abus envers les participants."],
        ["Travail", "Statut des travailleurs de plateforme."],
      ]),
    ]),
    ch("Concurrence, B2B et cas", "Support", [
      cards("Répondre à une plateforme", [
        ["Construire", "Sa propre plateforme."],
        ["Acheter", "Racheter un acteur."],
        ["Rejoindre", "Devenir participant d’une plateforme."],
      ]),
      story("BlaBlaCar, Amazon, Apple", "Trois cas cités par le support.", ["BlaBlaCar : la confiance rend possible le covoiturage entre inconnus.", "Amazon : du commerce à une super-plateforme de vendeurs et de services.", "Apple : un écosystème de développeurs autour des appareils."], "Trois unités de valeur différentes, un même moteur : des tiers qui créent de la valeur."),
      pts("Plateformes B2B", ["Un marché important mais discret.", "Cycles d’achat longs et plusieurs décideurs.", "Intégration aux systèmes des entreprises.", "La confiance passe par la qualité et les contrats."]),
    ]),
    ch("Concevoir et piloter", "Support, design et métriques", [
      flow("Les quatre étapes de conception", [
        ["Interaction cœur", "Qui échange quoi ?"],
        ["Unité de valeur", "Qu’est-ce qui circule ?"],
        ["Attirer, faciliter, apparier", "Les trois fonctions."],
        ["Mesurer", "La qualité des échanges."],
      ]),
      table("Mesurer selon le stade", ["Stade", "Indicateurs"], [
        ["Lancement", "Liquidité, taux de mise en relation"],
        ["Croissance", "Participants actifs, fidélité des deux côtés"],
        ["Maturité", "Valeur par interaction, qualité, abus"],
      ]),
      matrix("Les pièges à éviter", "Ouverture", "Contrôle de qualité", [
        ["Jardin fermé", "Qualité mais peu d’offres."],
        ["Équilibre visé", "Ouvert et fiable."],
        ["Vide", "Ni offre ni confiance."],
        ["Désordre", "Beaucoup d’offres, qualité faible."],
      ]),
      pts("Tendances citées", ["L’IA pour apparier et modérer.", "Les promesses de décentralisation (Web3), à évaluer avec prudence."]),
      nums("Avant de lancer", [["1", "interaction cœur"], ["1", "micro-marché de départ"], ["2", "côtés dont la valeur est écrite"]]),
    ]),
  ],
};

export default deck;
