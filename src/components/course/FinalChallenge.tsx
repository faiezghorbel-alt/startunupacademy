import { useState } from "react";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, Download, Lock, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import type { useCourseCompletion } from "@/hooks/useCourse";
import { gradeAssessment, PASS_SCORE, type Course } from "@/lib/course";
import { downloadCertificatePdf } from "./coursePdf";
import { cn } from "@/lib/utils";

interface Props {
  course: Course;
  completion: ReturnType<typeof useCourseCompletion>;
  onReview: (stepId: string) => void;
}

const FinalChallenge = ({ course, completion, onReview }: Props) => {
  const { user, loading } = useAuth();
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  if (loading) return null;

  if (!user) {
    return (
      <div className="rounded-2xl border bg-card p-8 text-center">
        <Lock className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
        <h2 className="text-xl font-bold">Connectez-vous pour passer le défi final</h2>
        <p className="mx-auto mb-5 mt-2 max-w-md text-muted-foreground">
          La formation reste libre. Un compte permet d'enregistrer votre réussite.
        </p>
        <Button asChild><Link to="/auth">Se connecter</Link></Button>
      </div>
    );
  }

  const result = gradeAssessment(course.scenarios, picks);
  const name = (user.user_metadata?.full_name as string | undefined) || user.email || "Apprenant";

  const restart = () => {
    setIndex(0);
    setPicks({});
    setRevealed(false);
    setFinished(false);
    completion.record.reset();
  };

  if (finished) {
    return (
      <div className="space-y-5 rounded-2xl border bg-card p-6 text-center md:p-10">
        <Award className={cn("mx-auto h-14 w-14", result.passed ? "text-gold" : "text-muted-foreground")} />
        <div>
          <p className="text-4xl font-bold">{result.score} %</p>
          <p className="mt-1 text-muted-foreground">
            {result.correct} bonnes décisions sur {result.total} · seuil : {PASS_SCORE} %
          </p>
        </div>
        <h2 className="text-2xl font-bold">
          {result.passed ? "Défi réussi" : "Pas encore : revoyez puis recommencez"}
        </h2>

        {result.passed && (
          <div role="status" className="text-sm">
            {completion.record.isPending && <p>Enregistrement de votre réussite…</p>}
            {completion.record.isSuccess && (
              <p className="text-status-success">
                Réussite enregistrée. Le Pôle Stratégique vous est ouvert.
              </p>
            )}
            {completion.record.isError && (
              <div className="space-y-2">
                <p className="text-destructive">Votre réussite n'a pas pu être enregistrée.</p>
                <Button variant="outline" size="sm" onClick={() => completion.record.mutate(result.score)}>
                  Réessayer
                </Button>
              </div>
            )}
          </div>
        )}

        {result.stepsToReview.length > 0 && (
          <div>
            <p className="mb-2 text-sm font-medium">À revoir</p>
            <div className="flex flex-wrap justify-center gap-2">
              {course.steps
                .filter((s) => result.stepsToReview.includes(s.id))
                .map((s) => (
                  <Button key={s.id} variant="outline" size="sm" onClick={() => onReview(s.id)}>
                    {s.principle}
                  </Button>
                ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          {result.passed && completion.record.isSuccess && (
            <>
              <Button onClick={() => downloadCertificatePdf(course, name, result.score, new Date().toISOString())}>
                <Download className="me-2 h-4 w-4" /> Mon attestation
              </Button>
              <Button variant="outline" asChild><Link to="/pole-strategique">Aller au Pôle Stratégique</Link></Button>
            </>
          )}
          <Button variant={result.passed ? "ghost" : "default"} onClick={restart}>
            <RotateCcw className="me-2 h-4 w-4" /> Recommencer
          </Button>
        </div>
      </div>
    );
  }

  const scenario = course.scenarios[index];
  const picked = picks[scenario.id];
  const last = index === course.scenarios.length - 1;

  const next = () => {
    if (last) {
      setFinished(true);
      if (result.passed) completion.record.mutate(result.score);
      return;
    }
    setIndex(index + 1);
    setRevealed(false);
  };

  return (
    <div className="space-y-5 rounded-2xl border bg-card p-5 md:p-8">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">
          Décision {index + 1} sur {course.scenarios.length}
        </p>
        <Progress value={((index + (revealed ? 1 : 0)) / course.scenarios.length) * 100} />
      </div>
      <h2 id="scenario" className="text-lg font-semibold md:text-xl">{scenario.situation}</h2>
      <div role="radiogroup" aria-labelledby="scenario" className="space-y-3">
        {scenario.options.map((option, i) => {
          const right = revealed && i === scenario.correct;
          const wrong = revealed && i === picked && i !== scenario.correct;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={picked === i}
              disabled={revealed}
              onClick={() => setPicks({ ...picks, [scenario.id]: i })}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border-2 p-4 text-start transition-colors",
                !revealed && "hover:border-pole-academy/50",
                picked === i && !revealed && "border-pole-academy bg-pole-academy/10",
                right && "border-status-success bg-status-success/10",
                wrong && "border-status-danger bg-status-danger/10",
              )}
            >
              <span className="flex-1">{option}</span>
              {right && <CheckCircle2 className="h-5 w-5 shrink-0 text-status-success" aria-label="Bonne réponse" />}
              {wrong && <XCircle className="h-5 w-5 shrink-0 text-status-danger" aria-label="Votre réponse" />}
            </button>
          );
        })}
      </div>
      {revealed && (
        <p role="status" className="rounded-xl bg-muted p-4 text-sm">
          <span className="font-semibold">{picked === scenario.correct ? "Juste. " : "Pas tout à fait. "}</span>
          {scenario.feedback}
        </p>
      )}
      <div className="flex justify-end">
        {revealed ? (
          <Button onClick={next}>{last ? "Voir mon résultat" : "Décision suivante"}</Button>
        ) : (
          <Button onClick={() => setRevealed(true)} disabled={picked === undefined}>Valider ma décision</Button>
        )}
      </div>
    </div>
  );
};

export default FinalChallenge;
