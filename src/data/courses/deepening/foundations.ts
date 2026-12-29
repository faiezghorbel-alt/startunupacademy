import { d, type DeepeningMap } from "./types";

// Effectuation, Lean Canvas, Scaling Lean, Business Model. Worked examples are fictitious.
export const foundations: DeepeningMap = {
  effectuation: {
    pilote: d(
      ["Écrivez la question qui vous bloque.", "Séparez ce qui se prévoit (risque) de ce qui ne se prévoit pas (incertitude).", "Listez ce que vous contrôlez dès aujourd’hui.", "Choisissez une action de moins d’une semaine qui élargit ce contrôle."],
      "Sonia veut vendre des repas en entreprise. Elle ne peut pas prévoir la demande annuelle, mais elle contrôle sa cuisine et dix contacts. Elle propose cinq repas d’essai vendredi : la réponse lui apprend plus qu’une étude de marché.",
      ["J’ai une action réalisable cette semaine.", "Elle ne dépend pas d’une prévision.", "Je sais ce que j’espère apprendre."],
    ),
    oiseau: d(
      ["Qui je suis : valeurs, goûts, traits.", "Ce que je sais : diplômes, métiers, savoir-faire informels.", "Qui je connais : proches, anciens collègues, voisins.", "Croisez deux cases pour imaginer trois projets."],
      "Mehdi sait réparer des vélos, aime la mécanique et connaît le gérant d’une auberge. Croisement : un service de réparation et de location pour les voyageurs, testé avec l’auberge.",
      ["Mes trois listes comptent au moins cinq éléments.", "Un projet part de moyens déjà disponibles.", "Une personne précise peut s’engager."],
    ),
    perte: d(
      ["Fixez l’argent que vous pouvez perdre sans mettre votre foyer en danger.", "Ajoutez le temps : heures par semaine et nombre de semaines.", "Nommez la réputation et les occasions engagées.", "Écrivez la date de bilan et la règle d’arrêt."],
      "Amine accepte de perdre 600 DT et 8 heures par semaine pendant 10 semaines. Au-delà, sans cinq clients payants, il change d’idée ou de client.",
      ["Mon plafond est écrit.", "Une date de bilan est fixée.", "J’ai cherché à louer ou emprunter avant d’acheter."],
    ),
    patchwork: d(
      ["Listez les personnes qui ont un intérêt à votre réussite.", "Présentez votre point de départ, pas un plan fermé.", "Demandez un engagement concret : temps, accès, commande.", "Acceptez de modifier le projet avec eux."],
      "Une coopérative propose à Sonia son local deux jours par semaine en échange d’un atelier cuisine. Le projet devient traiteur et formation.",
      ["J’ai demandé un engagement, pas un avis.", "Je sais ce que le partenaire reçoit.", "Le projet a évolué après la discussion."],
    ),
    limonade: d(
      ["Notez chaque surprise : refus, demande inattendue, incident.", "Demandez : que puis-je faire de cette situation nouvelle ?", "Testez la piste dans les limites de votre perte acceptable.", "Mettez à jour moyens et buts, puis recommencez."],
      "Un client demande à Mehdi d’entretenir toute la flotte de vélos d’une école. Il teste un contrat d’un mois avant d’investir dans un atelier.",
      ["Mes surprises sont consignées.", "Au moins une a donné lieu à un essai.", "Mon prochain cycle est défini."],
    ),
  },
  "lean-canvas": {
    canvas: d(
      ["Remplissez le canvas en 20 minutes, sans chercher la perfection.", "Faites un canvas par segment de clientèle très différent.", "Entourez les trois hypothèses les plus risquées.", "Datez la version et gardez l’ancienne."],
      "Pour une application d’entretien de jardins, Yasmine fait deux canvas : particuliers et syndics. Le second montre un payeur différent de l’utilisateur, donc un autre canal.",
      ["Payeur et utilisateur sont distingués.", "Les alternatives actuelles sont écrites.", "Je sais quelle case tester en premier."],
    ),
    probleme: d(
      ["Recrutez des personnes qui ont vécu le problème récemment.", "Demandez de raconter la dernière situation réelle.", "Notez déclencheur, alternative, dépense et frustration.", "Regroupez les récits et cherchez les motifs répétés."],
      "Après huit entretiens, Yasmine voit que le déclencheur est une plainte des résidents. Le budget existe déjà : un jardinier occasionnel payé sans suivi.",
      ["J’ai des faits, pas des intentions.", "Je connais l’alternative et son coût.", "Un motif revient chez plusieurs personnes."],
    ),
    viabilite: d(
      ["Fixez un objectif de revenu à trois ans.", "Divisez-le par la valeur annuelle d’un client.", "Vérifiez que ce nombre de clients existe et est atteignable.", "Comparez prix, coûts et capacité de livraison."],
      "Objectif : 100 000 DT par an. À 1 000 DT par syndic et par an, il faut 100 syndics actifs. S’il n’en existe que 60 dans la ville, il faut un autre prix, une autre zone ou un autre segment.",
      ["Mon calcul utilise des périodes cohérentes.", "L’hypothèse la plus fragile est nommée.", "Je peux livrer la première version."],
    ),
    offre: d(
      ["Écrivez la promesse de résultat.", "Préparez une démonstration courte.", "Demandez un engagement vérifiable avec une échéance.", "Notez les objections et améliorez l’offre."],
      "Yasmine propose un mois d’essai payant à 90 DT avec rapport photo hebdomadaire. Trois syndics sur sept signent ; les quatre refus citent le délai d’intervention.",
      ["L’engagement demandé est concret.", "Je dis clairement ce qui n’existe pas encore.", "Les refus ont été analysés."],
    ),
    cycle: d(
      ["Choisissez un objectif de traction pour 90 jours.", "Identifiez la contrainte du moment.", "Lancez des expériences de deux semaines avec un seuil.", "Tenez une revue et décidez : poursuivre, pivoter, arrêter."],
      "Objectif : 10 syndics actifs en 90 jours. Contrainte : la prise de rendez-vous. Expérience : démonstration sur place ; seuil : 4 essais sur 10 visites.",
      ["Chaque expérience a un seuil et une date.", "La revue est planifiée.", "La décision est écrite."],
    ),
  },
  "scaling-lean": {
    traction: d(
      ["Choisissez l’action qui crée de la valeur monétisable.", "Fixez un critère minimal de réussite daté.", "Traduisez-le en clients nécessaires par mois.", "Suivez le débit chaque semaine."],
      "Une box de produits du terroir vise 5 000 DT de débit mensuel. Avec 25 DT de débit par abonné, il faut 200 abonnés actifs, et remplacer ceux qui partent.",
      ["Ma traction repose sur une action client.", "Le critère a une date.", "Le nombre de clients nécessaires est calculé."],
    ),
    usine: d(
      ["Dessinez les cinq étapes avec un comportement observable chacune.", "Mettez le volume entrant et sortant de chaque étape.", "Repérez les attentes et les retours en arrière.", "Définissez précisément l’activation."],
      "Sur 1 000 visiteurs, 120 commandent une box, 80 la reçoivent à temps et 45 recommandent le mois suivant. La rupture se situe après la première livraison.",
      ["Chaque étape est observable.", "Les volumes sont chiffrés.", "Le rythme naturel d’usage est pris en compte."],
    ),
    cohortes: d(
      ["Choisissez l’événement de départ (première commande).", "Regroupez par mois d’arrivée ou par canal.", "Mesurez au même âge : 30, 60, 90 jours.", "Comparez les cohortes avant et après un changement."],
      "La cohorte de mars revient à 45 % au deuxième mois, celle d’avril après la nouvelle boîte à 58 %. Le total d’abonnés seul n’aurait rien montré.",
      ["Les fenêtres sont identiques.", "Le dénominateur est fixe.", "La taille des groupes est indiquée."],
    ),
    contrainte: d(
      ["Comparez chaque étape à l’objectif.", "Cherchez la cause avec des clients, pas seulement des chiffres.", "Exploitez d’abord les moyens existants.", "Libérez la contrainte, puis recommencez."],
      "La rétention bloque la croissance : les abonnés reçoivent trop de produits identiques. Faire tourner les recettes coûte peu ; la publicité attendra.",
      ["Une seule contrainte est retenue.", "Sa cause est vérifiée.", "Les autres chantiers sont suspendus."],
    ),
    sprint: d(
      ["Écrivez hypothèse, action, mesure, seuil et durée.", "Chacun propose seul, puis l’équipe trie.", "Testez les meilleures propositions à petite échelle.", "Notez la décision et la leçon."],
      "Hypothèse : laisser choisir un produit augmente le retour. Test sur 40 abonnés pendant un cycle ; seuil : +10 points. Résultat +6 : l’idée est retravaillée, pas généralisée.",
      ["Le seuil était fixé avant.", "La conclusion ne dépasse pas les données.", "La prochaine action découle du résultat."],
    ),
  },
  "business-model": {
    logique: d(
      ["Décrivez qui vous servez et ce que vous lui apportez.", "Ajoutez comment vous le livrez.", "Montrez comment l’argent entre et sort.", "Vérifiez que chaque élément soutient les autres."],
      "Une salle de sport sur abonnement découvre que sa promesse « coaching personnalisé » ne tient pas avec un coach pour 200 membres : la logique se casse entre promesse et ressources.",
      ["Les quatre questions ont une réponse.", "Aucune contradiction évidente.", "Un tiers comprend le schéma en deux minutes."],
    ),
    client: d(
      ["Formulez la tâche : « quand…, je veux…, pour… ».", "Listez douleurs et gains attendus.", "Reliez chaque élément de l’offre à l’un d’eux.", "Vérifiez avec des clients."],
      "« Quand je termine tard, je veux un dîner sain sans cuisiner. » La concurrence n’est pas seulement un autre traiteur : c’est le sandwich du coin.",
      ["La tâche n’est pas une fonction produit.", "Les alternatives sont listées.", "Chaque service répond à une douleur ou un gain."],
    ),
    rentabilite: d(
      ["Fixez le prix et le coût variable par vente.", "Calculez la marge unitaire.", "Divisez les charges fixes par cette marge.", "Comparez le seuil aux ventes réalistes et à vos ressources."],
      "Prix 40 DT, coût 24 DT : marge 16 DT. Avec 3 200 DT de charges fixes, le seuil est de 200 ventes par mois. Si la capacité est de 150, le modèle doit changer.",
      ["Le seuil est calculé.", "La capacité le permet.", "La trésorerie couvre le démarrage."],
    ),
    patterns: d(
      ["Listez les modèles de votre secteur.", "Empruntez un modèle d’un autre secteur.", "Combinez-le avec votre proposition de valeur.", "Identifiez ce qu’il change dans les coûts et les revenus."],
      "Un loueur d’outils applique l’abonnement : pour 30 DT par mois, deux outils au choix. Il doit désormais gérer retours, entretien et stock.",
      ["Le mécanisme est compris, pas seulement le nom.", "Les conséquences opérationnelles sont listées.", "Un test est prévu."],
    ),
    tester: d(
      ["Listez les hypothèses de chaque bloc.", "Classez par importance et manque de preuve.", "Choisissez le test le moins coûteux.", "Décidez avec un seuil fixé à l’avance."],
      "Avant d’acheter un four professionnel, une pâtissière prend des précommandes pendant trois semaines. Seuil : 60 commandes payées. Elle en reçoit 72.",
      ["L’hypothèse la plus critique est testée d’abord.", "Le test demande un engagement réel.", "La décision est datée."],
    ),
    transformer: d(
      ["Repérez qui n’est pas servi ou trop servi.", "Évaluez la menace et l’occasion d’un nouveau modèle.", "Décidez d’une unité séparée ou intégrée.", "Fixez des mesures propres au nouveau modèle."],
      "Une imprimerie voit les petites commandes partir en ligne. Elle crée un service en ligne à part, avec ses prix et ses délais, sans toucher à l’atelier des grands comptes.",
      ["Les conflits avec l’activité actuelle sont nommés.", "Le nouveau modèle a ses indicateurs.", "La direction le soutient."],
    ),
    durable: d(
      ["Cartographiez les impacts sur tout le cycle.", "Choisissez un levier économique lié à un impact.", "Mesurez les trois valeurs : économique, sociale, environnementale.", "Publiez les limites."],
      "Un service de vaisselle réutilisable pour cantines suit les coûts de lavage, les emplois créés et les emballages évités, et mesure l’eau consommée.",
      ["La durabilité est dans le modèle, pas à côté.", "Trois indicateurs sont suivis.", "Les effets indirects sont examinés."],
    ),
  },
};
