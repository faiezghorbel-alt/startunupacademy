// Deck written from the Green Business references (reading notes), summarised in our own words.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "green-business",
  title: "Green Business : entreprendre dans l’économie verte",
  subtitle: "Transformer un défi environnemental en entreprise viable, prouvée et capable de grandir : communauté, région, pays.",
  references: [
    "R. Farreny (coord.) et al., Create your green business! The Handbook for Green Entrepreneurs in the Mediterranean, SCP/RAC, SwitchMed, 2015.",
    "J.-C. Pic, C. Viala et K. Zinaï, Entreprendre dans le green business, Dunod, 2013.",
    "E. Koester, Green Entrepreneur Handbook, CRC Press ; R. Mintzer, Start Your Own Green Business, Entrepreneur Press.",
    "J. Estes, Smart Green, Wiley ; I. Worthington, Greening Business, Oxford University Press.",
    "G. Haar, The Great Transition to a Green and Circular Economy, Springer, 2024 ; C. Rego, M. R. Lucas et al. (dir.), Springer, 2024.",
    "Les entreprises citées sont décrites telles que le manuel SwitchMed les présentait en 2015.",
  ],
  chapters: [
    ch("L’opportunité verte", "Farreny et al. ; Pic, Viala et Zinaï ; Mintzer", [
      msg("D’abord une entreprise", "Une entreprise verte répond à un besoin du marché et, en même temps, à un défi environnemental."),
      cards("Trois dimensions qui se tiennent", [
        ["Économie", "Des clients, une marge, une trésorerie."],
        ["Environnement", "Des impacts réduits et mesurés sur tout le cycle de vie."],
        ["Société", "Emplois, santé, fournisseurs et communauté."],
      ], "Ce qui arrive à l’une touche les deux autres."),
      vs("Deux voies d’entrée", ["Partir d’un problème environnemental", ["Déchets, eau, énergie, pollution", "Trouver qui a une raison d’agir", "Construire l’activité autour"]], ["Écoconcevoir une offre", ["Produit ou service existant", "Réduire ses impacts à chaque étape", "Garder la performance attendue"]]),
      table("Lire son contexte avec PESTEL", ["Facteur", "Question verte"], [
        ["Politique", "Quelles priorités publiques et quels programmes ?"],
        ["Économie", "Prix de l’énergie, de l’eau, des matières ?"],
        ["Société", "Quelles attentes et quelles habitudes ?"],
        ["Technologie", "Quelles solutions deviennent accessibles ?"],
        ["Environnement", "Quelles ressources sont sous pression ?"],
        ["Loi", "Quelles obligations créent une demande ?"],
      ]),
      story("Eco Oleo, Tunisie : l’huile usagée devient carburant", "Melik Guellaty constate le volume de déchets non recyclés et crée Eco Oleo en 2006.", ["L’huile de friture rejetée pollue l’eau.", "Restaurants et hôtels doivent gérer ce déchet pour respecter la loi.", "Collecte, traitement, vente sous forme de biodiesel.", "Un service en plus : aider les clients à se conformer (loi, ISO 14001)."], "Un dommage à réduire, un client qui a une raison d’agir, un débouché pour la ressource."),
    ]),
    ch("L’écosystème : communauté, région, pays", "Farreny et al. ; Pic, Viala et Zinaï ; Haar", [
      table("Trois cercles d’acteurs", ["Cercle", "Qui", "Son rôle"], [
        ["Communauté", "Voisins, groupes, relais", "Tester, contribuer, recommander"],
        ["Région", "Filières, pépinières, universités, collectivités", "Approvisionner, accompagner"],
        ["Pays", "Loi, aides, acheteurs nationaux", "Autoriser, financer, acheter"],
        ["Au-delà", "Marchés et conventions internationales", "Exporter, se conformer"],
      ]),
      pts("La carte des parties prenantes", ["Équipe, clients, fournisseurs, partenaires, investisseurs.", "Pouvoirs publics, associations, médias, habitants.", "Pour chacun : ce qu’il donne et ce qu’il reçoit.", "Une colonne « reçoit » vide annonce une relation fragile.", "Choisir les trois relations vitales et prévoir une rencontre chacune."]),
      story("Collectun D3E, Tunisie : le réseau fait le produit", "Ines Temimi fonde en 2009 une entreprise de recyclage d’équipements électriques et électroniques.", ["Fournisseurs de déchets : administrations et entreprises qui renouvellent leur matériel.", "Acheteurs : recycleurs de métaux et plastiques, en Tunisie et à l’étranger.", "Cadre : réglementation des déchets et Convention de Bâle.", "Défi : sensibiliser et collecter les téléphones usagés."], "Dans une filière naissante, construire le réseau est une partie de l’offre."),
      msg("Une relation durable est un échange", "Donner et recevoir : sans intérêt partagé, un partenaire affiché sur une diapositive ne livre rien."),
    ]),
    ch("La promesse client", "Farreny et al. ; Koester ; Estes", [
      cards("Trois valeurs à articuler", [
        ["Client", "Prix, confort, santé, sécurité, temps, conformité."],
        ["Environnementale", "Ce qui est protégé ou évité, chez vous et chez le client."],
        ["Sociale", "Emplois, fournisseurs, communauté, générations futures."],
      ], "Le client achète d’abord ce qui change quelque chose pour lui."),
      vs("Parler « vert » utilement", ["Ce qui échoue", ["« Achetez, c’est pour la planète »", "Vocabulaire technique", "Culpabiliser le client"]], ["Ce qui aide", ["Un bénéfice vécu, dans ses mots", "Un chiffre vérifiable", "L’impact comme raison de plus"]]),
      story("O’Dassia Peintures, Maroc", "Abdessamad Jennane lance en 2007 des peintures à l’eau sans solvant sur un marché très concurrentiel.", ["Expliquer d’abord ce que « vert » change.", "Mettre en avant santé et sécurité : moins d’odeurs et d’allergènes.", "Temps de séchage réduit de 48 heures à 1 heure.", "Afficher aussi la performance : lavable, couleurs stables."], "Partir des soucis connus du client rend l’avantage environnemental concret."),
      msg("La volonté de payer se vérifie", "L’intérêt déclaré pour l’écologie ne prouve pas qu’un client paiera plus cher : testez le prix auprès d’un segment précis."),
    ]),
    ch("Écoconception et circularité", "Farreny et al. ; Haar ; Rego et Lucas", [
      flow("Cinq moments du cycle de vie", [
        ["Matières", "Origine, quantité, substitution."],
        ["Production", "Énergie, eau, chutes."],
        ["Distribution", "Emballage, masse, volume, trajets."],
        ["Usage", "Consommation, entretien, réparation."],
        ["Fin de vie", "Reprise, réemploi, recyclage."],
      ], "Agir d’abord sur le moment qui pèse le plus."),
      table("Hiérarchiser les stratégies", ["Rang", "Stratégie", "Exemple"], [
        ["1", "Refuser, repenser, réduire", "Supprimer un emballage inutile"],
        ["2", "Réutiliser, réparer, remettre à neuf", "Pièces détachées et atelier"],
        ["3", "Recycler", "Collecte et tri d’une matière"],
        ["4", "Valoriser en énergie", "En dernier recours"],
      ], "La meilleure boucle commence à la conception, pas à la poubelle."),
      vs("Cartographier la chaîne de valeur", ["Aujourd’hui (linéaire)", ["Extraire ou acheter", "Fabriquer", "Vendre", "Jeter"]], ["Visée (circulaire)", ["Matières secondaires", "Conception durable", "Vente ou service avec reprise", "Réemploi et boucle"]], "Dessinez les deux avant de promettre la boucle (démarche reprise de G. Haar)."),
      story("Dawayer, Égypte : du résidu de riz au mobilier", "Un studio de design crée un matériau à partir des résidus de la récolte du riz.", ["Un déchet agricole devient la matière première.", "Masse et volume réduits pour le transport.", "Produits conçus pour durer et être réparés.", "Valorisation prévue en fin de vie."], "L’écoconception peut réduire les coûts en même temps que les impacts."),
    ]),
    ch("Le modèle économique et le financement", "Mintzer ; Koester ; Pic, Viala et Zinaï", [
      cards("Des revenus possibles", [
        ["Vente", "Le produit ou la matière récupérée."],
        ["Abonnement", "Un service régulier, par exemple une collecte."],
        ["Location ou usage", "Le produit reste le vôtre : vous avez intérêt à sa durée."],
        ["Commission", "Mise en relation d’une filière."],
      ]),
      table("Le calcul qui protège", ["Élément", "Exemple fictif : collecte"], [
        ["Prix facturé", "25 DT par passage"],
        ["Coûts variables", "18 DT (transport, tri, sacs)"],
        ["Marge par passage", "7 DT"],
        ["Charges fixes", "2 100 DT par mois"],
        ["Seuil d’équilibre", "300 passages par mois"],
      ], "Marge négative : chaque vente de plus augmente la perte."),
      flow("Du besoin au financement", [
        ["Apport et proches", "Premiers tests."],
        ["Microcrédit, prêt", "Équipements amortissables."],
        ["Subvention", "Après vérification des conditions et du calendrier."],
        ["Investisseurs, participatif", "Quand le modèle est prouvé."],
      ], "Une aide non accordée n’est pas un revenu."),
      story("Vireo Car Wash, Maroc", "Hicham El Bayed et deux associés proposent en 2008 un lavage de voitures sans eau.", ["150 litres d’eau économisés par lavage.", "L’argument ne suffit pas à tous les clients.", "Ajout de prix bas et d’un espace d’attente pour familles.", "Développement par franchise."], "L’avantage environnemental s’inscrit dans une offre choisie aussi pour son prix et son confort."),
    ]),
    ch("Tester et mesurer", "Farreny et al. ; Estes", [
      table("Cinq hypothèses à valider", ["Hypothèse", "Test possible", "Signal"], [
        ["Le problème existe", "Observation, entretiens", "Des faits récents, chiffrés"],
        ["Les clients", "Segment précis", "Ils se reconnaissent"],
        ["Les parties prenantes", "Demande d’engagement", "Temps ou moyens promis"],
        ["La promesse", "Offre présentée", "Questions de prix"],
        ["Le modèle", "Précommandes, pilote", "Marge observée"],
      ]),
      vs("Deux familles d’indicateurs", ["Du projet", ["Ventes et marge", "Clients fidèles", "Trésorerie", "Délai de service"]], ["Environnementaux", ["Matières évitées ou valorisées", "Eau et énergie économisées", "Émissions estimées avec méthode", "Part réellement reprise en fin de vie"]]),
      story("Appy’s, Liban : des pommes invendues aux chips", "Marché local saturé, exportations en baisse : des agriculteurs jettent une partie de la récolte. Maya Moussallem et Rabih Khalifeh pensent au séchage.", ["Consulter agriculteurs et diététiciens avant d’investir.", "Essayer le concept avec une machine de déshydratation.", "Tester en supermarchés, salles de sport et écoles.", "Envisager ensuite d’autres marchés."], "De petits tests réduisent le risque d’un gros investissement."),
      pts("Penser climat et risques", ["Examiner ses impacts et les risques financiers des enjeux écologiques (double matérialité).", "Compter les émissions directes, l’énergie achetée et la chaîne de valeur (« scope 3 »).", "Mesurer peu, mais régulièrement et toujours de la même façon."]),
    ]),
    ch("Crédibilité : éviter le greenwashing", "Koester ; Worthington", [
      table("Les sept péchés du greenwashing", ["Péché", "Exemple"], [
        ["Compromis caché", "Un détail vert masque un impact plus grand"],
        ["Absence de preuve", "Aucune donnée ni certification"],
        ["Flou", "« Naturel », « éco » sans définition"],
        ["Faux label", "Un logo inventé"],
        ["Hors sujet", "Vanter l’absence d’un produit déjà interdit"],
        ["Moindre mal", "Le « vert » d’une catégorie nocive"],
        ["Mensonge", "Une affirmation simplement fausse"],
      ], "Typologie TerraChoice reprise dans le manuel de Koester."),
      pts("Publier une affirmation", ["Un chiffre, un périmètre, une date.", "Dire les limites.", "Citer la norme ou le label et ce qu’il couvre (ex. ISO 14001 : le management environnemental).", "Changer d’abord, communiquer ensuite."]),
      story("Biome Solar, Tunisie : qualité puis distribution", "Ahmed Ernez crée en 2007 un fabricant de chauffe-eau solaires, quand l’État encourage le solaire thermique.", ["Cible : les ménages, à informer et convaincre.", "Qualité attestée par un label européen (Solar Keymark).", "Un large réseau d’installateurs.", "Politique publique, label et réseau se renforcent."], "La qualité ouvre la porte ; la distribution fait le volume."),
    ]),
    ch("Grandir et durer", "Worthington ; Haar ; Rego et Lucas ; Koester", [
      matrix("Choisir sa trajectoire", "Impact environnemental", "Viabilité économique", [
        ["Rentable, peu d’impact", "Renforcer la preuve environnementale."],
        ["Rentable et utile", "Grandir avec des partenaires."],
        ["Ni l’un ni l’autre", "Arrêter ou pivoter."],
        ["Utile, non rentable", "Revoir prix, coûts, revenus complémentaires."],
      ]),
      msg("Être vert est-il rentable ?", "Les études donnent des résultats contrastés, même si les liens positifs dominent : tout dépend du secteur et de la capacité à capter la valeur créée."),
      pts("Protéger et améliorer", ["Brevet, marque ou secret : selon ce qui est difficile à copier.", "La chasse aux gaspillages du Lean rejoint les stratégies circulaires.", "Feuille de route : cibles, actions, responsables, suivi mensuel.", "Avant d’élargir, vérifier ressources, relais et règles dans une deuxième région."]),
      nums("Votre dossier vert", [["3", "cercles d’acteurs cartographiés"], ["5", "hypothèses testées avec un seuil"], ["1", "seuil d’équilibre calculé"], ["2", "familles d’indicateurs suivies"]], "Livrables proposés par StarTunUp."),
    ]),
  ],
};

export default deck;
