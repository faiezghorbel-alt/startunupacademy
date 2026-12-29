import { Link } from "react-router-dom";
import { AlertTriangle, Check, History, Sparkles } from "lucide-react";
import CourseDiagram from "./CourseDiagram";
import MetricFormulas from "./MetricFormulas";
import MetricCalculator, { MetricSummary } from "./MetricCalculator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import ProjectContextBadge from "@/components/shared/ProjectContextBadge";
import type { useCourseWorkbook } from "@/hooks/useCourse";
import { affordableLoss, breakEven, stepProgress, type CourseStep } from "@/lib/course";
import { METRICS, computeFromAnswers, formatValue, type MetricId } from "@/lib/growthMetrics";

export const Essential = ({ step }: { step: CourseStep }) => (
  <div className="space-y-5">
    <p className="text-xl font-semibold leading-snug md:text-2xl">{step.essential.idea}</p>
    <ul className="grid gap-3 sm:grid-cols-2">
      {step.essential.points.map((point, i) => (
        <li key={point} className="flex gap-3 rounded-xl border bg-card p-4 text-sm leading-relaxed">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pole-academy/10 font-semibold text-pole-academy">
            {i + 1}
          </span>
          {point}
        </li>
      ))}
    </ul>
    <CourseDiagram diagram={step.essential.diagram} />
    {step.deep && (
      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-xl border bg-card p-4">
          <h3 className="mb-2 font-semibold">La méthode pas à pas</h3>
          <ol className="list-decimal space-y-1.5 ps-5 text-sm">
            {step.deep.method.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
        <section className="rounded-xl border bg-card p-4">
          <h3 className="mb-2 font-semibold">Exemple travaillé</h3>
          <p className="text-sm leading-relaxed">{step.deep.example}</p>
        </section>
      </div>
    )}
    {step.metrics && <MetricFormulas ids={step.metrics} />}
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-status-warning/40 bg-status-warning/10 p-4 text-sm">
        <p className="mb-1 flex items-center gap-2 font-semibold">
          <AlertTriangle className="h-4 w-4" /> Le piège à éviter
        </p>
        {step.essential.mistake}
      </div>
      <div className="rounded-xl border border-pole-academy/30 bg-pole-academy/5 p-4 text-sm">
        <p className="mb-1 flex items-center gap-2 font-semibold">
          <Sparkles className="h-4 w-4" /> À retenir
        </p>
        {step.essential.remember}
      </div>
    </div>
  </div>
);

export const Story = ({ step }: { step: CourseStep }) => (
  <div className="space-y-5">
    <div>
      <h3 className="text-xl font-semibold">{step.story.name}</h3>
      <p className="mt-1 text-muted-foreground">{step.story.context}</p>
    </div>
    <ol className="ms-3 space-y-4 border-s-2 border-pole-academy/30 ps-6">
      {step.story.moves.map((move, i) => (
        <li key={move} className="relative">
          <span className="absolute -start-[2.15rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-pole-academy bg-background text-[10px] font-bold">
            {i + 1}
          </span>
          {move}
        </li>
      ))}
    </ol>
    <blockquote className="rounded-xl border bg-card p-5 pole-line-academy">
      <p className="font-medium">{step.story.lesson}</p>
    </blockquote>
    <p className="rounded-xl bg-muted p-4 text-sm">
      <span className="font-semibold">À vous : </span>
      {step.story.yourTurn}
    </p>
  </div>
);

interface WorkshopProps {
  step: CourseStep;
  /** Every metric of the course, for the step that gathers the results. */
  courseMetrics: MetricId[];
  workbook: ReturnType<typeof useCourseWorkbook>;
}

const SAVE_LABEL = { idle: "", saving: "Enregistrement…", saved: "Enregistré", error: "Non enregistré" };

export const Workshop = ({ step, courseMetrics, workbook }: WorkshopProps) => {
  const { data, ready, loadFailed, signedIn, saveState } = workbook;
  const answers = data.current;
  const progress = stepProgress(step, answers);
  const loss = step.workshop.affordableLoss ? affordableLoss(answers) : null;
  const balance = step.workshop.breakEven ? breakEven(answers) : null;
  const results = (values: Record<string, string>) =>
    (step.metrics ?? []).flatMap((id) => {
      const { value } = computeFromAnswers(id, values);
      return value === null ? [] : [{ id, text: `${METRICS[id].name} : ${formatValue(value, METRICS[id].unit)}` }];
    });
  const versions = data.rounds
    .map((round, i) => ({ ...round, number: i + 1 }))
    .filter((round) => step.workshop.fields.some((f) => round.answers[f.id]?.trim()) || results(round.answers).length > 0)
    .reverse();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium">{step.workshop.goal}</p>
        <p className="text-sm text-muted-foreground" role="status">
          {progress.done}/{progress.total} remplis{SAVE_LABEL[saveState] && ` · ${SAVE_LABEL[saveState]}`}
        </p>
      </div>
      {signedIn ? (
        <ProjectContextBadge compact />
      ) : (
        <p className="rounded-xl border bg-muted p-4 text-sm">
          Vos réponses ne sont pas conservées.{" "}
          <Link to="/auth" className="font-semibold underline">Connectez-vous</Link> pour les enregistrer.
        </p>
      )}
      {loadFailed && (
        <p className="text-sm text-destructive">Impossible de charger votre carnet. Rechargez la page.</p>
      )}
      {saveState === "error" && (
        <Button variant="outline" size="sm" onClick={workbook.retry}>Réessayer l'enregistrement</Button>
      )}

      {step.workshop.summary && <MetricSummary ids={courseMetrics} answers={answers} />}
      {step.metrics && (
        <MetricCalculator ids={step.metrics} answers={answers} disabled={!ready} onChange={workbook.setAnswer} />
      )}

      <div className="grid gap-4 sm:grid-cols-6">
        {step.workshop.fields.map((field) => {
          const id = `${step.id}-${field.id}`;
          const props = {
            id,
            value: answers[field.id] ?? "",
            placeholder: field.placeholder,
            disabled: !ready,
            maxLength: 1500,
          };
          return (
            <div key={field.id} className={field.kind === "number" ? "space-y-2 sm:col-span-2" : "space-y-2 sm:col-span-6"}>
              <Label htmlFor={id}>{field.label}</Label>
              {field.kind === "number" ? (
                <Input {...props} inputMode="decimal" onChange={(e) => workbook.setAnswer(field.id, e.target.value)} />
              ) : (
                <Textarea {...props} rows={3} onChange={(e) => workbook.setAnswer(field.id, e.target.value)} />
              )}
            </div>
          );
        })}
      </div>

      {loss?.complete && (
        <p className="rounded-xl border border-pole-academy/30 bg-pole-academy/10 p-4 font-semibold">
          Votre plafond : {loss.money.toLocaleString("fr-FR")} DT et {loss.totalHours.toLocaleString("fr-FR")} heures sur{" "}
          {loss.weeks} semaines. Au-delà, on s'arrête ou on change.
        </p>
      )}

      {balance && (
        <p className="rounded-xl border border-pole-academy/30 bg-pole-academy/10 p-4 font-semibold" role="status">
          {balance.units === null
            ? "Chaque vente ne laisse aucune marge : revoyez le prix ou le coût avant d'aller plus loin."
            : `Marge par vente : ${balance.margin.toLocaleString("fr-FR")} DT. Seuil d'équilibre : ${balance.units.toLocaleString("fr-FR")} ventes par mois.`}
        </p>
      )}

      {step.deep && (
        <section className="rounded-xl bg-muted p-4 text-sm">
          <h3 className="mb-2 font-semibold">Avant de passer à la suite</h3>
          <ul className="space-y-1.5">
            {step.deep.checks.map((check) => (
              <li key={check} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-status-success" /> {check}
              </li>
            ))}
          </ul>
        </section>
      )}

      {versions.length > 0 && (
        <details className="rounded-xl border bg-card p-4 text-sm">
          <summary className="flex cursor-pointer items-center gap-2 font-semibold">
            <History className="h-4 w-4" /> Mes versions précédentes ({versions.length})
          </summary>
          {versions.map((round) => (
            <div key={round.number} className="mt-4 border-t pt-3">
              <p className="font-medium">
                Tour {round.number} · {new Date(round.savedAt).toLocaleDateString("fr-FR")}
              </p>
              {step.workshop.fields.map((f) =>
                round.answers[f.id]?.trim() ? (
                  <p key={f.id} className="mt-1 whitespace-pre-line">
                    <span className="text-muted-foreground">{f.label} : </span>
                    {round.answers[f.id]}
                  </p>
                ) : null,
              )}
              {results(round.answers).map((r) => (
                <p key={r.id} className="mt-1">{r.text}</p>
              ))}
            </div>
          ))}
        </details>
      )}
    </div>
  );
};
