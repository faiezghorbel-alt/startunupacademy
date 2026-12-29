import type { Course } from "@/lib/course";
import illustration from "@/assets/courses/lean-canvas.webp.asset.json";

// Original French synthesis; no reproduction or distribution of the source book.
export const leanCanvasCourse: Course = {
  "slug": "lean-canvas",
  "title": "Lean Canvas / Running Lean",
  "tagline": "Passez de votre première idée à un modèle éprouvé, une expérience à la fois.",
  "source": "Synthèse pédagogique originale d’après Ash Maurya, « Running Lean: Iterate from Plan A to a Plan That Works », 3e édition, O’Reilly, 2022. Récits de Steve et Altverse : cas fictifs du livre. Exercices et décisions rédigés pour StarTunUp Academy. Ce parcours ne remplace pas l’ouvrage.",
  "steps": [
    {
      "id": "canvas",
      "principle": "Votre modèle sur une page",
      "title": "Dessiner un modèle, pas une certitude",
      "minutes": 30,
      "chapters": "Chapitre 1",
      "image": illustration.url,
      "essential": {
        "idea": "Le Lean Canvas rend vos hypothèses visibles : neuf blocs à confronter au terrain, pas un plan à défendre.",
        "points": [
          "Distinguez celui qui paie de celui qui utilise. Commencez par des premiers clients précis, pas « tout le monde ».",
          "Décrivez un à trois problèmes et les alternatives déjà utilisées, même bricolées ou gratuites.",
          "Reliez chaque problème à une solution minimale et à une promesse de résultat différenciante.",
          "Complétez canaux, revenus, coûts, indicateurs clés et avantage difficile à copier. Une case inconnue reste une hypothèse."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Client précis",
            "Problème et alternative",
            "Promesse et solution",
            "Canaux et économie",
            "Preuves à chercher"
          ]
        },
        "mistake": "Remplir les cases avec des slogans puis considérer le modèle comme validé.",
        "remember": "Le produit à construire est un modèle économique qui fonctionne, pas seulement une application."
      },
      "story": {
        "name": "Steve et Altverse — récit pédagogique du livre",
        "context": "Le livre suit un entrepreneur fictif qui veut créer un monde AR/VR universel.",
        "moves": [
          "Steve abandonne la cible « tout le monde » pour se concentrer sur les développeurs de logiciels.",
          "Il explicite leurs problèmes et les alternatives existantes dans son premier canvas.",
          "Les autres blocs deviennent des paris visibles plutôt que des choix définitifs."
        ],
        "lesson": "Une cible étroite rend les premiers tests possibles ; elle ne réduit pas votre ambition.",
        "yourTurn": "Qui paiera, qui utilisera et qui peut réellement être rencontré cette semaine ?"
      },
      "workshop": {
        "goal": "Créez la première version de vos neuf blocs. Notez les alternatives dans le bloc Problèmes.",
        "fields": [
          {
            "id": "segments",
            "label": "1 · Clients et premiers adopteurs",
            "placeholder": "Qui paie ? Qui utilise ? Quels premiers clients sont accessibles ?"
          },
          {
            "id": "problems",
            "label": "2 · Problèmes et alternatives",
            "placeholder": "1 à 3 problèmes ; comment les clients les résolvent-ils aujourd’hui ?"
          },
          {
            "id": "value",
            "label": "3 · Proposition de valeur unique",
            "placeholder": "Pour [client], obtenir [résultat] sans [obstacle]."
          },
          {
            "id": "solution",
            "label": "4 · Solution minimale",
            "placeholder": "Une réponse simple à chacun des problèmes prioritaires."
          },
          {
            "id": "channels",
            "label": "5 · Canaux",
            "placeholder": "Où rencontrer et convaincre les premiers clients ?"
          },
          {
            "id": "revenues",
            "label": "6 · Revenus",
            "placeholder": "Qui paie, combien, pour quoi et à quelle fréquence ?"
          },
          {
            "id": "costs",
            "label": "7 · Structure des coûts",
            "placeholder": "Coûts fixes et coûts variables principaux."
          },
          {
            "id": "metrics",
            "label": "8 · Indicateurs clés",
            "placeholder": "Quels comportements prouvent que les clients reçoivent de la valeur ?"
          },
          {
            "id": "advantage",
            "label": "9 · Avantage difficile à copier",
            "placeholder": "Accès, savoir-faire ou réseau réellement défendable ; sinon : inconnu."
          }
        ]
      }
    },
    {
      "id": "probleme",
      "principle": "Désirabilité et entretiens",
      "title": "Comprendre pourquoi le client changerait",
      "minutes": 30,
      "chapters": "Chapitres 2 et 8",
      "image": illustration.url,
      "essential": {
        "idea": "Un problème vaut la peine d’être résolu quand l’alternative actuelle empêche un progrès que le client recherche.",
        "points": [
          "Partez d’un changement récent : qu’est-ce qui a déclenché la recherche d’une autre solution ?",
          "Faites raconter les faits passés, les dépenses, les efforts et les contournements. Évitez de vendre pendant l’entretien.",
          "Repérez la poussée du problème, l’attrait du résultat, les habitudes et les inquiétudes qui freinent le changement.",
          "Regroupez les histoires similaires. Revenez au terrain si chaque entretien révèle encore une histoire nouvelle."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Alternative actuelle",
            "Déclencheur",
            "Recherche",
            "Freins au changement",
            "Résultat attendu"
          ]
        },
        "mistake": "Demander « aimeriez-vous mon application ? » et transformer une réponse polie en preuve.",
        "remember": "Une histoire vécue est plus utile qu’une intention hypothétique."
      },
      "story": {
        "name": "Altverse — découverte des problèmes (récit du livre)",
        "context": "Steve et son équipe interrogent développeurs, architectes et propriétaires.",
        "moves": [
          "Le besoin AR/VR des agences logicielles apparaît encore marginal dans leurs entretiens.",
          "Les propriétaires racontent comment les rendus 3D rendent leur maison concrète, puis provoquent des changements.",
          "L’équipe doit creuser le contexte plutôt que conclure immédiatement qu’une application résoudra tout."
        ],
        "lesson": "Les entretiens peuvent déplacer la cible et reformuler le problème.",
        "yourTurn": "Quel épisode récent pouvez-vous demander au client de raconter sans mentionner votre solution ?"
      },
      "workshop": {
        "goal": "Préparez puis résumez vos entretiens. Gardez les faits séparés de votre interprétation.",
        "fields": [
          {
            "id": "interviewTarget",
            "label": "Personnes à rencontrer",
            "placeholder": "Trois profils accessibles qui ont vécu le problème récemment."
          },
          {
            "id": "interviewGuide",
            "label": "Mes questions non orientées",
            "placeholder": "Racontez la dernière fois… Qu’avez-vous utilisé ? Qu’est-ce qui vous a coûté du temps ou de l’argent ?"
          },
          {
            "id": "facts",
            "label": "Faits observés et sources",
            "placeholder": "Date, profil anonymisé, comportement, dépense et citation utile ; sans données privées."
          },
          {
            "id": "forces",
            "label": "Forces du changement",
            "placeholder": "Poussée, attrait, habitude, inquiétude."
          },
          {
            "id": "revisedProblem",
            "label": "Problème et segment révisés",
            "placeholder": "Ce qui change dans mes deux premiers blocs et ce qui reste inconnu."
          }
        ]
      }
    },
    {
      "id": "viabilite",
      "principle": "Viabilité et faisabilité",
      "title": "Tester si le modèle tient debout",
      "minutes": 30,
      "chapters": "Chapitres 3 et 4",
      "image": illustration.url,
      "essential": {
        "idea": "Une idée désirable doit aussi pouvoir créer une activité viable et être livrée avec vos moyens.",
        "points": [
          "Fixez un critère minimal de réussite à une échéance : un ordre de grandeur, pas une prédiction certaine.",
          "Remontez de l’objectif aux clients nécessaires avec une valeur client cohérente et une période identique.",
          "Séparez prix supposé, coûts connus et données observées. Testez les hypothèses qui peuvent rendre le modèle impossible.",
          "Définissez ce que vous pouvez livrer maintenant, ensuite et plus tard. Un prototype technique n’est pas une preuve de demande."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Objectif daté",
            "Valeur par client",
            "Clients nécessaires",
            "Capacité à livrer",
            "Hypothèse risquée"
          ]
        },
        "mistake": "Prendre 1 % d’un immense marché pour démontrer automatiquement la viabilité.",
        "remember": "Un calcul approximatif sert à révéler un risque ; il ne garantit pas une vente."
      },
      "story": {
        "name": "Steve — du monde universel à une première livraison (récit du livre)",
        "context": "Altverse doit relier son ambition à une offre et à des paliers réalisables.",
        "moves": [
          "Le canvas est soumis à des tests de désirabilité, de viabilité et de faisabilité.",
          "L’équipe distingue la première promesse livrable de la vision à long terme.",
          "Une feuille de traction relie les paliers à des engagements clients concrets."
        ],
        "lesson": "La vision peut rester grande tandis que le premier pas reste petit et testable.",
        "yourTurn": "Quelle hypothèse de prix ou de capacité ferait tomber votre modèle ?"
      },
      "workshop": {
        "goal": "Écrivez un test économique simple et un périmètre de livraison réaliste.",
        "fields": [
          {
            "id": "success",
            "label": "Mon critère minimal et sa date",
            "placeholder": "Exercice : un objectif mensuel à atteindre à une date précise."
          },
          {
            "id": "unitValue",
            "label": "Valeur par client et période",
            "placeholder": "Prix, fréquence, durée et hypothèses ; ne mélangez pas valeur mensuelle et cumulée."
          },
          {
            "id": "neededClients",
            "label": "Ordre de grandeur des clients nécessaires",
            "placeholder": "Objectif de revenu / revenu par client sur la même période ; expliquez les limites."
          },
          {
            "id": "delivery",
            "label": "Maintenant / ensuite / plus tard",
            "placeholder": "Promesse livrable maintenant, moyens nécessaires, ce qui attendra."
          },
          {
            "id": "risk",
            "label": "Hypothèse la plus dangereuse et son test",
            "placeholder": "Si elle est fausse, le modèle ne tient pas. Comment l’éprouver à faible coût ?"
          }
        ]
      }
    },
    {
      "id": "offre",
      "principle": "Démo · engagement · construction",
      "title": "Obtenir un engagement avant de tout construire",
      "minutes": 30,
      "chapters": "Chapitres 5, 7, 9 et 10",
      "image": illustration.url,
      "essential": {
        "idea": "Une offre relie une promesse, une démonstration et une action concrète du client.",
        "points": [
          "La proposition de valeur dit pourquoi changer. La démonstration montre le résultat avec le minimum nécessaire.",
          "Cherchez un engagement vérifiable : essai convenu, lettre d’intention ou paiement selon le contexte. Un compliment ne suffit pas.",
          "Annoncez clairement ce qui existe, ce qui reste à construire et les conditions de livraison ou de remboursement.",
          "Un MVP peut commencer comme un service manuel : automatisez après avoir compris la valeur attendue."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Promesse",
            "Démo honnête",
            "Engagement",
            "MVP minimal",
            "Valeur livrée"
          ]
        },
        "mistake": "Présenter une maquette comme un produit disponible ou construire toutes les fonctions avant de tester l’offre.",
        "remember": "Une démo n’est pas une tromperie : elle doit montrer honnêtement une promesse testable."
      },
      "story": {
        "name": "Altverse — offre aux architectes (récit du livre)",
        "context": "Les échanges font apparaître un travail d’éducation du client, au-delà du simple rendu 3D.",
        "moves": [
          "Un architecte explique le temps consacré à aider ses clients à décider.",
          "La démonstration rend visible une autre promesse : aider le client à comprendre les matériaux et son projet.",
          "L’équipe obtient des accords pilotes puis prépare un MVP de type concierge."
        ],
        "lesson": "L’offre évolue à partir du travail réel du client, pas de la liste initiale des fonctions.",
        "yourTurn": "Quelle démo minimale rendrait votre promesse crédible sans masquer ses limites ?"
      },
      "workshop": {
        "goal": "Rédigez une offre et une demande d’engagement ; laissez le résultat vide tant que le test n’a pas eu lieu.",
        "fields": [
          {
            "id": "offer",
            "label": "Ma promesse en une phrase",
            "placeholder": "Client précis + résultat utile + différence avec l’alternative."
          },
          {
            "id": "demo",
            "label": "Ma démonstration minimale",
            "placeholder": "Maquette, service manuel ou prototype ; ce qui existe et ce qui n’existe pas."
          },
          {
            "id": "commitment",
            "label": "Engagement demandé et conditions",
            "placeholder": "Action, prix éventuel, délai, limites et conditions annoncées."
          },
          {
            "id": "mvp",
            "label": "Le plus petit MVP à livrer",
            "placeholder": "Ce qui suffit pour tenir la promesse ; ce qui sera exclu."
          },
          {
            "id": "offerEvidence",
            "label": "Résultat réel du test",
            "placeholder": "Nombre de personnes contactées, engagements, refus et raisons ; pas de résultat inventé."
          }
        ]
      }
    },
    {
      "id": "cycle",
      "principle": "Apprendre puis recommencer",
      "title": "Piloter un cycle de validation",
      "minutes": 30,
      "chapters": "Chapitres 6, 11 à 14",
      "image": illustration.url,
      "essential": {
        "idea": "Un cycle de 90 jours donne une direction ; des expériences courtes permettent de corriger le chemin.",
        "points": [
          "Alignez l’équipe sur un objectif de traction et la contrainte actuelle. Choisissez peu de paris à la fois.",
          "Avant chaque expérience : hypothèse, public, action, métrique, seuil et date de décision.",
          "À la revue, comparez résultats et hypothèses puis décidez : poursuivre, pivoter ou arrêter.",
          "Après les premiers engagements, livrez la valeur, observez la rétention et vérifiez la reproductibilité avant d’accélérer."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Objectif 90 jours",
            "Contrainte",
            "Expérience courte",
            "Preuves",
            "Décision"
          ],
          "loop": "mettre à jour le canvas et recommencer"
        },
        "mistake": "Changer de seuil après avoir vu le résultat, ou confondre fonctions livrées et progrès clients.",
        "remember": "Chaque tour doit changer une hypothèse, une décision ou un comportement, pas seulement le diaporama."
      },
      "story": {
        "name": "Altverse — revue du cycle (récit du livre)",
        "context": "Le récit montre le passage des développeurs de logiciels à des architectes engagés dans un pilote.",
        "moves": [
          "Steve résume les hypothèses de départ, les entretiens et le changement de cible.",
          "L’équipe examine les accords pilotes avant de décider ce qui sera livré.",
          "Le cycle suivant doit garder l’acquisition active tout en livrant de la valeur aux premiers clients."
        ],
        "lesson": "La revue articule ce qui a été appris et le prochain pari, sans effacer l’ancienne version.",
        "yourTurn": "Quelle preuve vous ferait poursuivre, pivoter ou arrêter ?"
      },
      "workshop": {
        "goal": "Préparez votre premier cycle et conservez une version du carnet avant de le réviser.",
        "fields": [
          {
            "id": "cycleGoal",
            "label": "Objectif du cycle et échéance",
            "placeholder": "Un résultat client mesurable à 90 jours ; ce n’est pas la durée de la formation."
          },
          {
            "id": "cycleExperiment",
            "label": "Ma prochaine expérience courte",
            "placeholder": "Hypothèse, public, action, indicateur, seuil fixé avant le test."
          },
          {
            "id": "cycleResult",
            "label": "Résultats et enseignements",
            "placeholder": "Données observées, limites de l’échantillon, ce qui est confirmé ou infirmé."
          },
          {
            "id": "cycleDecision",
            "label": "Poursuivre, pivoter ou arrêter ?",
            "placeholder": "Décision argumentée, bloc du canvas à revoir, prochaine date."
          },
          {
            "id": "retention",
            "label": "Valeur livrée et rétention",
            "placeholder": "Quel usage répété ou retour prouve que la promesse est tenue ?"
          }
        ]
      }
    }
  ],
  "scenarios": [
    {
      "id": "s1",
      "stepId": "canvas",
      "situation": "Votre canvas vise « tout le monde ». Quelle première correction faites-vous ?",
      "options": [
        "Ajouter des fonctionnalités pour chaque public.",
        "Choisir un premier segment accessible et distinguer payeur et utilisateur.",
        "Déclarer le marché validé grâce à sa taille."
      ],
      "correct": 1,
      "feedback": "Un premier segment précis rend les hypothèses testables."
    },
    {
      "id": "s2",
      "stepId": "canvas",
      "situation": "Vous n’avez aucun avantage difficile à copier démontré. Que notez-vous ?",
      "options": [
        "Une hypothèse inconnue à explorer.",
        "Notre passion, donc un avantage validé.",
        "Une technologie sans vérifier si elle est copiable."
      ],
      "correct": 0,
      "feedback": "Une case inconnue est plus honnête qu’un avantage inventé."
    },
    {
      "id": "s3",
      "stepId": "probleme",
      "situation": "Un client dit « votre idée est super ». Quelle relance est la plus utile ?",
      "options": [
        "Combien de fonctions voulez-vous ?",
        "Vous allez certainement acheter ?",
        "Racontez la dernière fois que vous avez rencontré ce problème."
      ],
      "correct": 2,
      "feedback": "Les faits passés révèlent contexte, alternatives et efforts réels."
    },
    {
      "id": "s4",
      "stepId": "probleme",
      "situation": "Les entretiens font émerger un problème différent de celui du canvas. Que faites-vous ?",
      "options": [
        "Écarter ces clients pour protéger mon idée.",
        "Réviser segment et problème, puis tester les nouveaux motifs observés.",
        "Construire quand même la solution initiale."
      ],
      "correct": 1,
      "feedback": "Le canvas évolue à partir des preuves, pas de votre attachement à la solution."
    },
    {
      "id": "s5",
      "stepId": "viabilite",
      "situation": "Votre argument est « 1 % de ce grand marché suffira ». Quelle vérification manque ?",
      "options": [
        "Un objectif daté traduit en clients nécessaires et capacité de livraison.",
        "Une couleur plus persuasive pour le graphique.",
        "Une estimation encore plus grande du marché."
      ],
      "correct": 0,
      "feedback": "Une estimation ascendante révèle les hypothèses économiques et opérationnelles."
    },
    {
      "id": "s6",
      "stepId": "viabilite",
      "situation": "Votre prototype fonctionne techniquement. Qu’avez-vous démontré ?",
      "options": [
        "Que tous les clients paieront.",
        "Que le modèle sera rentable.",
        "Une partie de la faisabilité, pas encore la demande ni la viabilité."
      ],
      "correct": 2,
      "feedback": "Désirabilité, viabilité et faisabilité sont des questions distinctes."
    },
    {
      "id": "s7",
      "stepId": "offre",
      "situation": "Vous voulez tester une offre avec une maquette. Quelle attitude convient ?",
      "options": [
        "Dire que le produit est prêt pour accélérer les ventes.",
        "Expliquer les limites et demander un engagement avec conditions claires.",
        "Attendre que toutes les fonctions soient terminées."
      ],
      "correct": 1,
      "feedback": "Tester tôt reste compatible avec une promesse honnête."
    },
    {
      "id": "s8",
      "stepId": "offre",
      "situation": "Une démo plaît, mais personne ne s’engage. Que concluez-vous ?",
      "options": [
        "L’offre n’est pas encore validée ; j’enquête sur les freins.",
        "La demande est prouvée, je lance la production.",
        "Tous les refus sont dus au manque de publicité."
      ],
      "correct": 0,
      "feedback": "L’intérêt est un signal, pas une preuve d’engagement."
    },
    {
      "id": "s9",
      "stepId": "cycle",
      "situation": "Une expérience échoue au seuil fixé. Quelle décision est utile ?",
      "options": [
        "Baisser le seuil après coup pour la déclarer réussie.",
        "Oublier les données et continuer le plan.",
        "Analyser le test et ses limites, puis poursuivre, pivoter ou arrêter avec une raison."
      ],
      "correct": 2,
      "feedback": "Une revue transforme les preuves en décision sans déplacer les critères."
    },
    {
      "id": "s10",
      "stepId": "cycle",
      "situation": "Vos premiers clients paient. Avant d’accélérer fortement, que vérifiez-vous ?",
      "options": [
        "Seulement le nombre de tâches réalisées.",
        "La valeur livrée, la rétention et la reproductibilité du modèle.",
        "Uniquement la taille du marché."
      ],
      "correct": 1,
      "feedback": "La croissance durable exige des clients servis et un modèle reproductible."
    }
  ],
  "further": [
    {
      "title": "Forces du changement",
      "chapter": "Chapitre 8",
      "idea": "Approfondissez le déclencheur, le résultat attendu, les habitudes et les inquiétudes dans chaque histoire client."
    },
    {
      "title": "Une offre difficile à refuser",
      "chapter": "Chapitre 10",
      "idea": "Reliez le prix à un progrès réel, avec une démonstration et un engagement adaptés au client."
    },
    {
      "title": "De la validation à la croissance",
      "chapter": "Chapitres 12 à 14",
      "idea": "Livrez la promesse et examinez les clients heureux avant de passer au parcours Scaling Lean."
    }
  ]
};
