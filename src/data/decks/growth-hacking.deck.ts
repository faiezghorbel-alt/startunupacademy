// Deck written from the Academy's original Growth Hacking support (unsourced figures left out).
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "growth-hacking",
  title: "Growth Hacking : la croissance par l’expérimentation",
  subtitle: "Connaître son client, parcourir l’entonnoir AARRR et tester vite, sans manipuler.",
  references: [
    "Support d’origine « Formation Growth Hacking pour Startups » de l’Académie StarTunUp.",
    "Cadres cités par ce support : AARRR, Sprint de cinq jours, test des 40 % (Sean Ellis), modèle Hook (Nir Eyal), score ICE.",
  ],
  chapters: [
    ch("L’état d’esprit", "Support d’origine, introduction", [
      msg("Définition", "Des expériences rapides et mesurées, à l’intersection du produit, du marketing et des données, pour trouver ce qui fait grandir."),
      vs("Growth hacking et marketing classique", ["Marketing classique", ["Campagnes longues et budget", "Notoriété", "Service marketing seul"]], ["Growth hacking", ["Tests courts et peu coûteux", "Métriques d’entonnoir", "Produit, marketing et données ensemble"]]),
      cards("Trois types de techniques", [
        ["Chapeau blanc", "Transparentes, utiles à l’utilisateur."],
        ["Chapeau gris", "Zone limite : à évaluer avec prudence."],
        ["Chapeau noir", "Trompeuses ou interdites : à proscrire."],
      ], "Une croissance obtenue par tromperie se paie en confiance et en sanctions."),
      pts("Les prérequis", ["Un produit que des utilisateurs veulent.", "Des données fiables et des événements suivis.", "Une équipe qui décide vite et accepte d’avoir tort."]),
    ]),
    ch("Connaître son client et valider", "Support d’origine", [
      table("La persona", ["Rubrique", "Contenu"], [
        ["Démographie", "Âge, lieu, métier"],
        ["Motivations", "Ce qui la pousse à agir"],
        ["Freins", "Ce qui la retient"],
        ["Canaux", "Où elle s’informe et qui l’influence"],
      ], "Construite sur des entretiens, pas sur l’imagination."),
      flow("La méthode Sprint en cinq jours", [
        ["Lundi", "Comprendre et cibler."],
        ["Mardi", "Esquisser des solutions."],
        ["Mercredi", "Choisir et scénariser."],
        ["Jeudi", "Prototyper."],
        ["Vendredi", "Tester avec cinq personnes."],
      ]),
      msg("L’adéquation produit-marché", "Repère de Sean Ellis : au moins 40 % des utilisateurs interrogés seraient « très déçus » de perdre le produit."),
      story("Dropbox : le parrainage intégré au produit", "Le support cite l’offre d’espace gratuit pour chaque ami invité.", ["La récompense est le produit lui-même.", "Le parrain et l’ami y gagnent.", "Le partage est placé au bon moment de l’usage."], "Intégrer la croissance dans le produit plutôt que l’ajouter après."),
    ]),
    ch("Acquisition", "Support d’origine, « Deep Dive: Acquisition »", [
      vs("Attirer ou aller chercher", ["Inbound (attirer)", ["Contenus, SEO", "Réseaux sociaux, communauté", "Résultats lents mais cumulatifs"]], ["Outbound (prospecter)", ["E-mail et appels ciblés", "Publicité", "Résultats rapides, coût par contact"]]),
      cards("Les trois piliers du SEO", [
        ["Contenu et balises", "Répondre à des questions réelles avec des titres clairs."],
        ["Technique", "Site rapide, lisible par les moteurs, adapté au mobile."],
        ["Liens entrants", "Être cité par des sites pertinents."],
      ]),
      pts("Publicité payante sans gaspiller", ["Démarrer avec un petit budget et une hypothèse.", "Mesurer le retour sur la dépense publicitaire (ROAS).", "Exclure les mots qui attirent les mauvais visiteurs.", "Comparer toujours le coût d’un client à sa valeur."]),
    ]),
    ch("Activation et rétention", "Support d’origine", [
      cards("La page d’arrivée qui convertit", [
        ["Titre clair", "La promesse en une phrase et un sous-titre."],
        ["Preuve", "Témoignages vrais, démonstration."],
        ["Un seul appel", "Une action principale visible."],
        ["Peu de friction", "Formulaire court."],
      ]),
      flow("Le test A/B", [
        ["Hypothèse", "Changer X augmentera Y."],
        ["Variantes", "A contre B, une différence."],
        ["Durée", "Assez de visiteurs avant de conclure."],
        ["Décision", "Garder, rejeter, apprendre."],
      ]),
      flow("Le modèle Hook (Nir Eyal)", [
        ["Déclencheur", "Une notification ou une envie."],
        ["Action", "Simple à faire."],
        ["Récompense variable", "Utile et parfois surprenante."],
        ["Investissement", "Des données ou contenus qui font revenir."],
      ], "À utiliser pour des habitudes qui servent vraiment l’utilisateur."),
      pts("Garder les clients", ["Accueil progressif avec une liste de premières tâches.", "E-mails déclenchés par le comportement, sans spam.", "Communauté et entraide entre utilisateurs.", "Gamification au service d’un but réel."]),
    ]),
    ch("Recommandation et revenu", "Support d’origine", [
      table("La viralité", ["Indicateur", "Formule", "Lecture"], [
        ["Coefficient viral K", "Invitations par client × taux de conversion", "K supérieur à 1 : croissance auto-entretenue"],
        ["Délai du cycle", "Temps entre inscription et invitation", "Plus court, plus vite"],
      ]),
      cards("Bouche-à-oreille", [
        ["Raison de parler", "Une expérience qui mérite d’être racontée."],
        ["Moyen simple", "Partage en un geste."],
        ["Ambassadeurs", "Clients authentiques, pas de faux avis."],
      ]),
      table("Stratégies de revenu", ["Stratégie", "Principe"], [
        ["Freemium", "Gratuit utile, payant pour aller plus loin"],
        ["Abonnement", "Revenu récurrent"],
        ["Montée en gamme", "Une offre supérieure au bon moment"],
        ["Vente croisée", "Un complément pertinent"],
      ], "Le prix se teste comme le reste, et s’affiche clairement."),
    ]),
    ch("La machine à expériences", "Support d’origine", [
      flow("Le cycle", [
        ["Analyser", "Où fuit l’entonnoir ?"],
        ["Imaginer", "Des idées pour cette étape."],
        ["Prioriser", "Score ICE."],
        ["Tester", "Avec un seuil."],
        ["Partager", "Ce qu’on a appris."],
      ]),
      table("Le score ICE (1 à 10)", ["Critère", "Question"], [
        ["Impact", "Quel effet sur la métrique clé ?"],
        ["Confiance", "Quelles preuves ?"],
        ["Ease (facilité)", "Quel effort ?"],
      ], "Moyenne des trois notes, réévaluée régulièrement."),
      matrix("Choisir les indicateurs", "Actionnable", "Lié à la valeur", [
        ["Contexte", "Utile à comprendre."],
        ["North Star", "La valeur reçue et pilotable."],
        ["Vanité", "Cumuls qui flattent."],
        ["Leviers", "Taux d’étape à améliorer."],
      ]),
      cards("La boîte à outils", [
        ["Analyse", "Mesurer les événements et les cohortes."],
        ["E-mail et automatisation", "Envoyer au bon moment."],
        ["Publicité", "Acheter des tests d’audience."],
        ["IA", "Rédiger des variantes, à relire avant publication."],
      ]),
      nums("Votre feuille de route", [["1", "North Star"], ["3", "expériences notées ICE"], ["2 sem.", "durée d’un cycle"]], "Repères proposés par StarTunUp."),
    ]),
  ],
};

export default deck;
