// Deck written from the Academy's original Design Thinking support (unsourced figures left out).
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "design-thinking",
  title: "Design Thinking : du besoin à la croissance",
  subtitle: "Comprendre les personnes, cadrer le problème, imaginer, prototyper, tester et mesurer l’innovation.",
  references: [
    "Support d’origine « Fondements du Design Thinking » de l’Académie StarTunUp.",
    "Auteurs cités par ce support : M. Lewrick (Design Thinking & métriques) ; J. Liedtka et T. Ogilvie (Designing for Growth) ; H. Simon, R. Buchanan, T. Brown (IDEO), d.school.",
  ],
  chapters: [
    ch("Comprendre la démarche", "Support d’origine, introduction", [
      cards("Trois piliers", [
        ["Empathie", "Comprendre les besoins exprimés et latents des personnes."],
        ["Invention", "Imaginer des possibilités avant de choisir."],
        ["Itération", "Apprendre en faisant, puis recommencer."],
      ]),
      table("D’où vient la démarche", ["Repère", "Apport"], [
        ["Herbert Simon (1969)", "Concevoir, c’est transformer une situation en une situation préférée"],
        ["Richard Buchanan", "Les problèmes « retors » et la pensée design"],
        ["IDEO, Tim Brown", "Le design centré sur l’humain au service de l’innovation"],
        ["Stanford d.school", "Une méthode enseignable et partagée"],
      ]),
      vs("Explorer et exploiter", ["Explorer", ["Découvrir et expérimenter", "Incertitude forte", "Apprendre vite"]], ["Exploiter", ["Optimiser ce qui marche", "Risque maîtrisé", "Performance et efficacité"]], "Une entreprise qui grandit doit faire les deux."),
      msg("Le point de rencontre", "La bonne innovation est à la fois désirable pour les personnes, faisable techniquement et viable économiquement."),
      pts("La collaboration", ["Des expériences et points de vue variés produisent plus d’idées.", "Rendre visible le travail : murs, schémas, prototypes.", "Voir le système : connexions, motifs, boucles."]),
    ]),
    ch("Phase 1 : comprendre", "Support d’origine, « Understand »", [
      pts("Ce qu’on veut obtenir", ["Un problème authentique et bien défini.", "Les besoins exprimés et latents.", "Le contexte, les acteurs et leurs contraintes."]),
      table("Mêler deux recherches", ["Méthode", "Ce qu’elle apporte", "Limite"], [
        ["Quantitative (enquêtes, analyses web)", "Combien, à quelle fréquence", "N’explique pas pourquoi"],
        ["Qualitative (entretiens, observation)", "Pourquoi et comment", "Petit nombre de personnes"],
      ]),
      cards("Observer", [
        ["Filature", "Suivre la personne dans son quotidien."],
        ["Enquête en contexte", "Questionner pendant qu’elle agit."],
        ["Mouche sur le mur", "Observer sans intervenir."],
        ["Observation participante", "Faire soi-même l’expérience."],
      ]),
      cards("Cadrer l’environnement", [
        ["Chaîne de valeur", "Activités, flux de valeur, points de perte."],
        ["Parties prenantes", "Internes et externes, leur influence."],
        ["PESTEL", "Politique, économie, société, technologie, environnement, loi."],
        ["Tendances", "Changements de comportements et de techniques."],
      ]),
      story("Kaiser Permanente : le travail infirmier", "Un réseau de santé veut améliorer l’expérience des soignants et des patients.", ["Observer les infirmiers pendant leurs services.", "Repérer les moments où l’information se perd.", "Prototyper de nouvelles façons de transmettre."], "La solution vient de l’observation du travail réel, pas d’une réunion."),
    ]),
    ch("Phase 2 : définir le point de vue", "Support d’origine, « Point of View »", [
      matrix("La carte d’empathie", "Explicite → implicite", "Intérieur → extérieur", [
        ["Dit", "Ses paroles, ses citations."],
        ["Pense", "Ses préoccupations non exprimées."],
        ["Fait", "Ses actions observées."],
        ["Ressent", "Ses émotions, peurs et envies."],
      ]),
      cards("Outils de synthèse", [
        ["Persona", "Profil, objectifs, frustrations."],
        ["Parcours client", "Étapes, points de contact, émotions."],
        ["Job à accomplir", "Le progrès que la personne cherche."],
        ["NABC", "Besoin, approche, bénéfice, concurrence."],
      ]),
      table("Écrire un énoncé de problème", ["Partie", "Exemple (fictif)"], [
        ["Utilisateur", "Les patients âgés d’un laboratoire"],
        ["a besoin de", "connaître leur heure de passage"],
        ["parce que", "l’attente debout les épuise"],
      ], "Ni trop large, ni une solution déguisée."),
      flow("Préparer l’idéation", [
        ["« Comment pourrions-nous… ? »", "Une question ouverte et précise."],
        ["Critères de réussite", "Qualitatifs et chiffrés."],
        ["Éléments critiques", "Ce qui doit absolument être vrai."],
        ["Cône de vision", "Probable, possible, souhaité."],
      ]),
    ]),
    ch("Phase 3 : imaginer", "Support d’origine, « Ideate »", [
      pts("Les règles du brainstorming", ["Reporter le jugement.", "Encourager les idées audacieuses.", "Construire sur les idées des autres.", "Viser la quantité.", "Une conversation à la fois, et rendre les idées visibles."]),
      cards("Techniques de créativité", [
        ["Brainwriting 6-3-5", "6 personnes, 3 idées, 5 minutes, puis on passe la feuille."],
        ["SCAMPER", "Substituer, combiner, adapter, modifier, autre usage, éliminer, renverser."],
        ["Analogies", "Comment un autre secteur résout-il cela ?"],
        ["Océan bleu", "Éliminer, réduire, augmenter, créer."],
      ]),
      matrix("Choisir les idées", "Faisabilité", "Impact", [
        ["Grands paris", "Fort impact, difficile."],
        ["À faire en premier", "Fort impact, faisable."],
        ["À écarter", "Faible impact, difficile."],
        ["Gains rapides", "Faisable, impact modeste."],
      ], "Après la divergence : vote par points puis matrice."),
      flow("Développer un concept", [
        ["Napkin pitch", "L’idée en une page : besoin, approche, bénéfice."],
        ["Storyboard", "L’usage raconté en images."],
        ["Contrainte", "Et si c’était gratuit, ou sans écran ?"],
        ["Scénario futur", "À quoi ressemblerait la journée demain ?"],
      ]),
    ]),
    ch("Phase 4 : prototyper", "Support d’origine, « Prototype »", [
      table("Du simple au complexe", ["Prototype", "Temps", "Sert à tester"], [
        ["Papier, croquis", "Minutes", "La compréhension"],
        ["Maquette cliquable", "Heures", "Le parcours"],
        ["Magicien d’Oz", "Jours", "La valeur sans construire"],
        ["Concierge", "Jours", "Le service rendu à la main"],
        ["Page d’annonce", "Jours", "La demande"],
      ]),
      cards("Cartographier le service", [
        ["Schéma de service", "Ce que voit le client et ce qui se passe en coulisses."],
        ["MVP", "Le minimum qui permet d’apprendre quelque chose de vrai."],
        ["Carte des hypothèses", "Désirabilité, faisabilité, viabilité."],
      ], "Prototyper pour apprendre : échouer tôt coûte peu."),
    ]),
    ch("Phase 5 : tester", "Support d’origine, « Test »", [
      matrix("La grille des retours", "Nature du retour", "Positif → à changer", [
        ["J’aime", "Ce qui marche."],
        ["Critiques", "Ce qui gêne."],
        ["Questions", "Ce qui reste flou."],
        ["Idées", "Ce qu’ils proposent."],
      ]),
      pts("Conduire un test", ["Donner une tâche, puis se taire et observer.", "Une erreur de l’utilisateur est une information sur la conception.", "« J’aime », « J’aimerais », « Je me demande ».", "Noter ce qu’on décide : garder, changer, abandonner."]),
      story("The Hartford, AARP, Mayo Clinic", "Le support d’origine illustre la démarche dans l’assurance, les finances des jeunes adultes et la santé.", ["Partir de l’expérience vécue des personnes.", "Tester des concepts simples avec elles.", "Faire de l’apprentissage une habitude d’organisation."], "La démarche s’institutionnalise quand les équipes testent en continu."),
    ]),
    ch("Designing for Growth : quatre questions", "Liedtka et Ogilvie, cités par le support", [
      table("Les quatre questions et dix outils", ["Question", "Outils"], [
        ["What is ? Qu’est-ce qui est ?", "Visualisation, parcours, chaîne de valeur, cartes mentales"],
        ["What if ? Et si ?", "Brainstorming, développement de concept"],
        ["What wows ? Qu’est-ce qui enthousiasme ?", "Test d’hypothèses, prototypage rapide"],
        ["What works ? Qu’est-ce qui marche ?", "Co-création client, lancement d’apprentissage"],
      ], "Pour les managers, faire pour l’innovation ce que la qualité totale a fait pour la qualité."),
      flow("Le lancement d’apprentissage", [
        ["Limiter", "Un périmètre et une durée."],
        ["Choisir", "Les hypothèses à vérifier."],
        ["Lancer", "Avec de vrais clients."],
        ["Décider", "Pivoter, persévérer, passer à l’échelle."],
      ]),
    ]),
    ch("Mesurer l’innovation", "Lewrick, cité par le support", [
      table("Quatre familles de métriques", ["Famille", "Rôle"], [
        ["Comptabilité de l’innovation", "Suivre les hypothèses et décisions"],
        ["North Star", "La valeur réellement reçue par le client"],
        ["Métriques minimales viables", "Ce qu’il faut pour apprendre maintenant"],
        ["Métriques de santé", "Ce qui ne doit pas se dégrader"],
      ], "La métrique suit la maturité : apprendre d’abord, optimiser ensuite."),
      vs("Écrire des OKR", ["Objectif", ["Qualitatif et inspirant", "« Moonshot » : ambition forte", "« Everest » : engagement à tenir"]], ["Résultats clés", ["Mesurables", "Deux à quatre par objectif", "Un responsable et une date"]]),
      pts("Données et responsabilité", ["Vérifier la qualité avant d’analyser.", "Une corrélation n’est pas une cause.", "Protéger les personnes : consentement et usage des données.", "L’IA peut aider à synthétiser, pas à remplacer l’observation."]),
      nums("Votre atelier de sortie", [["1", "énoncé de problème"], ["10", "idées avant de choisir"], ["1", "prototype testé avec 5 personnes"], ["1", "North Star"]], "Repères d’exercice proposés par StarTunUp."),
    ]),
  ],
};

export default deck;
