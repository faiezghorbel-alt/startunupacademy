// Deck written from the Academy's original Disciplined Entrepreneurship support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "disciplined-entrepreneurship",
  title: "Disciplined Entrepreneurship : 15 tactiques",
  subtitle: "Six mouvements pour passer d’une idée à une entreprise rentable, tactique par tactique.",
  references: [
    "Support d’origine « Disciplined Entrepreneurship — Startup Tactics » de l’Académie StarTunUp.",
    "Démarche de Bill Aulet et Paul Cheek (MIT), citée par ce support.",
  ],
  chapters: [
    ch("Trouver et choisir l’idée", "Support, tactiques 1 et 2", [
      msg("Tactique 1 : commencer", "Avant de créer, identifier quoi créer : au croisement de ce qui vous passionne, de ce que vous savez faire et d’un marché."),
      table("La matrice de sélection", ["Critère (1 à 5)", "Question"], [
        ["Passion", "Y travaillerais-je des années ?"],
        ["Compétence", "Ai-je un avantage pour le faire ?"],
        ["Taille du marché", "Assez de clients accessibles ?"],
        ["Urgence du problème", "Cherche-t-on une solution aujourd’hui ?"],
        ["Faisabilité", "Puis-je tester en quelques semaines ?"],
      ], "Lister dix idées en dix minutes, noter, garder les trois meilleures."),
      flow("Tactique 2 : segmenter le marché", [
        ["Lister", "De nombreux segments possibles."],
        ["Explorer", "Parler à des utilisateurs de chacun."],
        ["Comparer", "Argent, accès, urgence, concurrence."],
        ["Choisir", "Un seul marché tête de pont."],
      ], "Gagner un petit marché avant d’en viser plusieurs."),
    ]),
    ch("Connaître son client", "Support, tactiques 3 à 7", [
      cards("Tactiques 3 et 6 : l’utilisateur final et la persona", [
        ["Profil", "Qui utilise, dans quel contexte, avec quel budget."],
        ["Persona", "Une personne précise et réelle, pas une moyenne."],
        ["Jobs à accomplir", "Ce qu’elle essaie de réussir."],
        ["Priorités", "Ce qui la ferait changer de solution."],
      ]),
      vs("Tactique 4 : estimer le marché total (TAM)", ["De haut en bas", ["Partir d’études globales", "Appliquer des pourcentages", "Rapide mais fragile"]], ["De bas en haut", ["Compter les clients accessibles", "× revenu annuel par client", "Défendable et vérifiable"]], "Exemple fictif : 2 000 cabinets × 600 DT par an = 1,2 M DT."),
      pts("Tactique 5 : la proposition de valeur", ["Pourquoi vous et pas un concurrent ?", "Exprimée dans les mots du client.", "Reliée à sa priorité principale.", "Comparée à ce qu’il fait aujourd’hui."]),
      flow("Tactique 7 : le cycle de vie du client", [
        ["Découverte", "Comment sait-il qu’il a un problème ?"],
        ["Achat", "Qui décide, qui paie, en combien de temps ?"],
        ["Usage", "Installation et premières valeurs."],
        ["Fidélité", "Renouvellement et recommandation."],
      ], "Chaque point de contact compte."),
    ]),
    ch("Créer la valeur", "Support, tactiques 8 et 9", [
      table("Tactique 8 : chiffrer la valeur", ["Avant", "Après (exemple fictif)", "Gain"], [
        ["4 h par semaine de saisie", "1 h", "3 h × 40 semaines"],
        ["5 % d’erreurs de commande", "1 %", "Coût des retours évité"],
        ["Encaissement à 45 jours", "20 jours", "Trésorerie libérée"],
      ], "Transformer « plus simple » en temps ou en dinars."),
      msg("Tactique 9 : le cœur (Core)", "Un avantage durable et défendable : effets de réseau, savoir-faire, données, service exceptionnel. « Être premier » n’en est pas un."),
    ]),
    ch("Gagner de l’argent", "Support, tactiques 10 et 11", [
      cards("Tactique 10 : le modèle de revenus", [
        ["Abonnement", "Revenu régulier, attention à l’attrition."],
        ["Transaction", "Commission sur chaque opération."],
        ["Licence ou vente", "Encaissement immédiat."],
        ["Usage", "Payer ce que l’on consomme."],
      ], "Choisir selon la façon dont le client perçoit la valeur."),
      flow("Tactique 11 : fixer le prix (Van Westendorp)", [
        ["Trop cher", "Au-delà, il refuse."],
        ["Cher mais acceptable", "Il réfléchit."],
        ["Bonne affaire", "Il achète volontiers."],
        ["Trop bon marché", "Il doute de la qualité."],
      ], "Puis vérifier par une vraie demande de paiement."),
    ]),
    ch("Concevoir, tester, acquérir", "Support, tactiques 12 à 14", [
      story("Tactique 12 : le produit minimum", "Le support cite Dropbox : un problème vécu, validé avant de construire.", ["Définir ce qu’il faut apprendre.", "Construire le minimum qui le permet.", "Le faire utiliser et payer si possible."], "Le moins possible pour valider le plus possible."),
      table("Tactique 13 : tester les hypothèses clés", ["Hypothèse", "Expérience", "Seuil"], [
        ["Le problème est urgent", "10 entretiens", "7 racontent un cas récent"],
        ["Ils paieront", "Précommande", "3 acomptes"],
        ["Ils reviennent", "Pilote de 4 semaines", "La moitié utilise en semaine 4"],
      ], "Exemple fictif ; fixer le seuil avant le test."),
      cards("Tactique 14 : la méthode de la cible (Bullseye)", [
        ["Anneau externe", "Envisager les 19 canaux de traction."],
        ["Anneau moyen", "Tester à petit coût les plus prometteurs."],
        ["Centre", "Concentrer sur le canal qui marche."],
      ]),
    ]),
    ch("Faire croître et financer", "Support, tactique 15 et cahiers", [
      vs("Tactique 15 : deux jeux différents", ["De 0 à 1", ["Trouver l’adéquation produit-marché", "Faire des choses qui ne passent pas à l’échelle"]], ["De 1 à N", ["Répéter et industrialiser", "Recruter et structurer", "Nouveaux segments adjacents"]]),
      table("Calculer son économie unitaire", ["Indicateur", "Formule"], [
        ["CAC", "Coûts d’acquisition ÷ nouveaux clients"],
        ["LTV", "Marge mensuelle ÷ attrition mensuelle"],
        ["Ratio", "LTV ÷ CAC (repère : au moins 3)"],
        ["Récupération", "CAC ÷ marge mensuelle"],
      ]),
      table("Le pitch en douze diapositives", ["Bloc", "Diapositives"], [
        ["Le pourquoi", "Titre, problème, solution"],
        ["Le marché", "Marché, produit, modèle"],
        ["La preuve", "Traction, concurrence, stratégie"],
        ["La demande", "Équipe, finances, levée"],
      ]),
      pts("Liste de sortie", ["Un marché tête de pont choisi.", "Une persona nommée et rencontrée.", "Un TAM calculé de bas en haut.", "Une valeur chiffrée et un prix testé.", "Un produit minimum utilisé.", "Un canal principal et un plan de croissance."]),
      nums("Vos chiffres", [["15", "tactiques"], ["1", "marché de départ"], ["3", "idées gardées après la matrice"]]),
    ]),
  ],
};

export default deck;
