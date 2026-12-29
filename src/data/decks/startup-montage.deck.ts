// Deck written from the Academy's original "Montage des startups" support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "startup-montage",
  title: "Montage des startups : de l’idée au lancement",
  subtitle: "Six modules : l’état d’esprit, le problème, la solution, le business model, la croissance et le financement.",
  references: [
    "Support d’origine « Montage des startups » de l’Académie StarTunUp (six modules, activités comprises).",
    "Cadres repris par ce support : effectuation, design thinking, Mom Test, lean startup, Business Model et Lean Canvas, AARRR, Bullseye.",
  ],
  chapters: [
    ch("Module 1 : l’ADN de l’entrepreneur", "Support, module 1", [
      vs("Effectuation ou causalité", ["Causalité", ["Un but puis les moyens", "Prédire"]], ["Effectuation", ["Les moyens puis les buts", "Agir sur ce que l’on contrôle"]]),
      cards("Les cinq principes", [
        ["Un tiens dans la main", "Partir de ses moyens."],
        ["Perte acceptable", "Borner le risque."],
        ["Patchwork fou", "Construire avec ceux qui s’engagent."],
        ["Limonade", "Exploiter les surprises."],
        ["Pilote dans l’avion", "Créer l’avenir plutôt que le deviner."],
      ]),
      story("Airbnb : l’effectuation en action", "Des fondateurs qui ne pouvaient plus payer leur loyer louent des matelas gonflables chez eux.", ["Partir de ce qu’ils avaient : un salon.", "Tester lors d’un salon professionnel où les hôtels étaient pleins.", "Élargir avec les hôtes et les voyageurs engagés."], "Un moyen simple est devenu une plateforme."),
      pts("Activité : mon inventaire", ["Qui je suis.", "Ce que je sais.", "Qui je connais.", "Ce que je peux perdre."]),
    ]),
    ch("Module 2 : découvrir le problème", "Support, module 2", [
      msg("Aimez le problème", "La solution changera ; un problème important et fréquent reste."),
      flow("Le double diamant", [
        ["Découvrir", "Explorer largement."],
        ["Définir", "Choisir le problème."],
        ["Développer", "Imaginer des solutions."],
        ["Livrer", "Tester et lancer."],
      ]),
      vs("Le Mom Test", ["Mauvaises questions", ["« Tu aimes mon idée ? »", "« Tu l’achèterais ? »"]], ["Bonnes questions", ["« La dernière fois, comment as-tu fait ? »", "« Combien cela t’a coûté ? »"]], "Parler de leur vie, pas de votre idée."),
      cards("Comprendre le besoin", [
        ["Empathie", "Observer et écouter."],
        ["Jobs-to-be-done", "Le progrès recherché."],
        ["Safari d’observation", "Regarder le problème là où il se produit."],
      ]),
    ]),
    ch("Module 3 : valider la solution", "Support, module 3", [
      flow("Construire, mesurer, apprendre", [
        ["Hypothèse", "La plus risquée."],
        ["Construire", "Le minimum."],
        ["Mesurer", "Avec un seuil."],
        ["Apprendre", "Pivoter ou persévérer."],
      ]),
      table("Types de MVP", ["Type", "Principe"], [
        ["Page d’annonce", "Mesurer les inscriptions"],
        ["Concierge", "Faire le service à la main"],
        ["Magicien d’Oz", "Façade automatisée, travail manuel"],
        ["Précommande", "Faire payer d’avance"],
        ["Vidéo", "Montrer avant de construire"],
      ]),
      matrix("Pivoter ou persévérer", "Progrès mesuré", "Signal client", [
        ["Ajuster", "Clients enthousiastes, chiffres faibles."],
        ["Persévérer", "Signal et progrès."],
        ["Pivoter", "Ni signal ni progrès."],
        ["Creuser", "Chiffres sans engouement : comprendre pourquoi."],
      ]),
    ]),
    ch("Module 4 : le business model", "Support, module 4", [
      vs("Deux canevas", ["Business Model Canvas", ["Partenaires, activités, ressources", "Relations clients", "Utile quand l’activité est connue"]], ["Lean Canvas (Ash Maurya)", ["Problème, solution", "Indicateurs clés, avantage injuste", "Utile dans l’incertitude"]]),
      pts("Activité : la bataille des canevas", ["Remplir un canevas par équipe.", "Désigner l’hypothèse la plus risquée.", "Essayer un autre pattern de revenus.", "Choisir le test de la semaine."]),
    ]),
    ch("Module 5 : la croissance", "Support, module 5", [
      flow("L’entonnoir AARRR", [
        ["Acquisition", "Ils vous trouvent."],
        ["Activation", "Première valeur."],
        ["Rétention", "Ils reviennent."],
        ["Recommandation", "Ils parlent de vous."],
        ["Revenu", "Ils paient."],
      ], "La croissance n’est pas un accident."),
      cards("Choisir un canal (Bullseye)", [
        ["Envisager", "Tous les canaux."],
        ["Tester", "Les plus prometteurs."],
        ["Concentrer", "Sur un seul."],
      ]),
    ]),
    ch("Module 6 : pitch et financement", "Support, module 6", [
      table("Le deck conseillé", ["Diapositive", "Objectif"], [
        ["Titre, problème, solution", "Faire comprendre"],
        ["Marché, produit, modèle", "Montrer le potentiel"],
        ["Traction, concurrence, stratégie", "Prouver"],
        ["Équipe, finances, demande", "Donner confiance"],
      ], "Douze diapositives au plus."),
      pts("Raconter et répondre", ["Une personne et son problème avant les chiffres.", "Questions fréquentes : traction, marché, concurrence, usage des fonds.", "Répondre avec des faits, et dire ce qu’on ne sait pas encore.", "Préparer le pitch court d’une minute."]),
      msg("Et ensuite ?", "En Tunisie, préparer la création de la société et le label Startup Act avec les espaces Écosystème et Conformité."),
      nums("Votre dossier de lancement", [["1", "problème validé"], ["1", "MVP testé"], ["1", "canevas"], ["1", "pitch"]]),
    ]),
  ],
};

export default deck;
