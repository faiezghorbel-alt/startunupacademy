// Deck written from the six Business Model references, summarised in our own words.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "business-model",
  title: "Business Model : concevoir, innover, durer",
  subtitle: "Comment une entreprise crée, livre et capte de la valeur, comment réinventer son modèle et le rendre durable.",
  references: [
    "O. Gassmann, K. Frankenberger et M. Choudury, The Business Model Navigator, FT Publishing.",
    "HBR’s 10 Must Reads on Business Model Innovation, Harvard Business Review Press.",
    "C. Markides, Business Model Innovation, Cambridge University Press.",
    "C. Velu, Business Model Innovation, Cambridge University Press.",
    "D. Young et M. Reeves (dir.), Sustainable Business Model Innovation (BCG Henderson Institute), De Gruyter.",
    "F. Lüdeke-Freund et al., The Sustainable Business Model Pattern Taxonomy.",
  ],
  chapters: [
    ch("Comprendre un business model", "Gassmann ; Magretta (HBR)", [
      msg("La leçon des géants disparus", "De grandes entreprises aux excellents produits ont décliné faute d’avoir ajusté leur modèle à un environnement qui changeait."),
      table("Le triangle magique : quatre questions", ["Dimension", "Question", "Ce qu’on décrit"], [
        ["Qui ?", "Qui est le client ?", "Segments, utilisateurs, payeurs"],
        ["Quoi ?", "Que lui offre-t-on ?", "La proposition de valeur"],
        ["Comment ?", "Comment le produit-on ?", "Activités, ressources, partenaires"],
        ["Pourquoi ?", "Pourquoi est-ce rentable ?", "Coûts et mécanisme de revenus"],
      ], "Déplacer un sommet oblige à revoir les autres."),
      vs("Les deux épreuves de Magretta", ["Le test du récit", ["L’histoire a-t-elle un sens ?", "Qui est le client, qu’apprécie-t-il ?", "Pourquoi les acteurs y ont-ils intérêt ?"]], ["Le test des chiffres", ["Le compte de résultat tient-il ?", "Le client paiera-t-il assez ?", "Exemple : des épiciers en ligne aux marges trop faibles"]]),
      vs("Modèle, stratégie et tactique", ["Business model", ["La logique par laquelle on crée et capte de la valeur", "La « machine » que l’on construit"]], ["Stratégie et tactique", ["La stratégie choisit la position et parfois le modèle", "La tactique agit à l’intérieur du modèle choisi", "Une domination par les coûts peut garder le modèle ; une différenciation forte peut l’exiger neuf"]]),
    ]),
    ch("Les quatre blocs interdépendants", "Johnson, Christensen et Kagermann (HBR)", [
      cards("Les quatre blocs", [
        ["Proposition de valeur client", "Aider à accomplir un « job » important : le bloc décisif."],
        ["Formule de profit", "Revenus, structure de coûts, marge et vitesse de rotation."],
        ["Ressources clés", "Personnes, technologie, équipements, partenaires, marque."],
        ["Processus clés", "Règles, routines, indicateurs qui permettent de répéter."],
      ]),
      pts("Quand la proposition de valeur est-elle forte ?", ["Le job est important pour le client.", "Les solutions actuelles satisfont peu.", "La vôtre fait nettement mieux le travail que les alternatives.", "Et, bien sûr, à un prix accessible.", "Le potentiel est maximal quand les alternatives n’ont pas été conçues pour le vrai job."]),
      flow("Travailler à rebours depuis le prix", [
        ["Prix requis", "Quel prix pour tenir la promesse ?"],
        ["Marge et coûts", "Quels coûts variables et quelle marge brute ?"],
        ["Volume", "Quelle échelle pour atteindre le profit ?"],
        ["Vitesse", "À quelle vitesse tourner stocks et actifs ?"],
      ], "La formule de profit n’est qu’une partie du modèle."),
      table("Exemple : un service de repas au bureau (fictif)", ["Élément", "Valeur"], [
        ["Prix d’un repas", "12 DT"],
        ["Coût variable par repas", "7 DT"],
        ["Marge sur coût variable", "5 DT"],
        ["Charges fixes mensuelles", "4 500 DT"],
        ["Seuil d’équilibre", "4 500 ÷ 5 = 900 repas par mois"],
      ], "Seuil = charges fixes ÷ (prix − coût variable)."),
    ]),
    ch("Innover avec des modèles types", "Business Model Navigator (Gassmann et al.)", [
      msg("Recombiner plutôt qu’inventer", "La grande majorité des innovations de modèle réassemblent des schémas déjà connus : on imite de façon créative parmi plus de 55 patterns."),
      table("Exemples de patterns", ["Pattern", "Mécanisme", "Exemple connu"], [
        ["Abonnement", "Payer régulièrement pour un accès", "Logiciels et médias par abonnement"],
        ["Rasoir et lames", "Base bon marché, consommables rentables", "Capsules Nespresso"],
        ["Gestion de flotte", "Vendre l’usage d’un parc d’outils", "Hilti"],
        ["Freemium", "Gratuit pour beaucoup, payant pour certains", "Services en ligne"],
        ["Place de marché", "Mettre en relation et prendre une commission", "Plateformes de réservation"],
        ["Longue traîne", "Vendre beaucoup de références à faible volume", "Commerce en ligne"],
      ]),
      flow("La démarche d’innovation", [
        ["Initiation", "Analyser l’écosystème : acteurs, tendances, technologies."],
        ["Idéation", "Confronter son modèle aux patterns."],
        ["Intégration", "Assurer la cohérence interne et externe."],
        ["Mise en œuvre", "Tester, apprendre, conduire le changement."],
      ]),
      flow("Le cycle de test", [
        ["Concept", "Décrire le modèle envisagé."],
        ["Hypothèses", "Ce qui doit être vrai."],
        ["Format", "Entretien, prototype, précommande."],
        ["Exécution", "Mener le test avec un seuil."],
        ["Mise à jour", "Réviser le concept."],
      ]),
      pts("Les deux questions qui comptent au test", ["Y a-t-il assez de clients pour ce nouveau modèle ?", "La valeur est-elle assez forte pour qu’ils paient ? À quel prix ?", "Sinon, qui d’autre pourrait payer pour ce produit ou service ?", "La conduite du changement est un facteur de succès majeur."]),
    ]),
    ch("Les chemins de l’innovation", "Girotra et Netessine ; Kavadias, Ladas et Loch (HBR)", [
      table("Quatre leviers de décision", ["Levier", "Question", "Exemple d’action"], [
        ["Quoi", "Quelle offre et quelle gamme ?", "Concentrer ou mutualiser les risques de demande"],
        ["Quand", "À quel moment décider ?", "Retarder une décision, la découper, changer l’ordre"],
        ["Qui", "Qui décide ?", "Le mieux informé, ou celui qui supporte la conséquence"],
        ["Pourquoi", "Avec quelles incitations ?", "Aligner les intérêts par le partage de revenus"],
      ], "D’après le cadre des « quatre chemins »."),
      cards("Six caractéristiques des modèles transformateurs", [
        ["Personnalisation", "Une offre mieux ajustée à chaque client."],
        ["Boucle fermée", "Les produits usés sont récupérés et réutilisés."],
        ["Partage d’actifs", "Mieux utiliser des équipements sous-employés."],
        ["Paiement à l’usage", "Le client paie ce qu’il consomme."],
        ["Écosystème collaboratif", "Partenaires et fournisseurs co-créent."],
        ["Organisation agile", "Elle s’adapte vite à la demande."],
      ], "Aucune entreprise ne les réunit toutes ; en cumuler plusieurs augmente les chances."),
      vs("Pipeline ou plateforme", ["Pipeline", ["Chaîne linéaire de la conception à la vente", "Contrôle des ressources", "Valeur créée en interne"]], ["Plateforme", ["Met en relation producteurs et consommateurs", "Orchestre des ressources externes", "Effets de réseau côté demande"]], "D’après Van Alstyne, Parker et Choudary."),
      pts("Autres idées fortes du recueil", ["La démarche lean start-up remplace le plan figé par des tests (S. Blank).", "Un produit peut cacher une plateforme (Hagiu et Altman).", "Face au gratuit, il faut repenser d’où vient le revenu.", "Servir les plus modestes exige des modèles conçus pour eux (Yunus et al.)."]),
    ]),
    ch("Répondre à la disruption et gérer deux modèles", "Markides ; Casadesus-Masanell et Tarziján", [
      msg("Définir l’innovation de modèle", "La découverte d’un business model nouveau pour le monde, ou nouveau dans le secteur où on l’introduit."),
      cards("Répondre n’est pas forcément imiter", [
        ["Se concentrer sur son modèle", "Sans ignorer le nouveau venu : l’améliorer pour le rendre plus compétitif."],
        ["Baisser ses coûts", "Réduire l’écart de prix."],
        ["Se différencier", "Montrer que le nouveau modèle ne suffit pas."],
        ["Exploiter ses faiblesses", "Changer son modèle là où l’attaquant est fragile."],
        ["Importer des éléments", "Reprendre ce qui est utile."],
        ["Adopter", "Créer son propre modèle concurrent."],
      ]),
      matrix("Comment organiser deux modèles", "Proximité stratégique des marchés", "Gravité des conflits", [
        ["Séparer", "Conflits forts, marchés très différents."],
        ["Séparer puis intégrer", "Conflits forts, marchés proches."],
        ["Intégrer progressivement", "Conflits faibles, marchés différents."],
        ["Intégrer", "Conflits faibles, marchés proches : profiter des synergies."],
      ]),
      vs("La cohérence de l’ensemble", ["Cohérence interne", ["Les activités se renforcent entre elles", "Aucune décision n’en affaiblit une autre"]], ["Cohérence externe", ["Le modèle s’accorde avec clients et partenaires", "Les effets sur les revenus et les coûts sont compatibles"]], "Matrice de cohérence, d’après C. Velu."),
      msg("La logique dominante", "Les réussites passées forment des réflexes : ils simplifient les décisions, mais empêchent souvent de voir le nouveau modèle."),
    ]),
    ch("L’innovation de modèle durable", "Young et Reeves (dir.)", [
      msg("Optimiser deux valeurs à la fois", "La durabilité devient un moteur d’innovation : chercher la valeur pour la société et pour l’entreprise, et non l’une contre l’autre."),
      table("Des archétypes illustrés (plastiques)", ["Archétype", "Idée", "Cas cité"], [
        ["Maîtriser les origines", "Changer les intrants", "HP : plastiques collectés en Haïti"],
        ["Maîtriser tout le cycle", "Agir du berceau à la tombe", "Grupo AlEn : recyclage au Mexique"],
        ["Élargir la valeur sociétale", "La capter en prix, parts et fidélité", "PepsiCo et SodaStream"],
        ["Assurer la traçabilité", "Données fiables sur la filière", "BASF : plateforme ReciChain"],
      ]),
      pts("Vérifier que le modèle est vraiment durable", ["L’avantage résiste-t-il dans le temps ?", "Le modèle crée-t-il un bénéfice environnemental et social réel ?", "Où sont les vulnérabilités si les règles ou les prix changent ?", "Peut-il passer à grande échelle sans effets négatifs ?"]),
      flow("Élargir le canevas", [
        ["Contexte élargi", "Inclure société et environnement."],
        ["Cycle complet", "Suivre matières et déchets."],
        ["Parties prenantes", "Intégrer ceux que le modèle touche."],
        ["Nouvelles sources de valeur", "Transformer un enjeu en offre."],
      ]),
    ]),
    ch("La taxonomie des modèles durables", "Lüdeke-Freund et al.", [
      table("Onze familles de patterns (extrait)", ["Famille", "Elle agit sur…"], [
        ["Prix et revenus", "La façon de tarifer et d’encaisser"],
        ["Financement", "Capital, dette et fonds de roulement"],
        ["Écoconception", "La performance écologique sur tout le cycle de vie"],
        ["Boucler les flux", "Matières et énergie circulaires"],
        ["Chaîne d’approvisionnement", "Relations amont et aval"],
        ["Don et mission sociale", "La création de valeur pour la société"],
        ["Accès, coopérative, communauté", "Qui peut accéder, posséder et participer"],
      ], "La taxonomie recense 45 patterns regroupés en onze familles."),
      cards("Trois formes de valeur", [
        ["Écologique", "Surtout écoconception et boucles fermées."],
        ["Sociale", "Surtout don et mission sociale."],
        ["Économique et sociale", "Accès, coopérative et financement."],
        ["Intégrative", "Les plateformes communautaires peuvent contribuer aux trois."],
      ]),
      flow("Votre feuille de route", [
        ["Décrire", "Qui, quoi, comment, pourquoi."],
        ["Chiffrer", "Seuil d’équilibre et deux épreuves."],
        ["Recombiner", "Trois patterns essayés sur le papier."],
        ["Tester", "L’hypothèse la plus risquée."],
        ["Durer", "Effets sur la société et l’environnement."],
      ]),
      nums("Votre dossier en sortie", [["1", "canevas du modèle actuel"], ["3", "variantes issues de patterns"], ["1", "seuil d’équilibre chiffré"], ["1", "test daté avec son seuil de réussite"]], "Livrables proposés par StarTunUp."),
      story("Nespresso et Hilti : deux réinventions", "Deux entreprises établies ont changé la logique de leur revenu sans changer de métier.", ["Nestlé vend des capsules à forte valeur autour d’une machine accessible.", "Hilti propose de gérer le parc d’outils des chantiers au lieu de seulement vendre des perceuses.", "Chaque fois, proposition de valeur et formule de profit changent ensemble."], "L’innovation de modèle peut créer plus d’avantage qu’un produit de plus."),
    ]),
  ],
};

export default deck;
