// Deck written from the Academy's original library of mental models.
import type { Deck } from "@/lib/deck";
import { cards, ch, flow, matrix, msg, nums, pts, story, table, vs } from "./dsl";

const deck: Deck = {
  slug: "mental-models",
  title: "Modèles mentaux : mieux décider",
  subtitle: "Les outils de pensée de la bibliothèque StarTunUp, regroupés par situation du fondateur.",
  references: ["Support d’origine « Modèles mentaux » de l’Académie StarTunUp (bibliothèque et exemples)."],
  chapters: [
    ch("Pourquoi des modèles mentaux", "Support, introduction", [
      msg("Une boîte à outils", "Un modèle simplifie la réalité pour mieux raisonner ; en avoir plusieurs évite de tout voir avec le même marteau."),
      table("Six familles de la bibliothèque", ["Famille", "Quand l’ouvrir"], [
        ["Décisions", "Choisir sous incertitude"],
        ["Pensée critique", "Vérifier un raisonnement"],
        ["Systèmes", "Comprendre des effets en chaîne"],
        ["Stratégie", "Construire un avantage"],
        ["Productivité", "Organiser son temps"],
        ["Leadership", "Travailler avec les autres"],
      ]),
      pts("Comment s’en servir", ["Nommer la décision à prendre.", "Choisir deux modèles différents.", "Comparer leurs réponses.", "Noter la décision et la revoir plus tard."]),
    ]),
    ch("Penser clairement", "Support, pensée critique", [
      cards("Raisonner depuis la base", [
        ["Premiers principes", "Décomposer jusqu’aux faits, puis reconstruire."],
        ["Inversion", "Que faudrait-il faire pour échouer à coup sûr ?"],
        ["Rasoir d’Occam", "Préférer l’explication la plus simple qui suffit."],
        ["Rasoir de Hanlon", "Avant la malveillance, penser à l’erreur."],
        ["Cercle de compétence", "Savoir où l’on sait vraiment."],
        ["Second ordre", "Et ensuite, que se passe-t-il ?"],
      ]),
      table("Les pièges", ["Biais", "Parade"], [
        ["Confirmation", "Chercher ce qui contredit"],
        ["Conjonction", "Un scénario détaillé n’est pas plus probable"],
        ["Surapprentissage", "Ne pas tirer une règle de trois cas"],
        ["Erreur non forcée", "Éviter les fautes évitables avant de chercher l’exploit"],
      ]),
    ]),
    ch("Décider", "Support, décisions", [
      matrix("La matrice d’Eisenhower", "Urgence", "Importance", [
        ["Planifier", "Important, pas urgent."],
        ["Faire", "Important et urgent."],
        ["Abandonner", "Ni l’un ni l’autre."],
        ["Déléguer", "Urgent, pas important."],
      ]),
      cards("Risque et opportunité", [
        ["Asymétrie", "Peu à perdre, beaucoup à gagner."],
        ["De-risking", "Attaquer d’abord le plus gros risque."],
        ["Coût d’opportunité", "Ce que l’on abandonne en choisissant."],
        ["Antifragile", "Sortir plus fort des chocs."],
        ["MVP", "Tester petit avant de construire grand."],
        ["Maximum local", "Une petite colline peut cacher une montagne."],
      ]),
    ]),
    ch("Voir les systèmes", "Support, systèmes", [
      cards("Dynamiques", [
        ["Boucles de rétroaction", "Un effet renforce ou freine sa cause."],
        ["Effets de réseau", "La valeur croît avec le nombre d’utilisateurs."],
        ["Masse critique", "Le seuil où le mouvement s’entretient."],
        ["Effets de débordement", "Des conséquences sur des tiers."],
        ["Émergence", "Le tout fait plus que ses parties."],
      ]),
      vs("Penser au premier ou au second ordre", ["Premier ordre", ["« Baissons le prix pour vendre plus »", "S’arrête à l’effet immédiat"]], ["Second ordre", ["Les concurrents suivront-ils ?", "La marge paie-t-elle encore le service ?", "Quels clients attire-t-on ?"]], "Exemple fictif."),
      story("La boucle d’une place de marché (fictif)", "Plus d’artisans inscrits, plus de choix pour les clients.", ["Plus de clients attirent plus d’artisans.", "Sans contrôle de qualité, la boucle s’inverse.", "Mesurer les deux côtés."], "Toute boucle peut tourner dans les deux sens."),
    ]),
    ch("Stratégie et productivité", "Support, stratégie et productivité", [
      cards("Stratégie", [
        ["Avantage durable (moat)", "Ce qui protège des imitateurs."],
        ["Effet de levier", "Un effort qui produit beaucoup."],
        ["Intérêts composés", "Les petits gains réguliers s’accumulent."],
      ]),
      table("Productivité", ["Modèle", "Usage"], [
        ["Pareto (80/20)", "Repérer les quelques causes de la plupart des effets"],
        ["Loi de Parkinson", "Le travail remplit le temps donné : fixer des échéances"],
        ["Énergie d’activation", "Réduire l’effort pour commencer"],
        ["Fonction de forçage", "Une contrainte qui oblige à agir"],
      ]),
    ]),
    ch("Diriger et s’entraîner", "Support, leadership", [
      vs("Franchise radicale", ["Sans franchise", ["Flatterie ou silence", "Les problèmes grandissent"]], ["Avec franchise et soin", ["Dire vrai en montrant qu’on tient à la personne", "Des retours utiles et précis"]]),
      flow("Une décision avec des modèles", [
        ["Poser", "La question en une phrase."],
        ["Inverser", "Comment échouer ?"],
        ["Second ordre", "Les conséquences dans six mois."],
        ["Décider", "Et fixer une date de revue."],
      ]),
      nums("Votre journal de décisions", [["1", "décision par semaine"], ["2", "modèles appliqués"], ["30 j", "avant de relire"]], "Routine proposée par StarTunUp."),
    ]),
  ],
};

export default deck;
