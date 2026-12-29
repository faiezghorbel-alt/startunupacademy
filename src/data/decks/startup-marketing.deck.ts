// Deck written from the Academy's original Startup Marketing support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "startup-marketing",
  title: "Marketing des startups : du positionnement à la traction",
  subtitle: "Se positionner, faire vendre le produit, trouver un canal, créer l’habitude et organiser l’équipe.",
  references: [
    "Support d’origine « Marketing des startups » de l’Académie StarTunUp, avec son volet « operating model des licornes ».",
    "Auteurs cités par ce support : P. Kotler (Marketing 6.0), A. Dunford (positionnement), M. Cagan (Inspired, Transformed), N. Eyal (modèle Hook).",
  ],
  chapters: [
    ch("Marketing 6.0 : ce qui change", "Support, Marketing 6.0 (Kotler)", [
      table("De 1.0 à 6.0", ["Ère", "Centre de gravité"], [
        ["1.0 à 2.0", "Le produit, puis le client"],
        ["3.0", "Les valeurs humaines"],
        ["4.0", "Du traditionnel au numérique"],
        ["5.0", "La technologie au service de l’humain"],
        ["6.0", "Des expériences immersives, entre physique et numérique"],
      ]),
      cards("Les leviers du « métamarketing »", [
        ["Expérience phygitale", "Le même parcours en boutique et en ligne."],
        ["Réalité augmentée ou virtuelle", "Essayer avant d’acheter."],
        ["IA et personnalisation", "Adapter le message à grande échelle."],
        ["Multi-sensoriel", "Voix, geste, son : des interfaces plus naturelles."],
      ], "Une technologie n’a de valeur que si elle résout un moment du parcours client."),
    ]),
    ch("Le positionnement", "Support, positionnement (A. Dunford)", [
      msg("Le positionnement est un contexte", "Il dit au client à quoi vous comparer : sans lui, il choisit la mauvaise catégorie."),
      cards("Les cinq composantes", [
        ["Alternatives", "Ce que le client ferait sans vous."],
        ["Attributs uniques", "Ce que vous avez et pas elles."],
        ["Valeur", "Ce que ces attributs permettent."],
        ["Clients cibles", "Ceux qui y tiennent le plus."],
        ["Catégorie de marché", "Le cadre de lecture."],
      ]),
      flow("La démarche", [
        ["Meilleurs clients", "Comprendre qui vous aime et pourquoi."],
        ["Équipe", "Produit, vente, marketing ensemble."],
        ["Alternatives puis attributs", "La vraie comparaison."],
        ["Valeur puis cible", "Regrouper les bénéfices."],
        ["Catégorie", "Prudence avec la création de catégorie."],
        ["Diffuser", "Écrire, partager, décliner en messages."],
      ]),
      pts("Quand repositionner", ["Les clients comprennent mal ce que vous faites.", "Les cycles de vente s’allongent.", "Un usage inattendu devient majoritaire.", "La concurrence ou le marché a changé."]),
    ]),
    ch("La croissance par le produit", "Support, Product-Led Growth", [
      vs("PLG ou vente directe", ["Product-led", ["Le produit fait découvrir et acheter", "Essai gratuit ou freemium", "Coût d’acquisition maîtrisé"]], ["Sales-led", ["Des commerciaux accompagnent", "Comptes complexes et prix élevés", "Cycle plus long"]]),
      table("Essai, freemium ou démonstration", ["Formule", "Quand la choisir"], [
        ["Essai gratuit", "La valeur se vit en quelques jours"],
        ["Freemium", "Usage simple, grand marché"],
        ["Démonstration", "Produit complexe, plusieurs décideurs"],
      ]),
      flow("Le cadre MOAT", [
        ["Marché", "Domination, différenciation ou créneau."],
        ["Océan", "Rouge (concurrence) ou bleu."],
        ["Audience", "De haut en bas ou de bas en haut."],
        ["Time-to-value", "Vite à la première valeur."],
      ]),
      cards("Piloter un produit qui vend", [
        ["PQL", "Des comptes qualifiés par leur usage réel."],
        ["Bowling alley", "Des guides qui ramènent l’utilisateur dans la voie."],
        ["ARPU et churn", "Faire grandir la valeur, réduire les départs."],
        ["Flywheel", "Des utilisateurs satisfaits amènent les suivants."],
      ]),
    ]),
    ch("La traction : choisir un canal", "Support, Traction (Bullseye)", [
      msg("La traction avant tout", "Consacrer autant d’énergie à trouver des clients qu’à construire le produit (règle des 50 %)."),
      cards("Les familles de canaux", [
        ["Contenu et référencement", "Blogs, SEO, contenus."],
        ["Payant", "Moteurs et réseaux sociaux."],
        ["Relations", "Presse, RP originales, communauté, événements."],
        ["Vente", "Ventes directes, partenariats, plateformes existantes."],
        ["Produit", "Viralité, outils gratuits comme marketing."],
        ["Hors ligne", "Salons, rencontres professionnelles."],
      ], "Le support détaille 19 canaux."),
      flow("La méthode Bullseye", [
        ["Envisager", "Tous les canaux, sans préjugé."],
        ["Tester", "Trois ou quatre, à petit coût."],
        ["Concentrer", "Un seul au centre."],
        ["Chemin critique", "Seulement ce qui mène à l’objectif."],
      ]),
      story("Un test de canal (exemple fictif)", "Une solution de gestion pour salons de coiffure teste trois canaux pendant deux semaines avec 300 DT chacun.", ["Publicité sociale : 40 inscrits, 1 client.", "Démarchage de 30 salons : 8 essais, 4 clients.", "Partenariat avec un grossiste : 5 essais, 2 clients."], "Concentrer sur le démarchage, puis chercher comment le répéter."),
    ]),
    ch("Créer l’habitude : le modèle Hook", "Support, N. Eyal", [
      flow("Les quatre phases", [
        ["Déclencheur", "Externe (notification) puis interne (émotion)."],
        ["Action", "La plus simple possible."],
        ["Récompense variable", "Sociale, de chasse ou d’accomplissement."],
        ["Investissement", "Données, contenus, réputation."],
      ]),
      cards("Rendre l’action simple", [
        ["Temps et argent", "Moins de secondes, moins de frais."],
        ["Effort", "Physique et mental réduits."],
        ["Norme et routine", "Proche de ce que les gens font déjà."],
      ], "L’effet IKEA : ce qu’on a construit soi-même, on y tient."),
      msg("L’éthique d’abord", "N’installez une habitude que si elle améliore réellement la vie de l’utilisateur."),
    ]),
    ch("Le produit et son organisation", "Support, Cagan", [
      vs("Découverte et livraison", ["Découverte", ["Quoi construire", "Valeur, utilisabilité, faisabilité, viabilité", "Prototypes et tests"]], ["Livraison", ["Bien le construire", "Qualité, fiabilité", "Mise à disposition régulière"]]),
      cards("Des équipes habilitées", [
        ["Problèmes, pas fonctions", "L’équipe reçoit un problème à résoudre."],
        ["Trio produit", "Produit, design, ingénierie ensemble."],
        ["Soutien du dirigeant", "La transformation commence en haut."],
        ["Équipes pilotes", "Commencer petit, montrer les résultats."],
      ]),
    ]),
    ch("Le copywriting", "Support, copywriting", [
      flow("AIDA", [["Attention", "Un titre qui parle du client."], ["Intérêt", "Le problème reconnu."], ["Désir", "Le résultat et la preuve."], ["Action", "Un appel clair."]]),
      pts("Une page qui vend honnêtement", ["Raconter une histoire vraie.", "Preuves sociales authentiques.", "Garantie qui réduit le risque.", "Urgence et rareté seulement si elles sont réelles.", "Relire ce que l’IA propose avant de publier."]),
    ]),
    ch("Le marketing qui grandit", "Support, operating model des licornes", [
      table("Organiser l’équipe", ["Mode", "Quand"], [
        ["Par expertise", "Un seul profil de client idéal"],
        ["Par cible", "B2B et B2C à la fois"],
        ["Par pays", "Entreprise internationale"],
        ["Équipes transverses", "Parcours de conversion complets"],
      ]),
      matrix("Quoi externaliser ?", "Stratégique pour vous", "Compétence disponible en interne", [
        ["Recruter", "Stratégique, absent en interne."],
        ["Garder", "Stratégique et présent."],
        ["Acheter", "Peu stratégique, absent."],
        ["Automatiser", "Présent mais peu stratégique."],
      ]),
      story("Alan : « members first »", "L’assureur santé est cité pour sa vitesse d’exécution et sa catégorie centrée sur les membres.", ["Réactivité marketing en temps réel.", "Outils qui donnent l’autonomie aux équipes.", "Un récit qui redéfinit la catégorie."], "La marque vient d’une promesse tenue partout."),
      nums("Votre plan marketing", [["1", "phrase de positionnement"], ["3", "canaux testés"], ["1", "canal retenu"]], "Livrables proposés par StarTunUp."),
    ]),
  ],
};

export default deck;
