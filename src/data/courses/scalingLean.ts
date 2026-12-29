import type { Course } from "@/lib/course";
import illustration from "@/assets/courses/scaling-lean.webp.asset.json";

// Original French synthesis; no reproduction or distribution of the source book.
export const scalingLeanCourse: Course = {
  "slug": "scaling-lean",
  "title": "Scaling Lean",
  "tagline": "Mesurez ce qui compte, trouvez la contrainte et faites progresser votre modèle.",
  "source": "Synthèse pédagogique originale d’après Ash Maurya, « Scaling Lean : Maîtriser les indicateurs-clés de la croissance de votre start-up », Diateino, édition française 2017 (original 2016). Cas résumés à partir de l’ouvrage ; exercices et décisions rédigés pour StarTunUp Academy. Ce parcours ne remplace pas l’ouvrage.",
  "steps": [
    {
      "id": "traction",
      "principle": "Un progrès qui compte",
      "title": "Définir votre traction et vos paliers",
      "minutes": 30,
      "chapters": "Chapitres 1 à 3",
      "image": illustration.url,
      "essential": {
        "idea": "La traction mesure la capacité du modèle à retenir une valeur monétisable, pas le volume de travail de l’équipe.",
        "points": [
          "Reliez votre indicateur à une action client et au modèle : achat, retour, usage qui crée de la valeur monétisable.",
          "Distinguez chiffre d’affaires et Throughput : dans cette approche, le débit économique tient compte des coûts totalement variables.",
          "Un critère minimal de réussite daté donne un point de repère. Traduisez-le en clients nécessaires avec des hypothèses explicites.",
          "Passez par problème/solution, produit/marché puis croissance. Cherchez la reproductibilité avant le changement d’échelle."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Critère minimal",
            "Valeur par client",
            "Clients nécessaires",
            "Paliers",
            "Traction observée"
          ]
        },
        "mistake": "Présenter le nombre de téléchargements ou la taille du marché comme une preuve suffisante de traction.",
        "remember": "Un bon indicateur raconte ce que font les clients et ce que le modèle en retient."
      },
      "story": {
        "name": "USERcycle — cas de l’auteur",
        "context": "Ash Maurya envisage un outil pour aider les équipes logicielles à comprendre leurs indicateurs.",
        "moves": [
          "L’intérêt exprimé à ses ateliers n’est pas considéré comme une validation suffisante.",
          "Il esquisse son modèle, choisit un premier segment SaaS et pose des hypothèses de prix.",
          "Il teste ensuite si le modèle peut atteindre ses critères minimaux de réussite."
        ],
        "lesson": "Les encouragements déclenchent une enquête, pas une certitude économique.",
        "yourTurn": "Quel objectif daté vous permettrait de dire que le projet mérite de continuer ?"
      },
      "workshop": {
        "goal": "Définissez votre mesure de traction et un premier palier sans inventer de données.",
        "fields": [
          {
            "id": "tractionMetric",
            "label": "Ma mesure de traction",
            "placeholder": "Action client + unité + période + lien avec la valeur monétisable."
          },
          {
            "id": "minimum",
            "label": "Critère minimal de réussite et échéance",
            "placeholder": "Objectif daté ; pourquoi ce résultat rendrait l’activité intéressante."
          },
          {
            "id": "customerValue",
            "label": "Valeur par client : hypothèses",
            "placeholder": "Revenu, coûts totalement variables, période et source de chaque estimation."
          },
          {
            "id": "milestones",
            "label": "Mes paliers successifs",
            "placeholder": "Problème/solution → produit/marché → croissance ; preuve attendue à chaque palier."
          }
        ]
      }
    },
    {
      "id": "usine",
      "principle": "L’usine à clients",
      "title": "Dessiner le flux de valeur client",
      "minutes": 30,
      "chapters": "Chapitre 4",
      "image": illustration.url,
      "essential": {
        "idea": "Votre activité transforme des personnes intéressées en clients qui reçoivent de la valeur et reviennent.",
        "points": [
          "Décrivez acquisition, activation, rétention, revenu et recommandation avec des comportements observables.",
          "L’activation est la première valeur reçue, pas forcément une inscription. La rétention dépend du rythme naturel d’usage.",
          "Adaptez le parcours à votre modèle : abonnement, achat ponctuel ou place de marché n’ont pas le même cycle.",
          "Suivez l’ensemble du flux : améliorer une étape n’a de valeur que si davantage de clients satisfaits traversent le système."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Acquisition",
            "Activation",
            "Rétention",
            "Revenu",
            "Recommandation"
          ],
          "loop": "clients heureux → nouveaux clients"
        },
        "mistake": "Copier un entonnoir standard sans définir les événements et délais adaptés à votre activité.",
        "remember": "Une usine à clients décrit des changements de comportement, pas des départements."
      },
      "story": {
        "name": "Le fleuriste — modèle illustratif du livre",
        "context": "Le livre applique l’usine à clients à une activité non logicielle.",
        "moves": [
          "Le parcours part de la découverte de l’offre et va vers une commande.",
          "La valeur reçue et le retour du client comptent au-delà de la première visite.",
          "Le modèle aide à localiser les pertes dans le flux plutôt qu’à tout optimiser en même temps."
        ],
        "lesson": "Le raisonnement fonctionne aussi pour un commerce local, avec son propre rythme de retour.",
        "yourTurn": "À quel moment votre client reçoit-il vraiment la valeur promise ?"
      },
      "workshop": {
        "goal": "Définissez les événements de votre usine à clients et où vous les observerez.",
        "fields": [
          {
            "id": "acquisition",
            "label": "Acquisition : événement et source",
            "placeholder": "Comment un prospect qualifié arrive-t-il ?"
          },
          {
            "id": "activation",
            "label": "Activation : première valeur",
            "placeholder": "Quel événement prouve qu’il reçoit la valeur promise ?"
          },
          {
            "id": "retention",
            "label": "Rétention : retour et délai",
            "placeholder": "Quel retour est attendu et dans quel délai naturel ?"
          },
          {
            "id": "revenue",
            "label": "Revenu : paiement et valeur",
            "placeholder": "Quel paiement ou événement génère de la valeur monétisable ?"
          },
          {
            "id": "referral",
            "label": "Recommandation : comportement",
            "placeholder": "Quel acte observable amène un nouveau prospect ?"
          },
          {
            "id": "dataSource",
            "label": "Mes sources de données",
            "placeholder": "Pour chaque événement : où, quand et comment le relever ?"
          }
        ]
      }
    },
    {
      "id": "cohortes",
      "principle": "Indicateurs exploitables",
      "title": "Comparer les bonnes personnes au bon moment",
      "minutes": 30,
      "chapters": "Chapitre 5",
      "image": illustration.url,
      "essential": {
        "idea": "Une cohorte regroupe des clients ayant un même point de départ, pour comparer leurs comportements à âge égal.",
        "points": [
          "Un total cumulé peut monter alors que les nouveaux clients convertissent ou reviennent moins bien.",
          "Regroupez par semaine d’arrivée, canal ou segment selon la question. Comparez des groupes définis de façon cohérente.",
          "Fixez événement, dénominateur et fenêtre : une cohorte récente n’a pas eu autant de temps pour convertir.",
          "Les petits groupes et délais longs limitent la précision. Combinez vue globale, cohortes et entretiens pour comprendre pourquoi."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Même point de départ",
            "Même fenêtre d’observation",
            "Comportement mesuré",
            "Comparaison",
            "Décision"
          ]
        },
        "mistake": "Comparer la conversion à 30 jours d’un groupe âgé de 30 jours avec celle d’un groupe arrivé hier.",
        "remember": "Un indicateur devient exploitable quand il éclaire une décision avec une mesure cohérente."
      },
      "story": {
        "name": "HubSpot — cas présenté dans le livre",
        "context": "Le chapitre illustre l’intérêt de segmenter les résultats plutôt que de tout agréger.",
        "moves": [
          "Les groupes de clients sont examinés séparément.",
          "Les différences entre comportements deviennent visibles derrière les moyennes.",
          "La mesure gagne en utilité si elle déclenche une question et une action ciblées."
        ],
        "lesson": "Une moyenne ne dit pas quels clients progressent ni pourquoi.",
        "yourTurn": "Quelle comparaison à âge égal vous aiderait à choisir votre prochaine action ?"
      },
      "workshop": {
        "goal": "Définissez une comparaison de cohortes. Si les groupes sont trop récents, notez quand la comparaison sera possible.",
        "fields": [
          {
            "id": "cohort",
            "label": "Définition de ma cohorte",
            "placeholder": "Ex. : clients ayant démarré un essai dans la même semaine."
          },
          {
            "id": "eventWindow",
            "label": "Événement et fenêtre identiques",
            "placeholder": "Ex. : premier paiement dans les 30 jours suivant le début de l’essai."
          },
          {
            "id": "denominator",
            "label": "Dénominateur et taille des groupes",
            "placeholder": "Qui est inclus ? Combien de personnes ? Quelles exclusions ?"
          },
          {
            "id": "cohortResults",
            "label": "Résultats observés et maturité",
            "placeholder": "Groupes, dates, effectifs et taux ; laisser vide si non mesuré."
          },
          {
            "id": "cohortAction",
            "label": "Décision et question terrain",
            "placeholder": "Quel groupe ou canal explorer, et quel entretien pour comprendre la différence ?"
          }
        ]
      }
    },
    {
      "id": "contrainte",
      "principle": "Le maillon qui limite",
      "title": "Choisir une contrainte, pas dix priorités",
      "minutes": 30,
      "chapters": "Chapitres 6 et 7",
      "image": illustration.url,
      "essential": {
        "idea": "Le débit global est limité par une contrainte : commencez par la comprendre avant d’ajouter des moyens.",
        "points": [
          "Comparez le flux réel à votre objectif, puis cherchez où les clients se perdent ou attendent.",
          "Le taux le plus faible ne suffit pas toujours : volumes, délais, valeur et dépendances changent l’impact.",
          "Distinguez contrainte physique, règle interne et hypothèse sur le client. Interrogez les causes, pas seulement le symptôme.",
          "Focalisez : identifier, mettre à profit les moyens existants, puis libérer la contrainte et recommencer."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Observer le flux",
            "Identifier la cause",
            "Mettre à profit",
            "Libérer",
            "Rechercher la nouvelle contrainte"
          ]
        },
        "mistake": "Acheter davantage de publicité quand la vraie limite est l’incapacité à activer ou servir les clients.",
        "remember": "Optimiser un maillon non limitant peut laisser le débit global inchangé."
      },
      "story": {
        "name": "Southwest Airlines — exemple discuté dans le livre",
        "context": "Une limite apparente d’équipement peut masquer une contrainte de temps.",
        "moves": [
          "La question semble d’abord être le nombre d’avions disponibles.",
          "En creusant, le temps de rotation apparaît comme un levier.",
          "Réduire ce délai peut améliorer le débit sans commencer par acheter davantage d’avions."
        ],
        "lesson": "Nommer autrement la contrainte peut rendre possible une solution moins coûteuse.",
        "yourTurn": "Quel « manque de moyens » pourrait en réalité être un délai ou une règle modifiable ?"
      },
      "workshop": {
        "goal": "Choisissez une contrainte avec ses preuves et préparez une piste à faible coût.",
        "fields": [
          {
            "id": "flowEvidence",
            "label": "Flux observé et objectif",
            "placeholder": "Volumes, conversions, délais, période et source ; ne remplissez pas au hasard."
          },
          {
            "id": "constraint",
            "label": "Ma contrainte prioritaire",
            "placeholder": "Quel maillon limite le résultat global et pourquoi ?"
          },
          {
            "id": "why",
            "label": "Causes possibles à vérifier",
            "placeholder": "Pourquoi ce blocage ? Séparez faits et suppositions."
          },
          {
            "id": "exploit",
            "label": "Mettre à profit les moyens existants",
            "placeholder": "Une règle, un délai ou une action modifiable sans investissement important."
          },
          {
            "id": "impact",
            "label": "Effet global attendu et test",
            "placeholder": "Comment savoir si davantage de clients reçoivent de la valeur ?"
          }
        ]
      }
    },
    {
      "id": "sprint",
      "principle": "Expérimenter et rendre compte",
      "title": "Transformer chaque sprint en décision",
      "minutes": 30,
      "chapters": "Chapitres 8 à 11",
      "image": illustration.url,
      "essential": {
        "idea": "Une expérience utile peut invalider votre hypothèse et changer votre prochaine décision.",
        "points": [
          "Avant le test, écrivez hypothèse, public, action, mesure, seuil et durée. Cherchez aussi ce qui pourrait contredire votre idée.",
          "Un résultat négatif n’est ni une catastrophe ni une victoire automatique : vérifiez le test et ce qu’il permet réellement de conclure.",
          "Le sprint Lean alterne travail individuel et collectif : problèmes, solutions, présélection, tests puis sélection. Deux semaines constituent un point de départ proposé dans le livre.",
          "Rendez compte de la traction, des résultats, des limites et de la prochaine action. Ne transformez pas les résultats locaux en promesse de croissance générale."
        ],
        "diagram": {
          "type": "flow",
          "nodes": [
            "Problèmes",
            "Solutions",
            "Présélection",
            "Tests",
            "Sélection"
          ],
          "loop": "nouveau sprint avec les apprentissages"
        },
        "mistake": "Changer le seuil après le test ou ne publier que les expériences réussies.",
        "remember": "Une expérience porte sur une hypothèse ; un sprint relie plusieurs actions à la contrainte commune."
      },
      "story": {
        "name": "USERcycle — plan de validation et expériences",
        "context": "L’auteur relie le lancement de son offre à un objectif de traction et à des expériences.",
        "moves": [
          "Il décrit une stratégie sur une page puis les expériences qui la mettront à l’épreuve.",
          "Les résultats sont comparés aux attentes plutôt qu’aux tâches accomplies.",
          "L’analyse oriente la prochaine action et alimente une communication responsable aux parties prenantes."
        ],
        "lesson": "Un rapport court doit permettre une décision, y compris celle de ne pas poursuivre la stratégie.",
        "yourTurn": "Quelle preuve vous ferait abandonner votre stratégie préférée ?"
      },
      "workshop": {
        "goal": "Rédigez votre plan d’expérience puis le compte rendu d’un sprint ; conservez chaque version.",
        "fields": [
          {
            "id": "hypothesis",
            "label": "Hypothèse réfutable",
            "placeholder": "Si [action], alors [comportement mesurable] pour [public]."
          },
          {
            "id": "protocol",
            "label": "Protocole et seuil fixés avant le test",
            "placeholder": "Échantillon, durée, mesure, seuil, budget et responsable."
          },
          {
            "id": "results",
            "label": "Résultats, limites et surprises",
            "placeholder": "Ce qui a été mesuré, ce qui manque, ce qui contredit l’hypothèse."
          },
          {
            "id": "decision",
            "label": "Décision et prochain sprint",
            "placeholder": "Continuer, modifier ou arrêter ; contrainte à travailler et prochaine date."
          },
          {
            "id": "report",
            "label": "Message aux parties prenantes",
            "placeholder": "Traction, test, apprentissage, prochaine action et aide précise demandée."
          }
        ]
      }
    }
  ],
  "scenarios": [
    {
      "id": "s1",
      "stepId": "traction",
      "situation": "Votre équipe a livré vingt fonctions. Cela prouve-t-il la traction ?",
      "options": [
        "Oui, chaque fonction équivaut à un client.",
        "Non : il faut observer les comportements clients et la valeur monétisable retenue.",
        "Oui, si le développement a été coûteux."
      ],
      "correct": 1,
      "feedback": "L’activité interne n’est pas une mesure suffisante du progrès du modèle."
    },
    {
      "id": "s2",
      "stepId": "traction",
      "situation": "Vous comparez revenu et Throughput. Quelle distinction gardez-vous ?",
      "options": [
        "Le Throughput économique tient compte des coûts totalement variables.",
        "Ce sont toujours deux noms strictement identiques.",
        "Le Throughput est seulement le nombre d’abonnés sur les réseaux."
      ],
      "correct": 0,
      "feedback": "Le débit économique n’est pas le simple revenu brut."
    },
    {
      "id": "s3",
      "stepId": "usine",
      "situation": "Pour votre service, l’inscription ne livre encore aucune valeur. Que définir comme activation ?",
      "options": [
        "Le clic sur une publicité.",
        "L’ouverture de la page de prix.",
        "L’action qui prouve que le client reçoit une première valeur."
      ],
      "correct": 2,
      "feedback": "L’activation doit correspondre au résultat utile, pas à une étape administrative."
    },
    {
      "id": "s4",
      "stepId": "usine",
      "situation": "Votre commerce vend un produit acheté rarement. Comment définir la rétention ?",
      "options": [
        "Exiger une connexion quotidienne.",
        "Utiliser un délai de retour adapté au cycle naturel d’achat.",
        "Copier les métriques d’un réseau social."
      ],
      "correct": 1,
      "feedback": "Le flux de valeur dépend du modèle et du rythme réel des clients."
    },
    {
      "id": "s5",
      "stepId": "cohortes",
      "situation": "Vous comparez une cohorte de janvier à 30 jours et celle arrivée hier. Que faire ?",
      "options": [
        "Attendre une fenêtre comparable et utiliser les mêmes événements et dénominateurs.",
        "Déclarer la nouvelle cohorte moins performante.",
        "Comparer seulement le total cumulé des inscriptions."
      ],
      "correct": 0,
      "feedback": "Une comparaison à âge égal évite de confondre maturité et performance."
    },
    {
      "id": "s6",
      "stepId": "cohortes",
      "situation": "Les inscriptions cumulées montent, mais la conversion des nouvelles cohortes baisse. Que conclure ?",
      "options": [
        "Tout va bien, le total monte.",
        "Il faut ignorer les cohortes.",
        "La vue cumulée masque un problème à analyser par groupe et avec le terrain."
      ],
      "correct": 2,
      "feedback": "Une hausse cumulée peut cacher une dégradation des comportements récents."
    },
    {
      "id": "s7",
      "stepId": "contrainte",
      "situation": "Beaucoup de prospects arrivent mais attendent longtemps leur première valeur. Quelle priorité ?",
      "options": [
        "Acheter davantage de trafic sans examiner le flux.",
        "Vérifier la contrainte d’activation ou de livraison et sa cause.",
        "Optimiser la couleur du logo."
      ],
      "correct": 1,
      "feedback": "Le débit global peut être limité après l’acquisition."
    },
    {
      "id": "s8",
      "stepId": "contrainte",
      "situation": "Un taux est le plus faible de votre tableau. Est-ce forcément la contrainte ?",
      "options": [
        "Non : il faut considérer volumes, délais, valeur et effet sur le flux global.",
        "Oui, quel que soit le contexte.",
        "Non, il faut choisir le maillon le plus facile à améliorer."
      ],
      "correct": 0,
      "feedback": "Une contrainte se juge par son impact global, pas par un taux isolé."
    },
    {
      "id": "s9",
      "stepId": "sprint",
      "situation": "Quel protocole réduit le biais de confirmation ?",
      "options": [
        "Choisir le seuil après avoir vu les chiffres.",
        "Ne montrer que les clients satisfaits.",
        "Fixer hypothèse, mesure et seuil avant le test, puis chercher aussi la contradiction."
      ],
      "correct": 2,
      "feedback": "Les critères définis avant le test rendent le résultat interprétable."
    },
    {
      "id": "s10",
      "stepId": "sprint",
      "situation": "À la fin du sprint, votre test contredit l’hypothèse. Que présenter ?",
      "options": [
        "Une liste de tâches terminées uniquement.",
        "Résultats, limites, apprentissage et décision pour le prochain sprint.",
        "Un succès inventé pour rassurer les partenaires."
      ],
      "correct": 1,
      "feedback": "Rendre compte signifie permettre une décision honnête, pas masquer l’échec."
    }
  ],
  "further": [
    {
      "title": "Archétypes de modèle",
      "chapter": "Chapitre 1",
      "idea": "Adaptez valeur, cycle client et mesure à un modèle direct, multi-acteurs ou de place de marché."
    },
    {
      "title": "Plan de validation sur une page",
      "chapter": "Chapitre 7",
      "idea": "Reliez une stratégie à un objectif mesurable, des contraintes et des expériences réfutables."
    },
    {
      "title": "Communication responsable",
      "chapter": "Chapitre 11",
      "idea": "Demandez une aide précise en présentant le progrès réel, ses limites et le prochain pari."
    }
  ]
};
