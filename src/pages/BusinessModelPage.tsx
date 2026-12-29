import { useState } from "react";
import { ArrowLeft, Grid3X3, PlayCircle } from "lucide-react";
import CoursePlayer from "@/components/course/CoursePlayer";
import DownloadableResources from "@/components/DownloadableResources";
import PatternsSpace from "@/components/patterns/PatternsSpace";
import GreenBMPresentation from "@/components/GreenBMPresentation";
import BMCGuidePresentation from "@/components/BMCGuidePresentation";
import BMInnovationPresentation from "@/components/BMInnovationPresentation";
import EntrepreneuriatDurablePresentation from "@/components/EntrepreneuriatDurablePresentation";
import { Button } from "@/components/ui/button";
import { businessModelCourse } from "@/data/courses/businessModel";

const DECKS = [
  { id: "bmc-guide", title: "Guide pratique du Business Model Canvas", detail: "Les 9 blocs, exercices et cas" },
  { id: "bm-innovation", title: "Innovation de business model", detail: "Proposition de valeur, 4V et mise en œuvre" },
  { id: "green", title: "Entrepreneuriat vert", detail: "Canevas vert, circularité et mesure d’impact" },
  { id: "durable", title: "Entrepreneuriat durable", detail: "Modèles et pratiques durables" },
] as const;

type Deck = (typeof DECKS)[number]["id"];

const BusinessModelPage = () => {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [showPatterns, setShowPatterns] = useState(false);
  const close = () => setDeck(null);

  if (deck === "bmc-guide") return <BMCGuidePresentation onClose={close} />;
  if (deck === "bm-innovation") return <BMInnovationPresentation onClose={close} />;
  if (deck === "durable") return <EntrepreneuriatDurablePresentation onClose={close} />;
  if (deck === "green") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-6">
          <Button variant="ghost" onClick={close} className="mb-4 gap-2">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> Retour à la formation
          </Button>
          <GreenBMPresentation />
        </div>
      </div>
    );
  }

  return (
    <CoursePlayer
      course={businessModelCourse}
      related={{ title: "Continuer avec Lean Canvas", href: "/formation/lean-canvas" }}
      resources={
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {DECKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDeck(item.id);
                  window.scrollTo(0, 0);
                }}
                className="flex items-center gap-3 rounded-xl border bg-card p-4 text-start transition-colors hover:border-pole-academy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PlayCircle className="h-8 w-8 shrink-0 text-pole-academy" />
                <span>
                  <span className="block font-semibold">{item.title}</span>
                  <span className="block text-sm text-muted-foreground">{item.detail}</span>
                </span>
              </button>
            ))}
          </div>
          <Button variant="outline" aria-expanded={showPatterns} onClick={() => setShowPatterns((open) => !open)}>
            <Grid3X3 className="me-2 h-4 w-4" />
            {showPatterns ? "Masquer la bibliothèque de modèles" : "Ouvrir la bibliothèque de modèles"}
          </Button>
          {showPatterns && <PatternsSpace />}
          <DownloadableResources />
        </div>
      }
    />
  );
};

export default BusinessModelPage;
