// Deck written from the Academy's original C-CHIEF support.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "c-chief",
  title: "C-CHIEF : diriger et structurer une startup",
  subtitle: "Le dirigeant, les fonctions de direction, le conseil d’administration et le bon moment pour recruter.",
  references: [
    "Support d’origine « C-CHIEF » de l’Académie StarTunUp.",
    "Ouvrages cités par ce support : M. Blumberg, Startup CEO ; M. Blumberg et P. Birkeland, Startup CxO ; B. Feld et M. Blumberg, Startup Boards ; D. Slagen, Understanding Startup CEOs.",
  ],
  chapters: [
    ch("Comprendre le dirigeant", "Support, le CEO (D. Slagen)", [
      msg("Le rôle", "Définir la vision, construire la culture et guider l’équipe."),
      cards("Ce que vit un dirigeant de startup", [
        ["Il mise beaucoup", "Temps, argent, réputation."],
        ["Il persiste", "Face aux refus répétés."],
        ["Il entend tout", "Rumeurs, tensions et succès remontent à lui."],
        ["Il se souvient", "Des promesses et des échecs."],
        ["Il croit à la mission", "Une conviction contagieuse."],
        ["Il doit durer", "Santé et énergie sont des ressources."],
      ]),
      pts("Le soutenir utilement", ["Arriver avec une proposition, pas seulement un problème.", "Dire les mauvaises nouvelles tôt.", "Tenir ce que l’on promet.", "Protéger son temps sur l’essentiel."]),
      msg("Les premiers recrutés", "Ils forment le noyau de la culture : leur choix engage l’entreprise."),
    ]),
    ch("Les fonctions de direction", "Support, rôles (Blumberg et Birkeland)", [
      table("Direction et opérations", ["Rôle", "Mission"], [
        ["CEO", "Vision, culture, direction"],
        ["COO", "Traduire la vision en exécution"],
        ["CFO", "Stratégie financière, levées, santé financière"],
        ["CHRO", "Culture, talents, capital humain"],
        ["CLO", "Protéger juridiquement l’entreprise"],
      ]),
      table("Croissance et clients", ["Rôle", "Mission"], [
        ["CMO", "Marque, demande, positionnement"],
        ["CRO", "Toute la chaîne de revenus"],
        ["CBDO", "Partenariats et nouveaux marchés"],
        ["CCO", "Valeur client dans la durée"],
      ]),
      table("Produit, technologie et données", ["Rôle", "Mission"], [
        ["CTO", "Vision technologique et exécution"],
        ["CPO", "Vision produit et valeur client"],
        ["CDO", "Valeur des données pour décider"],
        ["CISO", "Protéger données et systèmes"],
      ], "Au début, une même personne tient plusieurs rôles."),
    ]),
    ch("Recruter au bon moment", "Support, temps partagé et diagnostic", [
      flow("Décider d’un recrutement", [
        ["Douleur", "Quelle fonction freine la croissance ?"],
        ["Essai", "Le fondateur la tient et l’apprend."],
        ["Temps partagé", "Une expertise à temps partiel."],
        ["Temps plein", "Quand le besoin est permanent et financé."],
      ]),
      vs("Temps partagé ou temps plein", ["Temps partagé", ["Expérience accessible tôt", "Coût maîtrisé", "Disponibilité limitée"]], ["Temps plein", ["Engagement total", "Construit une équipe", "Coût et risque plus élevés"]]),
      matrix("Diagnostiquer son équipe", "Compétence présente", "Importance actuelle", [
        ["Recruter", "Important et absent."],
        ["Renforcer", "Important et présent."],
        ["Attendre", "Secondaire et absent."],
        ["Déléguer", "Secondaire et présent."],
      ]),
      story("Un fondateur technique (fictif)", "Il fait tout : produit, ventes, finances. Les ventes stagnent.", ["Diagnostic : la fonction revenus manque.", "Six mois avec un directeur commercial à temps partagé.", "Définir le processus de vente puis recruter."], "Recruter pour une douleur précise, pas pour un titre."),
    ]),
    ch("Le conseil d’administration", "Support, Startup Boards (Feld et Blumberg)", [
      table("Qui siège", ["Membre", "Apport"], [
        ["Fondateurs", "La vision et le terrain"],
        ["Investisseurs", "Capital, réseau, expérience de croissance"],
        ["Indépendants", "Regard d’expert sans intérêt financier direct"],
      ]),
      flow("Une réunion utile", [
        ["Avant", "Envoyer les chiffres et les questions."],
        ["Pendant", "Décider et débattre, pas réciter."],
        ["Après", "Actions, responsables, dates."],
      ]),
      pts("Une bonne relation avec le conseil", ["Transparence sur les difficultés.", "Des demandes d’aide précises.", "Un conseil composé pour l’étape à venir.", "Des rôles et droits écrits."]),
      nums("Votre plan d’équipe", [["1", "diagnostic des fonctions"], ["1", "prochain recrutement justifié"], ["3", "questions pour le conseil"]]),
    ]),
  ],
};

export default deck;
