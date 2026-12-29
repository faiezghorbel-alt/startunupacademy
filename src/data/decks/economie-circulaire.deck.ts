// Deck written from the circular economy references, summarised in our own words.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "economie-circulaire",
  title: "Économie circulaire : transformer son modèle",
  subtitle: "Des stratégies de boucle aux modèles d’affaires, aux réseaux et à la mesure : la feuille de route d’une entreprise circulaire.",
  references: [
    "E. Weenk et R. Henzen, Mastering the Circular Economy, Kogan Page, 2021.",
    "OCDE, Business Models for the Circular Economy, 2019.",
    "G. Haar, The Great Transition to a Green and Circular Economy, Springer ; C. Rego, M. R. Lucas et al. (dir.), Springer, 2024.",
    "I. D’Adamo (dir.), Adopting Circular Economy ; L. Ross, Innovative Business Models for Circular Economy.",
    "A. Jabłoński (dir.), Scalability and Sustainability of Business Models in Circular, Sharing and Networked Economies.",
    "B. Nogalski, A. Szpitter et al. (dir.), Networked Business Models in the Circular Economy ; S. S. Muthu (dir.), Circular Business Models in the Apparel Industry ; S. Della Torre, S. Cattaneo et al. (dir.), Regeneration of the Built Environment.",
  ],
  chapters: [
    ch("Pourquoi changer de modèle", "Weenk et Henzen ; OCDE", [
      vs("Linéaire ou circulaire", ["Linéaire", ["Extraire, fabriquer, jeter", "La valeur se détruit après l’usage", "Exposé aux prix et ruptures de matières"]], ["Circulaire", ["Conserver produits et matières en usage", "La valeur est retenue après l’usage", "Moins de matières vierges et de déchets"]]),
      msg("Décidé à la conception", "La plus grande part de l’impact environnemental d’un produit, de l’ordre de 80 %, se joue au moment de sa conception."),
      cards("La colline de la valeur", [
        ["Avant l’usage", "La valeur s’ajoute : extraction, fabrication, assemblage, vente."],
        ["Pendant l’usage", "Le sommet : garder le produit utile le plus longtemps possible."],
        ["Après l’usage", "Redescendre lentement : réemploi, remise à neuf, refabrication, recyclage."],
      ], "Plus on reste haut sur la colline, plus on conserve de valeur (Achterberg et al., repris par Weenk)."),
      vs("Deux cycles (diagramme papillon)", ["Cycle biologique", ["Matières biosourcées", "Retour à la terre : compost, méthanisation", "Éviter les contaminants"]], ["Cycle technique", ["Métaux, plastiques, équipements", "Réparer, réutiliser, refabriquer, recycler", "Boucles les plus courtes d’abord"]], "Collecter les deux flux séparément après usage."),
      cards("Trois mouvements sur les boucles", [
        ["Rétrécir", "Utiliser moins de matière et d’énergie par service rendu."],
        ["Ralentir", "Allonger la vie et l’usage des produits."],
        ["Fermer", "Ramener les matières dans un nouveau cycle."],
      ]),
    ]),
    ch("L’échelle des stratégies R", "Weenk et Henzen ; Haar", [
      table("De R0 aux boucles les plus longues", ["Niveau", "Stratégie", "Exemple"], [
        ["R0", "Refuser", "Supprimer une fonction ou un emballage inutile"],
        ["R1", "Réduire", "Moins de matière, mono-matériau, matière recyclée"],
        ["R2", "Revendre, réutiliser", "Seconde main, contenants consignés"],
        ["R3 à R7", "Réparer, remettre à neuf, refabriquer, réaffecter", "Atelier de réparation, pièces rénovées"],
        ["R8 et R9", "Recycler, récupérer l’énergie", "Dernières options"],
      ], "Commencer en haut de l’échelle : le recyclage n’est pas la première réponse."),
      pts("Concevoir pour la boucle", ["Choisir des matériaux identifiables et séparables.", "Préférer les assemblages démontables.", "Standardiser et modulariser les familles de produits.", "Prévoir pièces, documentation et reprise dès le départ.", "Penser les technologies émergentes, comme le solaire, circulaires dès la conception."]),
      story("FREITAG : des bâches devenues sacs", "La marque suisse fabrique des sacs à partir de bâches de camion usagées.", ["Un flux de matière usée devient la matière première.", "Chaque pièce est unique : la contrainte devient un argument de marque.", "L’approvisionnement et le nettoyage sont des activités clés."], "Un déchet peut devenir une identité, si sa collecte est maîtrisée."),
    ]),
    ch("Les cinq modèles d’affaires", "OCDE, Business Models for the Circular Economy", [
      table("Vue d’ensemble", ["Modèle", "Ce qu’il change", "Exemple type"], [
        ["Approvisionnement circulaire", "Intrants vierges remplacés par biosourcé, renouvelable ou récupéré", "Fils issus de filets de pêche (Aquafil)"],
        ["Récupération de ressources", "Les déchets deviennent des matières secondaires", "Recyclage d’huiles ou de métaux"],
        ["Prolongation de la durée de vie", "Ralentir le flux : durer, réparer, refabriquer", "Cat Reman, jeans réparables"],
        ["Partage", "Mieux utiliser des produits sous-utilisés", "Partage d’outils ou de véhicules"],
        ["Produit-service", "Vendre un service plutôt qu’un produit", "Éclairage à l’usage (Philips)"],
      ]),
      cards("Prolongation de la vie : quatre variantes", [
        ["Durée longue classique", "Un produit plus robuste, vendu plus cher."],
        ["Réparation", "Garder en service avec entretien et pièces."],
        ["Réemploi", "Revendre ou redistribuer."],
        ["Refabrication", "Remettre au niveau du neuf avec reprise des pièces usées."],
      ]),
      story("Cat Reman : refabriquer des composants", "Caterpillar reprend des pièces usées de ses engins pour les remettre à neuf.", ["La reprise est organisée avec les clients et les distributeurs.", "La pièce refabriquée retrouve les performances attendues.", "Le client gagne sur le coût ; le fabricant conserve la matière et la valeur."], "Sans système de retour, pas de refabrication."),
      vs("Produit-service : posséder ou utiliser", ["Vente classique", ["Le fabricant gagne à vendre plus", "La panne coûte au client"]], ["Produit-service", ["Le fabricant reste responsable", "Il gagne à concevoir durable et réparable", "Revenus réguliers, mais besoin de trésorerie"]]),
      msg("Des modèles anciens, des formes neuves", "Recycler, réparer et louer existent depuis longtemps ; la nouveauté vient de la diversité et des outils numériques."),
    ]),
    ch("Rentabilité, freins et effets rebond", "OCDE ; D’Adamo ; Ross", [
      pts("Ce qui freine le passage à l’échelle", ["Des matières vierges parfois moins chères que les secondaires.", "Des volumes et une qualité irréguliers en retour.", "Une logistique inverse à construire.", "Des règles et des habitudes d’achat pensées pour le neuf.", "Des parts de marché encore faibles dans plusieurs secteurs."]),
      msg("Attention à l’effet rebond", "Si l’économie réalisée nourrit une consommation supplémentaire, le gain environnemental peut s’effacer : mesurez l’effet total."),
      table("Les leviers de politique publique", ["Levier", "Effet sur le modèle"], [
        ["Prix des ressources et des déchets", "Rend les matières secondaires compétitives"],
        ["Responsabilité élargie du producteur", "Fait porter la fin de vie au fabricant"],
        ["Normes et écoconception", "Exige réparabilité et contenu recyclé"],
        ["Achats publics", "Crée une demande de départ"],
      ]),
      pts("Le canevas pour un modèle circulaire", ["Proposition de valeur : quel problème, quel bénéfice.", "Partenaires clés : ce que vous ne pouvez pas faire seul, dont la reprise.", "Activités clés : collecte, tri, réparation.", "Flux de retour : qui rapporte quoi, pourquoi et à quel coût."], "Le canevas classique, complété par la boucle retour (L. Ross)."),
    ]),
    ch("Collaborer en réseau", "Weenk et Henzen ; Nogalski et Szpitter ; Jabłoński", [
      cards("Quatre formes de collaboration", [
        ["Réseaux verticaux", "Tous les maillons de la chaîne, de la matière à la reprise."],
        ["Réseaux horizontaux", "Aussi des acteurs hors chaîne : savoir, pouvoirs publics."],
        ["Intersectoriel", "Le flux de l’un nourrit un autre secteur."],
        ["Écosystème local", "Voisins qui partagent déchets, énergie, eau."],
      ]),
      flow("Neuf étapes pour collaborer", [
        ["Reconnaître le besoin", "Ce que l’on ne fera pas seul."],
        ["Cartographier", "Les acteurs et les flux."],
        ["Partager une vision", "Un but commun."],
        ["Évaluer ses apports", "Ressources et compétences."],
        ["Former l’équipe", "Des rôles clairs."],
        ["Approcher et sélectionner", "Des partenaires compatibles."],
        ["Contractualiser", "Quantité, qualité, prix."],
        ["Démarrer", "Un pilote mesuré."],
      ], "Démarche résumée d’après Weenk et Henzen."),
      story("Kalundborg : la symbiose industrielle", "Au Danemark, des entreprises voisines échangent leurs sous-produits.", ["La chaleur, la vapeur, l’eau ou des matières d’un site servent à un autre.", "Les accords se sont construits progressivement, par intérêt économique.", "La proximité réduit les coûts de transport et de coordination."], "La boucle peut être collective : elle repose sur la confiance et des volumes réguliers."),
      pts("Modèles en réseau et passage à l’échelle", ["Le numérique relie ceux qui ont des ressources inutilisées et ceux qui en ont besoin.", "Une startup s’appuie sur l’écosystème pour les compétences qu’elle n’a pas.", "La croissance dépend de la capacité à répéter la boucle sans perdre en qualité.", "Durabilité économique et environnementale se vérifient ensemble."]),
    ]),
    ch("Deux secteurs à la loupe", "Muthu ; Della Torre et Cattaneo", [
      table("L’habillement circulaire", ["Levier", "Exemple d’action"], [
        ["Durabilité", "Coupes et tissus qui tiennent"],
        ["Réparation", "Service de réparation et tutoriels (Patagonia)"],
        ["Location et revente", "Allonger le nombre de ports"],
        ["Fin de vie", "Reprise et recyclage des fibres ; jeans en boucle (Mud Jeans)"],
      ]),
      cards("Le bâti : réutiliser avant de reconstruire", [
        ["Conserver", "Entretenir pour éviter la démolition."],
        ["Réaffecter", "Donner un nouvel usage à un bâtiment existant."],
        ["Démonter", "Récupérer des éléments réemployables."],
        ["Planifier", "Une maintenance préventive sur le long terme."],
      ]),
    ]),
    ch("Mesurer et piloter la transformation", "Weenk et Henzen ; Haar ; Rego et Lucas", [
      table("Indicateurs de circularité", ["Indicateur", "Ce qu’il suit"], [
        ["Part de matière recyclée ou renouvelable", "Les intrants"],
        ["Taux de reprise", "Ce qui revient réellement"],
        ["Durée de vie et taux de réparation", "Le ralentissement des flux"],
        ["MCI (Material Circularity Indicator)", "La circularité d’un produit"],
        ["CTI (Circular Transition Indicators, WBCSD)", "La trajectoire d’une entreprise"],
      ]),
      matrix("Prioriser ses chantiers", "Facilité de mise en œuvre", "Valeur créée", [
        ["Projets structurants", "Forte valeur, difficiles : planifier."],
        ["Gains rapides", "Forte valeur, faciles : démarrer."],
        ["À écarter", "Faible valeur, difficiles."],
        ["Opportunités", "Faciles, faible valeur : si elles aident l’élan."],
      ]),
      flow("Feuille de route", [
        ["Cartographier", "Chaîne linéaire actuelle et flux de déchets."],
        ["Choisir", "Une stratégie R et un modèle."],
        ["Piloter", "Un produit, un segment, un partenaire de reprise."],
        ["Mesurer", "Indicateurs et effet rebond."],
        ["Étendre", "Contrats, réseau, financement."],
      ]),
      nums("Votre dossier circulaire", [["1", "diagramme de la chaîne actuelle et visée"], ["1", "modèle OCDE choisi et chiffré"], ["3", "indicateurs suivis chaque mois"], ["1", "partenaire de la boucle retour engagé"]], "Livrables proposés par StarTunUp."),
      msg("À retenir", "Une entreprise circulaire conçoit la reprise avant de vendre : la boucle est un modèle d’affaires, pas un slogan."),
    ]),
  ],
};

export default deck;
