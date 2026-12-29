import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, PlayCircle } from "lucide-react";
import CoursePlayer from "@/components/course/CoursePlayer";
import GreenBMPresentation from "@/components/GreenBMPresentation";
import { Button } from "@/components/ui/button";
import { greenBusinessCourse } from "@/data/courses/greenBusiness";

const GreenBusinessPage = () => {
  const [deck, setDeck] = useState(false);

  if (deck) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-6">
          <Button variant="ghost" onClick={() => setDeck(false)} className="mb-4 gap-2">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> Retour à la formation
          </Button>
          <GreenBMPresentation />
        </div>
      </div>
    );
  }

  return (
    <CoursePlayer
      course={greenBusinessCourse}
      related={{ title: "Continuer avec Business Model", href: "/formation/business-model" }}
      resources={
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              setDeck(true);
              window.scrollTo(0, 0);
            }}
            className="flex w-full items-center gap-3 rounded-xl border bg-card p-4 text-start transition-colors hover:border-pole-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PlayCircle className="h-8 w-8 shrink-0 text-pole-green" />
            <span>
              <span className="block font-semibold">Entrepreneuriat vert</span>
              <span className="block text-sm text-muted-foreground">Canevas vert, circularité et mesure d’impact</span>
            </span>
          </button>
          <Button variant="outline" asChild>
            <Link to="/formation/scaling-lean">Calculer les indicateurs de mon écosystème</Link>
          </Button>
        </div>
      }
    />
  );
};

export default GreenBusinessPage;
