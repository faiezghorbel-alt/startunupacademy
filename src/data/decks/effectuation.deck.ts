// Deck written from Effectual Entrepreneurship (3rd ed.), summarised in our own words.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "effectuation",
  title: "Effectuation : entreprendre comme un expert",
  subtitle: "La logique d’action des entrepreneurs expérimentés : partir de ses moyens, limiter la perte, co-créer et exploiter l’imprévu.",
  references: [
    "Saras Sarasvathy et Glen B. Wheatley, Effectual Entrepreneurship, 3e édition, Routledge, 2025.",
    "Partie I (ch. 1-5) : mythes et réalités. Partie II (ch. 6-9) : la pensée des experts.",
    "Partie III (ch. 10-17) : les principes en action. Parties IV et V (ch. 18-23) : grandir et appliquer.",
  ],
  chapters: [
    ch("Casser les mythes", "Effectual Entrepreneurship, ch. 1-5", [
      vs("Le mythe et la réalité", ["Le récit habituel", ["Un visionnaire qui voit ce que les autres ne voient pas", "Une grande idée dès le premier jour", "Un business plan puis une levée de fonds", "Un saut total, tout ou rien"]], ["Ce que montrent les données", ["Des personnes ordinaires qui apprennent une méthode", "Une idée de départ souvent très différente du résultat", "La plupart des entreprises démarrent sans capital externe", "Une entrée progressive, à la mesure de ses risques"]]),
      cards("Cinq barrières à faire tomber", [
        ["« Je n’ai pas l’idée »", "Les idées sont abondantes. Il n’existe pas de bonne idée à l’avance, seulement des idées mises en œuvre ou non."],
        ["« Je n’ai pas d’argent »", "Démarrer sans capital force à vendre vite et à chercher des partenaires."],
        ["« C’est trop risqué »", "On choisit ce que l’on accepte de perdre, et on avance par petites étapes."],
        ["« Et si j’échoue ? »", "L’échec d’un essai n’est pas la fin : il renseigne la suite."],
        ["« Il faut tout quitter »", "On peut tremper un orteil : une soirée, un premier client, un prototype."],
        ["La vraie définition", "Entreprendre est une activité qui s’apprend, pas un trait de personnalité."],
      ]),
      flow("De l’idée à l’entreprise", [
        ["Idée", "Un point de départ ordinaire : une plainte, un savoir-faire, une rencontre."],
        ["Action", "On essaie auprès de vraies personnes, sans attendre la certitude."],
        ["Engagement", "Quelqu’un investit du temps, de l’argent ou des moyens."],
        ["Entreprise", "L’opportunité existe parce que des parties prenantes la construisent."],
      ], "Sans engagement, une idée reste une idée."),
      story("Nine Dragons : l’occasion dans les déchets", "En 1990, Yan Cheung démarre aux États-Unis avec 3 800 dollars et une observation simple : les Américains jettent beaucoup de papier, la Chine manque de carton d’emballage.", ["Elle collecte le papier à recycler avec son mari et une camionnette.", "Elle remplit des conteneurs qui repartaient vers la Chine.", "La trésorerie dégagée finance l’étape suivante.", "Cinq ans plus tard, elle crée Nine Dragons pour fabriquer elle-même le carton."], "Un flux que d’autres voyaient comme un déchet est devenu une industrie, étape après étape."),
      pts("Avant de sauter : quatre questions", ["Quel est le maximum que je peux perdre, et sur quelle durée ?", "Quel revenu minimal me faut-il pour vivre ?", "Que puis-je faire dès aujourd’hui, sans autorisation ni financement ?", "Que dois-je lâcher pour pouvoir faire le pas suivant ?"], "L’action passe avant l’analyse : le « grand saut » est en réalité une suite de petits pas."),
    ]),
    ch("Penser en expert face à l’incertitude", "Effectual Entrepreneurship, ch. 6-9", [
      cards("Trois situations de décision", [
        ["Risque", "Les résultats possibles et leurs probabilités sont connus : on calcule."],
        ["Incertitude mesurable", "Les résultats sont connus, pas les probabilités : on échantillonne et on estime."],
        ["Incertitude vraie", "Ni les résultats ni les probabilités : c’est le terrain de l’entrepreneur (Knight)."],
      ], "On ne gère pas un marché qui n’existe pas encore avec les outils d’un marché connu."),
      vs("Logique causale ou effectuale", ["Causale : prédire", ["Partir d’un but précis", "Étudier le marché puis choisir le meilleur plan", "Chercher les moyens nécessaires", "Protéger le plan contre les surprises"]], ["Effectuale : agir sur ce que l’on contrôle", ["Partir des moyens disponibles", "Laisser plusieurs buts possibles émerger", "Associer ceux qui s’engagent", "Se servir des surprises"]], "Les deux logiques sont utiles : l’effectuation domine au début, quand l’avenir est le moins prévisible."),
      matrix("Choisir sa stratégie", "Contrôle", "Prédiction", [
        ["Planifier", "Prédiction forte, peu de contrôle : analyser et se positionner."],
        ["Persévérer avec une vision", "Prédiction et contrôle forts : imposer un plan."],
        ["S’adapter", "Peu de prédiction, peu de contrôle : réagir vite."],
        ["Co-créer (effectuation)", "Peu de prédiction, contrôle fort : fabriquer l’avenir avec d’autres."],
      ]),
      vs("Découvrir ou créer une opportunité", ["Découvrir", ["L’opportunité existe déjà quelque part", "Il faut la chercher puis tracer le meilleur chemin", "Logique enseignée dans les écoles de gestion"]], ["Créer", ["Partir de ses moyens", "L’opportunité prend forme au fil des échanges", "« Si l’occasion ne frappe pas, construisez une porte »"]]),
      cards("Contrôler le contrôlable", [
        ["Prédire avec lucidité", "Prédire quand c’est utile, en sachant que ce n’est qu’une hypothèse."],
        ["Agir sur les leviers", "Travailler avec ce que l’on maîtrise : son temps, son réseau, son offre, ses engagements."],
        ["Contourner le reste", "Rester attentif à ce que l’on ne contrôle pas, sans s’y épuiser."],
        ["Élargir le cercle", "Chaque partenaire engagé agrandit la zone de contrôle."],
      ]),
      pts("La vision du monde de l’entrepreneur expert", ["Le monde est ouvert et encore en train de se faire.", "Les opportunités se créent autant qu’elles se découvrent.", "Les marchés sont fabriqués par des personnes, pas seulement trouvés.", "Les parties prenantes sont des co-créateurs, pas seulement des clients ou des concurrents.", "On travaille à réussir plutôt qu’à éviter à tout prix l’échec.", "L’entreprise est un outil pour créer de la nouveauté."]),
    ]),
    ch("Principe 1 : un tiens vaut mieux que deux tu l’auras", "Effectual Entrepreneurship, ch. 10-11", [
      msg("La question qui change", "Ne pas demander « comment réussir ? » mais « avec qui je suis, ce que je sais et qui je connais, que puis-je créer ? »"),
      table("Faire l’inventaire de ses moyens", ["Moyen", "Questions à se poser", "Exemple"], [
        ["Qui je suis", "Mes goûts, mes valeurs, mon histoire, ce qui me met en colère", "Passionnée de cuisine de mon gouvernorat"],
        ["Ce que je sais", "Études, métier, loisirs, erreurs passées", "Huit ans en contrôle qualité agroalimentaire"],
        ["Qui je connais", "Famille, collègues, anciens clients, voisins, réseaux", "Une coopérative de femmes, un imprimeur, un épicier"],
      ], "Ces moyens forment un avantage que personne ne peut copier à l’identique."),
      cards("Les moyens dictent aussi ce qu’on ne fait pas", [
        ["Se concentrer", "Garder les idées où l’on a un avantage réel."],
        ["Éviter les grands bonds", "Avancer par pas réalisables avec les ressources du moment."],
        ["Démarrer à peu de frais", "Vos moyens réduisent l’argent nécessaire au premier essai."],
        ["Additionner", "Les moyens des partenaires s’ajoutent aux vôtres et ouvrent de nouveaux buts."],
      ]),
      flow("Transformer des moyens en valeur", [
        ["Combiner", "Assembler deux moyens banals de façon nouvelle (Schumpeter)."],
        ["Retirer ou ajouter", "Simplifier une offre ou lui ajouter un élément décisif."],
        ["Déformer ou renforcer", "Changer l’échelle, l’usage ou le public."],
        ["Faire valider", "La combinaison vaut quelque chose quand quelqu’un s’engage."],
      ], "Il existe une infinité de combinaisons : les engagements trient les bonnes."),
      story("Des idées qui ont changé en route", "Beaucoup d’entreprises connues ne ressemblent pas à leur idée d’origine.", ["FedEx pensait d’abord livrer des pièces détachées.", "RealNetworks a commencé comme chaîne de télévision interactive.", "Les fondateurs ont modifié leur vision au fil des retours et des négociations."], "Gardez vos moyens et vos engagements ; laissez l’idée évoluer."),
    ]),
    ch("Principe 2 : la perte acceptable", "Effectual Entrepreneurship, ch. 12-13", [
      vs("Rendement attendu ou perte acceptable", ["Raisonnement habituel", ["Prévoir les ventes sur plusieurs années", "Calculer le rendement espéré", "Investir ce que le plan exige", "Si la prévision est fausse, la perte peut être lourde"]], ["Raisonnement effectual", ["Fixer d’abord ce que l’on peut perdre", "Choisir un essai qui tient dans cette limite", "Décider sur le risque de baisse, pas sur le gain rêvé", "L’échec reste survivable"]]),
      table("Ce que l’on met réellement en jeu", ["Ressource", "Question", "Limite à écrire"], [
        ["Argent", "Quelle somme puis-je perdre sans mettre les miens en difficulté ?", "Montant en dinars"],
        ["Temps", "Combien d’heures par semaine, pendant combien de mois ?", "Heures et date de revue"],
        ["Réputation", "Qu’est-ce que je risque auprès de mon réseau si je me trompe ?", "Ce que je ne promets pas"],
        ["Occasions", "À quoi est-ce que je renonce pendant cet essai ?", "Ce que je garde en parallèle"],
      ], "Écrivez la limite avant de commencer, pas quand l’argent est parti."),
      flow("Financer avec ce qui dort", [
        ["Ne pas acheter neuf", "Acheter d’occasion."],
        ["Plutôt louer", "Louer ce que l’on utiliserait peu."],
        ["Plutôt emprunter", "Demander à utiliser un local, une machine, un véhicule."],
        ["Récupérer", "Réutiliser ce qui est disponible et inutilisé."],
      ], "Règle reprise de S. Venkataraman : chercher la solution la moins coûteuse et la moins risquée."),
      cards("Le bootstrap protège le contrôle", [
        ["Vendre tôt", "Un paiement d’avance finance la production et prouve la demande."],
        ["Partager", "Locaux, équipements et logistique peuvent être mutualisés."],
        ["Choisir son capital", "Tout argent n’est pas égal : un engagement qui apporte la ressource vaut mieux que des fonds."],
        ["Garder la main", "Moins d’argent externe au début signifie plus de liberté de décision."],
      ]),
      msg("À retenir", "La décision n’est pas « le gain est-il assez grand ? » mais « la perte est-elle supportable pour apprendre ce que j’ai besoin d’apprendre ? »"),
    ]),
    ch("Principe 3 : le patchwork fou des partenariats", "Effectual Entrepreneurship, ch. 14-15", [
      vs("Puzzle ou patchwork", ["Puzzle (causal)", ["L’image finale est connue d’avance", "On cherche les pièces qui manquent", "Les partenaires sont ciblés selon le plan"]], ["Patchwork (effectual)", ["L’image se compose avec les morceaux apportés", "Chaque partenaire change le dessin", "Les partenaires se sélectionnent en s’engageant"]]),
      pts("Ce qu’apporte un partenaire", ["De nouveaux moyens : compétences, équipement, clients.", "De nouvelles idées et de nouveaux buts.", "Un partage du risque.", "Une preuve que l’opportunité intéresse quelqu’un d’autre."], "Sans engagement, vous n’avez pas un partenaire, seulement un partenaire potentiel."),
      table("L’échelle des demandes", ["Niveau", "Ce que l’on demande", "Ce que l’on apprend"], [
        ["Information", "Un avis, une expérience, une mise en relation", "Le problème est-il reconnu ?"],
        ["Temps", "Un essai, une démonstration, un retour détaillé", "La personne s’investit-elle ?"],
        ["Moyens", "Un local, une machine, un réseau de distribution", "Que devient possible avec ce moyen ?"],
        ["Argent", "Une précommande, un acompte, un apport", "La valeur est-elle prouvée ?"],
      ], "La demande effectuale n’est pas une vente : elle invite à construire ensemble."),
      flow("Réussir une demande", [
        ["Préparer", "Savoir ce que vous apportez et ce qui reste ouvert."],
        ["Demander", "Poser une question concrète, avec une échéance."],
        ["Écouter", "La contre-proposition est souvent plus riche que la demande."],
        ["Sceller", "Noter qui apporte quoi, et le premier geste de chacun."],
      ]),
      msg("L’adhésion vaut mieux que la vente", "Une transaction est agréable ; un engagement à co-construire l’idée est ce qui fait naître l’entreprise."),
    ]),
    ch("Principe 4 : la limonade et le pilote dans l’avion", "Effectual Entrepreneurship, ch. 16-17", [
      cards("Les surprises sont une matière première", [
        ["Mauvaise nouvelle", "Un fournisseur disparaît, une règle change, un client refuse : que rend-on possible ?"],
        ["Bonne nouvelle", "Un usage inattendu, une demande d’un autre secteur : faut-il la suivre ?"],
        ["Rencontre", "Une personne hors de votre cible apporte un moyen nouveau."],
        ["Observation", "Un détail du terrain contredit votre hypothèse : il vaut de l’or."],
      ]),
      flow("Tirer parti d’un imprévu", [
        ["Nommer", "Écrire ce qui s’est réellement passé."],
        ["Inventorier", "Quels moyens ai-je maintenant, qui me manquaient hier ?"],
        ["Recombiner", "Quels nouveaux buts cela ouvre-t-il ?"],
        ["Tester", "Un essai dans la limite de la perte acceptable."],
      ]),
      flow("Le cycle effectual complet", [
        ["Moyens", "Qui je suis, ce que je sais, qui je connais."],
        ["Que puis-je faire ?", "Des buts possibles, sans en figer un seul."],
        ["Interactions", "Parler à des personnes et demander."],
        ["Engagements", "Des parties prenantes apportent des moyens."],
        ["Nouveaux moyens", "Le cycle recommence, avec plus de ressources."],
        ["Nouveaux buts", "Les engagements précisent ce que l’on construit."],
      ], "Deux mouvements en parallèle : les moyens grandissent, les buts se resserrent."),
      story("ICEHOTEL : un marché créé en marchant", "Dans le nord de la Suède, personne ne savait à quoi ressemblerait le produit final ni s’il aurait de la valeur.", ["Des engagements mutuels entre l’initiateur, l’office du tourisme, des sculpteurs, la presse et des agences.", "Chaque acteur apporte un moyen et modifie le projet.", "La forme reste ouverte jusqu’au dernier moment."], "Le marché n’a pas été découvert : il est né des interactions."),
      msg("Le pilote dans l’avion", "L’avenir ne se devine pas seulement : une partie se fabrique par vos actions et celles de ceux qui vous rejoignent."),
    ]),
    ch("Grandir : parties prenantes, plan et culture", "Effectual Entrepreneurship, ch. 18-20", [
      table("Posséder n’est pas contrôler", ["Sujet", "Question à trancher", "Point d’attention"], [
        ["Risque", "Qui supporte la perte si cela échoue ?", "À aligner avec la part promise"],
        ["Contrôle", "Qui décide de quoi ?", "On peut contrôler sans posséder, et l’inverse"],
        ["Propriété", "À quoi donne droit la part détenue ?", "Ne pas distribuer des parts par défaut"],
        ["Liquidité", "Quand et comment sortir ?", "À prévoir dès l’entrée"],
      ], "L’esprit de l’accord compte autant que son texte."),
      pts("À quoi sert vraiment un business plan", ["Apprendre : mettre ses hypothèses au clair.", "Communiquer : donner aux partenaires de quoi s’engager.", "Gérer le risque : rendre visibles les pertes possibles.", "Passer à l’action : s’il n’aide pas à agir, il ne sert pas."], "« Les plans ne valent rien, mais planifier est essentiel » (D. Eisenhower)."),
      cards("Garder l’esprit entrepreneurial dans une grande organisation", [
        ["Sortir de la prédiction", "Ne pas exiger un retour chiffré d’un marché inconnu : borner la perte."],
        ["Assouplir la structure", "Petites équipes autonomes, partenaires internes engagés."],
        ["Revoir les processus", "Recruter, promouvoir et financer selon les apprentissages."],
        ["Ouvrir", "Partenariats, licences, investissement dans des startups."],
      ]),
    ]),
    ch("Appliquer : identité, technologie, impact", "Effectual Entrepreneurship, ch. 21-23", [
      flow("L’identité avant la marque", [
        ["Articuler", "Ce qui vous rend unique et donne envie de travailler avec vous."],
        ["Aligner", "Vérifier que vos actions disent la même chose."],
        ["Différencier", "Utiliser cette identité auprès des clients et partenaires."],
        ["Répéter", "L’identité se construit chaque jour, bien au-delà du logo."],
      ]),
      vs("La technologie : moyen ou piège ?", ["Comme moyen", ["On part de ce que la technique permet déjà", "On cherche des usages avec des partenaires", "On reste libre de changer d’application"]], ["Comme piège", ["La technologie devient le but", "On reste attaché à une solution alors que le marché change", "On confond performance technique et valeur client"]]),
      cards("Entreprendre pour le changement social", [
        ["Un choix de conception", "Lucratif ou non : c’est à vous de le décider, les principes restent les mêmes."],
        ["Fermer la boucle de valeur", "Des revenus durables réduisent la dépendance aux dons."],
        ["Avancer par petits pas", "De petits changements répétés peuvent produire de grands effets."],
      ]),
      nums("Votre tableau de bord effectual", [["3", "moyens inventoriés : qui je suis, ce que je sais, qui je connais"], ["1", "limite de perte écrite : argent et temps"], ["5", "demandes concrètes à envoyer cette semaine"], ["1", "surprise à exploiter lors de la revue"]], "Repères d’exercice proposés par StarTunUp pour passer à l’action."),
    ]),
  ],
};

export default deck;
