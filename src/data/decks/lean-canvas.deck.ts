// Deck written from Running Lean (3rd ed.), summarised in our own words.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "lean-canvas",
  title: "Running Lean : du plan A au plan qui marche",
  subtitle: "Modéliser sur un Lean Canvas, stresser l’idée, puis valider par cycles de 90 jours avec de vrais clients.",
  references: [
    "Ash Maurya, Running Lean: Iterate from Plan A to a Plan That Works, 3e édition, O’Reilly, 2022.",
    "Partie I (ch. 1-5) : conception. Partie II (ch. 6-11) : validation. Partie III (ch. 12-15) : croissance.",
  ],
  chapters: [
    ch("Aimer le problème, pas la solution", "Running Lean, introduction et ch. 1", [
      msg("Le point de départ", "La première idée est rarement la bonne : le travail consiste à passer du plan A à un plan qui marche, avant d’épuiser ses moyens."),
      vs("Business plan ou Lean Canvas", ["Business plan", ["Des semaines de rédaction", "Un long document que peu lisent", "Des hypothèses présentées comme des faits", "Difficile à mettre à jour"]], ["Lean Canvas", ["Une page remplie en une vingtaine de minutes", "Se lit d’un coup d’œil", "Chaque case est une hypothèse à tester", "Se refait à chaque apprentissage"]]),
      table("Les neuf cases du Lean Canvas", ["Case", "La question", "Piège fréquent"], [
        ["Problème", "Quelles sont les 1 à 3 difficultés majeures ? Quelles alternatives aujourd’hui ?", "Décrire sa solution à l’envers"],
        ["Segments de clients", "Qui souffre, et qui sont les premiers adoptants ?", "« Tout le monde »"],
        ["Proposition de valeur unique", "Pourquoi êtes-vous différent et digne d’attention ?", "Un slogan vide"],
        ["Solution", "Le plus petit ensemble de réponses au problème", "La liste de toutes les fonctions"],
        ["Canaux", "Comment atteindre les clients ?", "Compter sur le bouche-à-oreille seul"],
        ["Revenus et coûts", "Quel prix, quelles dépenses ?", "Repousser le prix à plus tard"],
        ["Métriques clés", "Quels chiffres montrent que cela marche ?", "Compter les visites"],
        ["Avantage injuste", "Qu’est-ce qui ne se copie ni ne s’achète ?", "« Être les premiers »"],
      ]),
      pts("Comment remplir un premier canevas", ["D’une seule traite, sans viser la perfection.", "Il est permis de laisser une case vide : « je ne sais pas encore » est une information.", "Être concis : une page oblige à choisir.", "Penser au présent : ce que vous savez ou supposez aujourd’hui.", "Partir du client : un canevas par segment distinct."], "Si deux segments ont des problèmes et des alternatives différents, séparez les canevas."),
      vs("Quand diviser le canevas", ["Un seul canevas", ["Même problème", "Mêmes alternatives actuelles", "Même déclencheur d’achat"]], ["Deux canevas", ["Payeur et utilisateur aux motivations différentes", "Place de marché à deux côtés (à relier)", "Segments dont les alternatives divergent"]]),
    ]),
    ch("Tester la désirabilité", "Running Lean, ch. 2", [
      cards("Les clients « embauchent » des solutions", [
        ["Job à accomplir", "Le progrès que la personne veut réaliser dans une situation donnée."],
        ["Alternative existante", "Ce qu’elle fait aujourd’hui, y compris ne rien faire ou bricoler."],
        ["Déclencheur", "Mauvaise expérience, changement de situation ou découverte qui pousse à chercher."],
        ["Changement", "Vous devez provoquer l’abandon d’une habitude : la concurrence, c’est l’ancienne façon de faire."],
      ]),
      matrix("Les quatre forces du changement", "Aide le changement ↔ le freine", "Situation actuelle ↔ nouvelle solution", [
        ["Poussée", "La frustration avec l’existant qui pousse à chercher mieux."],
        ["Attraction", "La promesse de la nouvelle solution."],
        ["Inertie", "L’habitude qui retient dans l’ancienne façon."],
        ["Friction", "La peur et l’effort pour adopter le neuf."],
      ], "Le changement n’a lieu que si poussée + attraction dépassent inertie + friction."),
      msg("La promesse de mieux", "Une solution à peine meilleure perd toujours face à l’habitude : visez un « nettement mieux » sur ce qui compte au client."),
      pts("Questions pour éprouver la désirabilité", ["Le job est-il fréquent et assez douloureux ?", "Les alternatives actuelles laissent-elles un manque clair ?", "Quel déclencheur fait chercher une autre solution ?", "La promesse est-elle spécifique et mesurable ?", "Les premiers adoptants sont-ils plus motivés que la moyenne ?"]),
    ]),
    ch("Tester la viabilité", "Running Lean, ch. 3", [
      msg("L’objectif minimal de réussite", "Le plus petit résultat qui vous ferait juger le projet réussi dans trois ans. Sans lui, on ne peut pas dire si une idée vaut la peine."),
      pts("Estimation de Fermi, pas prévisions à cinq ans", ["Un calcul d’ordre de grandeur fait en quelques minutes.", "Raisonner en puissances de 10 plutôt qu’en trois chiffres précis.", "Partir du revenu visé et remonter vers le nombre de clients.", "Changer un prix ou un segment et refaire le calcul."], "Les prévisions détaillées donnent une fausse précision."),
      flow("Les cinq étapes de l’usine à clients", [
        ["Acquisition", "Un inconnu devient un prospect intéressé."],
        ["Activation", "Il vit une première expérience qui tient la promesse."],
        ["Rétention", "Il revient et continue d’utiliser."],
        ["Revenu", "Il paie."],
        ["Recommandation", "Il amène d’autres clients."],
      ], "La traction, c’est la vitesse à laquelle on capte de la valeur auprès des clients."),
      table("Remonter du revenu au nombre de clients", ["Étape du calcul", "Formule", "Exemple en dinars"], [
        ["Objectif annuel", "Choisi par le fondateur", "600 000 par an"],
        ["Revenu par client et par an", "Prix mensuel × 12", "50 × 12 = 600"],
        ["Clients actifs requis", "Objectif ÷ revenu par client", "600 000 ÷ 600 = 1 000"],
        ["Durée de vie (années)", "Hypothèse de rétention", "3 ans"],
        ["Nouveaux clients par an", "Clients actifs ÷ durée de vie", "1 000 ÷ 3 ≈ 333"],
      ], "Exemple chiffré fictif. Maurya conseille de tester dans l’ordre : revenu, rétention, acquisition, activation, recommandation."),
      nums("Vérifier la taille du marché", [["16 %", "part approximative des innovateurs et premiers adoptants (diffusion de Rogers)"], ["1", "segment de départ assez grand pour contenir vos clients actifs requis"], ["3", "leviers si le calcul ne passe pas : prix, segment, ambition"]]),
    ]),
    ch("Tester la faisabilité", "Running Lean, ch. 4", [
      msg("La question n’est pas « peut-on tout construire ? »", "C’est : pouvons-nous livrer assez de valeur, assez tôt, pour obtenir la traction de la prochaine étape ?"),
      flow("Une feuille de route de traction", [
        ["Problème-solution", "Prouver qu’un problème mérite d’être résolu et que des clients s’engagent."],
        ["Produit-marché", "Prouver que la valeur est livrée et répétée."],
        ["Passage à l’échelle", "Prouver qu’un moteur de croissance fonctionne."],
      ], "Multiplier la traction par dix à chaque étape, pas tout viser d’un coup."),
      table("Les trois risques à traiter dans l’ordre", ["Risque", "Question", "Comment le tester tôt"], [
        ["Désirabilité", "Le veulent-ils ?", "Entretiens de découverte, offre présentée"],
        ["Viabilité", "Paieront-ils assez ?", "Estimation de Fermi, précommandes"],
        ["Faisabilité", "Peut-on le livrer ?", "Service manuel, assemblage d’outils existants"],
      ]),
    ]),
    ch("Présenter son idée", "Running Lean, ch. 5", [
      cards("Trois publics, trois lectures", [
        ["Investisseurs", "Traction, taille du marché, équipe : un retour sur leur argent."],
        ["Clients", "Leur problème, leur progrès, le prix, la preuve."],
        ["Conseillers", "Les hypothèses les plus risquées et les décisions à prendre."],
      ], "Ne demandez pas « que pensez-vous de mon idée ? » : demandez de l’aide sur un risque précis."),
      table("Le pitch de modèle en dix diapositives", ["Bloc", "Ce qu’on raconte"], [
        ["Ouverture", "Ce qui a changé dans le monde, le problème, les alternatives"],
        ["Cœur", "Solution, démonstration, traction, modèle de revenus"],
        ["Clôture", "Marché, avantage, équipe, ce que vous demandez"],
      ], "Structure résumée ; adaptez-la à la conversation."),
      pts("La règle du 20/80", ["20 % du temps à présenter, 80 % à écouter.", "Des diapositives à l’écran et un document détaillé à laisser.", "Noter les objections : ce sont vos prochaines hypothèses à tester."]),
    ]),
    ch("Valider par cycles de 90 jours", "Running Lean, ch. 6-7", [
      flow("Modéliser, prioriser, tester", [
        ["Modéliser", "Mettre à jour canevas et estimation."],
        ["Prioriser", "Choisir la contrainte qui bloque la traction."],
        ["Tester", "Mener de petites expériences pour la lever."],
        ["Revoir", "Persévérer, pivoter ou mettre en pause."],
      ]),
      pts("Une équipe minimale viable", ["Des compétences pour comprendre, construire et vendre.", "Peu de personnes, mais capables de parler aux clients.", "Une revue hebdomadaire courte, une revue de cycle tous les 90 jours."]),
      table("Écrire une expérience falsifiable", ["Élément", "Contenu", "Exemple fictif"], [
        ["Action", "Ce que l’on fait", "Appeler 20 gérants de cafés"],
        ["Résultat attendu", "Chiffre observable", "5 acceptent un essai payant"],
        ["Délai", "Date de fin", "Deux semaines"],
        ["Décision", "Si atteint / sinon", "Construire l’essai / revoir le segment"],
      ], "Fixer le critère avant d’agir : le cerveau réinterprète facilement après coup."),
      pts("Les habitudes d’une bonne expérience", ["Déclarer le résultat attendu à l’avance.", "Ne changer qu’une chose à la fois quand c’est possible.", "Viser le signal utile, pas la rigueur d’un laboratoire.", "Agir vite : le temps est la ressource la plus rare.", "Noter ce qu’on pensait, ce qu’on a fait, ce qu’on a appris."]),
    ]),
    ch("Comprendre les clients et concevoir l’offre", "Running Lean, ch. 8-9", [
      flow("L’entretien de découverte (30 à 45 minutes)", [
        ["Accueil", "Dire que ce n’est pas une vente : on vient apprendre."],
        ["Ancrage", "Revenir à la dernière fois que le job a été fait, avec des détails."],
        ["Récit", "Qu’avez-vous fait ensuite ? Qu’avez-vous envisagé d’autre ?"],
        ["Résultat", "Qu’espériez-vous obtenir ? Comment saviez-vous que cela marchait ?"],
      ], "Comme un documentaire : on reconstitue une histoire vraie, sans présenter sa solution."),
      vs("Questions à poser et à éviter", ["Évitez", ["« Avez-vous ce problème ? »", "« Achèteriez-vous mon produit ? »", "« Combien paieriez-vous ? »", "« Que pensez-vous de mon idée ? »"]], ["Demandez", ["« Racontez-moi la dernière fois que… »", "« Qu’avez-vous essayé ? »", "« Pourquoi ce choix plutôt qu’un autre ? »", "« Que se serait-il passé si vous n’aviez rien fait ? »"]]),
      table("Cinq formes de produit minimum", ["Forme", "Principe", "Quand l’utiliser"], [
        ["Concierge", "Livrer le service à la main, puis automatiser", "Apprendre avant de coder"],
        ["Magicien d’Oz", "Assembler des outils existants derrière une façade", "Tester vite une promesse"],
        ["Pied dans la porte", "La plus petite valeur qui fait entrer chez le client", "Éviter le couteau suisse"],
        ["Démo", "Montrer une version crédible avant de construire", "Vendre et recueillir des engagements"],
        ["Précommande", "Faire payer avant de livrer", "Prouver la demande"],
      ]),
      cards("Les cinq P du produit minimum", [
        ["Problème", "Le plus petit ensemble qui provoque un changement."],
        ["Promesse", "Différente, précise et mesurable à court terme."],
        ["Prix", "Juste face aux alternatives et compatible avec le modèle."],
        ["Personnes", "Des premiers adoptants motivés et joignables."],
        ["Emballage", "La façon dont l’offre est présentée et livrée."],
      ]),
    ]),
    ch("L’offre irrésistible et la revue de cycle", "Running Lean, ch. 10-11", [
      flow("Le rendez-vous d’offre (30 minutes)", [
        ["Qualifier", "Comment faites-vous aujourd’hui ? Êtes-vous bien notre premier adoptant ?"],
        ["Cadrer", "L’ancienne façon n’a pas été conçue pour ce nouveau déclencheur."],
        ["Démontrer", "Montrer le chemin du problème au résultat."],
        ["Demander", "Un prix, une prochaine étape, une date."],
      ]),
      pts("Vendre avant de construire", ["Ne demandez pas au client ce qu’il veut payer : annoncez un prix et observez.", "Ne baissez pas trop la friction d’inscription : un petit effort trie les intéressés.", "Utilisez d’anciens prospects correspondant à vos critères.", "Testez plusieurs canaux pour obtenir les rendez-vous."]),
      flow("La revue de cycle de 90 jours", [
        ["Ce qu’on pensait", "Les hypothèses et l’objectif du cycle."],
        ["Ce qu’on a fait", "Les expériences menées."],
        ["Ce qu’on a appris", "Les chiffres et les récits."],
        ["La décision", "Persévérer, pivoter ou mettre en pause."],
      ]),
    ]),
    ch("Faire croître", "Running Lean, ch. 12-15", [
      pts("Avant le lancement", ["Un tableau de bord avec les cinq étapes de l’usine à clients.", "Pas de chiffres flatteurs : des mesures qui aident à décider.", "Des livraisons fréquentes et petites.", "Un moyen simple pour les clients de donner un retour."]),
      pts("Rendre les clients heureux", ["Fixer dès le départ les bonnes attentes.", "Aider le client à accomplir son job, pas à découvrir des fonctions.", "Accompagner le changement d’habitude avec les quatre forces.", "Récompenser et remercier ceux qui progressent."], "Le client heureux est celui qui progresse, pas celui qui utilise le plus de boutons."),
      cards("Les trois boucles de croissance", [
        ["Revenu", "Réinvestir une part du revenu dans la publicité, la vente ou le contenu."],
        ["Rétention", "Les contenus et données laissés par les clients attirent les suivants."],
        ["Recommandation", "Les clients en amènent d’autres."],
      ], "La croissance durable : de nouveaux clients viennent des actions des précédents."),
      story("La fusée de croissance", "Maurya compare le lancement à une fusée : une charge utile, des propulseurs d’appoint puis un moteur principal.", ["La charge utile, c’est le produit qui tient sa promesse.", "Les propulseurs sont des actions manuelles, non extensibles, pour les premiers clients.", "Le moteur principal est la boucle qui peut s’amplifier.", "Chaque moteur a un carburant : temps, argent, contenu, utilisateurs."], "Ajouter du carburant à un moteur inefficace ne fait pas aller plus loin."),
      msg("Aimez le problème", "Un modèle qui marche se construit en testant d’abord les risques les plus grands, cycle après cycle."),
    ]),
  ],
};

export default deck;
