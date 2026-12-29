// Deck written from Scaling Lean (French edition), summarised in our own words.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "scaling-lean",
  title: "Scaling Lean : piloter la croissance par la traction",
  subtitle: "Définir ses progrès, hiérarchiser les pertes de temps et lever une contrainte à la fois.",
  references: [
    "Ash Maurya, Scaling Lean : maîtriser les indicateurs-clés de la croissance de votre start-up, Diateino, édition française 2017 (original 2016).",
    "Parties couvertes : définir les progrès (ch. 1-3), hiérarchiser les pertes de temps (ch. 4-6), réaliser une percée (ch. 7-8 et suite).",
  ],
  chapters: [
    ch("La traction est l’objectif", "Scaling Lean, ch. 1", [
      msg("La définition", "La traction est le rythme auquel des utilisateurs non payants deviennent des clients : la vitesse à laquelle l’entreprise capte de la valeur."),
      vs("Faux progrès et vrai progrès", ["Ce qui rassure à tort", ["Fonctions livrées", "Levée de fonds", "Visiteurs et téléchargements cumulés", "Heures travaillées"]], ["Ce qui mesure la traction", ["Clients créés par période", "Valeur reçue puis captée", "Rétention des cohortes récentes", "Contrainte levée"]]),
      flow("L’usine à clients", [
        ["Matière première", "Des visiteurs entrent."],
        ["Transformation", "Ils deviennent utilisateurs."],
        ["Produit fini", "Des clients heureux qui paient."],
        ["Inventaire", "Les utilisateurs non payants sont un investissement en attente."],
      ]),
      cards("Trois archétypes de modèle", [
        ["Direct", "L’utilisateur est le client : un café, un logiciel par abonnement."],
        ["Multifacettes", "Les utilisateurs ne paient pas ; d’autres paient pour eux."],
        ["Place de marché", "Deux côtés à réunir : acheteurs et vendeurs."],
      ], "Tout modèle se décrit avec ces trois formes : précisez qui est utilisateur et qui est client."),
      vs("Chercher ou exécuter un modèle", ["Recherche", ["Incertitude forte", "Apprendre vite", "Expériences courtes"]], ["Exécution", ["Modèle prouvé", "Optimiser et répéter", "Prévisions utiles"]], "Appliquer les outils de l’exécution à la phase de recherche donne des plans précis et faux."),
    ]),
    ch("Le test « à la louche »", "Scaling Lean, ch. 2", [
      msg("Penser comme Fermi", "Combien d’accordeurs de pianos à Chicago ? Des hypothèses grossières, enchaînées, donnent un ordre de grandeur utile en quelques minutes."),
      flow("Le test en trois temps", [
        ["Critère minimal de réussite", "Le résultat à trois ans qui rendrait le projet digne d’être mené."],
        ["Throughput client", "Le convertir en nombre de clients à créer par période."],
        ["Épreuve", "Ce rythme est-il réaliste avec vos prix, segment et canaux ?"],
      ]),
      table("Du revenu aux clients à créer (abonnement)", ["Donnée", "Formule", "Exemple fictif"], [
        ["Revenu annuel visé", "Critère minimal", "1 200 000 DT"],
        ["Revenu annuel par client", "Prix × périodes", "100 DT × 12 = 1 200 DT"],
        ["Clients actifs", "Objectif ÷ revenu par client", "1 000"],
        ["Durée de vie", "1 ÷ taux d’attrition annuel", "1 ÷ 0,5 = 2 ans"],
        ["Clients à créer par an", "Actifs ÷ durée de vie", "500, soit environ 10 par semaine"],
      ], "Penser « 10 clients par semaine » parle davantage qu’un chiffre d’affaires lointain."),
      pts("Si le calcul ne tient pas", ["Augmenter le prix ou le revenu par client.", "Changer de segment ou de premiers adoptants.", "Réduire l’ambition ou changer de modèle.", "Ne pas « corriger » le tableur en gonflant les conversions."]),
    ]),
    ch("Concevoir un modèle de traction", "Scaling Lean, ch. 3", [
      flow("Trois étapes, trois questions", [
        ["Problème-solution", "Avons-nous un problème qui mérite une solution ?"],
        ["Produit-marché", "Avons-nous construit quelque chose que les gens veulent ?"],
        ["Croissance", "Comment accélérer un moteur qui fonctionne ?"],
      ], "La reproductibilité vient avant la croissance."),
      cards("Une offre au stade problème-solution", [
        ["Proposition unique", "Le résultat promis, par exemple « trouver le bon poste en 60 jours »."],
        ["Démo", "Un récit qui mène du problème actuel à la vie avec la solution."],
        ["Tarif", "Un appel à l’action qui engage : lettre, acompte, abonnement."],
      ], "On vend l’offre avant le produit : la validation est beaucoup plus rapide."),
      table("La stratégie de multiplication par dix", ["Palier", "Objectif de traction", "Horizon indicatif"], [
        ["Problème-solution", "1 % du critère minimal (ordre de grandeur)", "Environ 8 semaines en moyenne observée"],
        ["Produit-marché", "10 % du critère minimal", "Quelques trimestres"],
        ["Croissance", "100 % : le critère minimal", "Trois ans au plus"],
      ], "Les repères de calendrier sont ceux de l’auteur : comparez-les à vos propres chiffres."),
      msg("L’effet « jour sans fin »", "Tant qu’un palier n’est pas reproductible, grandir revient à recommencer la même journée avec plus de dépenses."),
    ]),
    ch("Cartographier l’usine", "Scaling Lean, ch. 4", [
      table("Les métriques pirates", ["Étape", "Événement à définir", "Exemple : application de réservation"], [
        ["Acquisition", "Le moment où un inconnu s’intéresse", "Visite de la page d’un salon"],
        ["Activation", "La première valeur vécue", "Premier rendez-vous confirmé"],
        ["Rétention", "Le retour", "Deuxième réservation dans le mois"],
        ["Revenu", "Le paiement", "Abonnement du salon"],
        ["Recommandation", "Le client qui en amène un autre", "Invitation envoyée et utilisée"],
      ]),
      vs("La boucle des clients heureux", ["Entonnoir", ["On pense en étapes perdues", "La vente est la fin"]], ["Boucle", ["La valeur répétée ramène le client", "La satisfaction alimente recommandation et revenu"]]),
      cards("Trois moteurs de croissance", [
        ["Accrocheur (rétention)", "Plus le client reste, plus on crée et capte de valeur."],
        ["Payant", "On réinvestit le revenu en acquisition ; repère : valeur vie au moins 3 fois le coût d’acquisition."],
        ["Viral", "Les utilisateurs en amènent d’autres en utilisant le produit."],
      ], "Choisissez un moteur principal : optimiser les trois à la fois disperse."),
      pts("Macro d’abord, micro ensuite", ["Les macro-indicateurs donnent la santé de l’usine entière.", "Les micro-indicateurs n’ont de sens qu’à l’intérieur de l’étape qui bloque.", "Distinguer le Throughput (valeur captée) des volumes d’activité."]),
    ]),
    ch("Mesurer sans se mentir", "Scaling Lean, ch. 5", [
      vs("Vanité ou indicateur exploitable", ["Vanité", ["Total cumulé d’inscrits", "Pages vues", "Courbe qui ne peut que monter"]], ["Exploitable", ["Taux par cohorte", "Lien clair entre action et résultat", "Permet de décider quoi faire"]]),
      msg("La cohorte", "Suivre ensemble les clients arrivés à la même période : sans cela, les moyennes ramènent tout au même point et cachent les progrès."),
      table("Lire une rétention par cohorte", ["Semaine d’inscription", "Semaine 0", "Semaine 1", "Semaine 4"], [
        ["1er au 7 mars", "100 %", "35 %", "12 %"],
        ["8 au 14 mars", "100 %", "38 %", "15 %"],
        ["15 au 21 mars (après changement)", "100 %", "52 %", "27 %"],
      ], "Chiffres fictifs : seule la comparaison entre cohortes dit si le changement a agi."),
      pts("Établir un point de départ", ["Mesurer le Throughput actuel avant tout changement.", "Utiliser les mêmes définitions d’une période à l’autre.", "Se méfier des petits effectifs : les écarts y sont bruyants."]),
    ]),
    ch("Trouver la contrainte", "Scaling Lean, ch. 6", [
      msg("Le maillon le plus faible", "À un instant donné, une étape limite tout le système. L’améliorer fait avancer ; améliorer ailleurs ne change presque rien."),
      cards("Deux familles de contraintes", [
        ["Physiques", "Temps, capacité, argent, personnes : visibles."],
        ["Façon de penser", "Une croyance ancienne limite les solutions envisagées."],
        ["Façon de mesurer", "Des mesures de succès contradictoires poussent dans des sens opposés."],
        ["Habitudes", "« On a toujours fait ainsi » : la contrainte se cache derrière une règle."],
      ], "Beaucoup de contraintes physiques viennent d’une règle non questionnée."),
      flow("Les étapes de focalisation", [
        ["Identifier", "Quelle étape limite le Throughput ?"],
        ["Exploiter", "Tirer le maximum de l’existant avant d’ajouter."],
        ["Libérer", "Investir seulement si nécessaire pour lever la limite."],
        ["Recommencer", "Une nouvelle contrainte apparaît."],
      ]),
      story("Tester le marketing de contenu sans blog", "Une équipe veut essayer le contenu comme canal d’acquisition.", ["La liste évidente : nom, domaine, logo, blog, article, promotion.", "L’hypothèse risquée n’est testée qu’aux deux dernières étapes.", "Écrire en invité sur un blog suivi teste directement l’intérêt du public.", "Proposer d’abord le titre et le plan à l’hôte va encore plus vite."], "Chercher le chemin le plus court vers l’hypothèse la plus risquée."),
    ]),
    ch("Réaliser une percée", "Scaling Lean, ch. 7", [
      pts("Une méthode scientifique pour entrepreneurs", ["Une hypothèse peut être réfutée, jamais prouvée définitivement.", "Une seule expérience ne valide pas une stratégie, mais peut l’invalider.", "Les contraintes laissent de la place à l’innovation.", "Se méfier des biais : on voit ce qu’on espère."]),
      table("Le plan de validation sur une page", ["Côté", "Rubrique", "Contenu"], [
        ["Réalité actuelle", "Contexte", "Pourquoi ce sujet, maintenant ?"],
        ["Réalité actuelle", "Situation", "Métriques et contrainte mesurées"],
        ["Réalité actuelle", "Analyse", "Causes probables"],
        ["Réalité future", "Objectif", "Résultat mesurable sous 90 jours"],
        ["Réalité future", "Proposition", "Stratégies envisagées"],
        ["Réalité future", "Plan de suivi", "Expériences, dates, responsables"],
      ], "Découper le voyage en étapes de trois mois au maximum."),
      flow("De la stratégie à l’expérience", [
        ["Plusieurs stratégies", "Au moins trois façons de lever la contrainte."],
        ["Hypothèse risquée", "Laquelle ferait tout échouer ?"],
        ["Plus petit test", "Quel essai la met à l’épreuve cette semaine ?"],
        ["Verdict", "Poursuivre, doubler ou abandonner."],
      ]),
    ]),
    ch("Expérimenter efficacement", "Scaling Lean, ch. 8 et suite", [
      cards("Sept habitudes d’expérimentation", [
        ["Résultat annoncé", "Écrire l’attendu avant de lancer."],
        ["Petites stratégies", "Tester une ambition par un petit essai."],
        ["Raccourcir", "Emprunter le réseau, l’outil ou l’audience d’autrui."],
        ["Un essai à la fois", "Pour savoir ce qui a produit l’effet."],
        ["Délai court", "Une date de fin fixée d’avance."],
        ["Trace écrite", "Attendu, observé, appris, décision."],
        ["Partage", "Revoir en équipe pour corriger les biais."],
      ], "Formulation StarTunUp des habitudes d’expérimentation."),
      table("Communiquer ses progrès aux parties prenantes", ["Question", "Réponse attendue"], [
        ["Où en sommes-nous ?", "Throughput actuel et palier visé"],
        ["Qu’est-ce qui bloque ?", "La contrainte, avec sa mesure"],
        ["Qu’avons-nous essayé ?", "Expériences et résultats"],
        ["Que décidons-nous ?", "Poursuivre, changer de stratégie ou de modèle"],
      ]),
      nums("Votre revue hebdomadaire", [["1", "indicateur de traction suivi par cohorte"], ["1", "contrainte nommée"], ["1", "expérience en cours avec sa date"]], "Une règle d’exercice proposée par StarTunUp pour rester concentré."),
      msg("À retenir", "Mesurer la traction, trouver le maillon faible, tester vite : la croissance est une suite de contraintes levées."),
    ]),
  ],
};

export default deck;
