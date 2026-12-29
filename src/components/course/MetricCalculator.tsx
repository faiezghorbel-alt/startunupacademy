import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  INPUTS,
  METRICS,
  calcKey,
  computeFromAnswers,
  exampleFigure,
  formatValue,
  inputsOf,
  readNumber,
  type GrowthInput,
  type GrowthMetric,
  type MetricId,
} from "@/lib/growthMetrics";
import { cn } from "@/lib/utils";

const TONES = {
  success: "border-status-success/40 bg-status-success/10",
  warning: "border-status-warning/40 bg-status-warning/10",
  danger: "border-status-danger/40 bg-status-danger/10",
};

const Result = ({ id, answers }: { id: MetricId; answers: Record<string, string> }) => {
  const metric: GrowthMetric = METRICS[id];
  const { missing, value } = computeFromAnswers(id, answers);
  const reading = value === null ? undefined : metric.reading?.(value);
  return (
    <li className={cn("rounded-xl border p-3 text-sm", reading ? TONES[reading.tone] : "bg-card")} data-testid={`metric-${id}`}>
      <p className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="font-medium">{metric.name}</span>
        {value !== null && <strong className="text-lg">{formatValue(value, metric.unit)}</strong>}
      </p>
      {value === null && (
        <p className="text-muted-foreground">
          {missing ? "Complétez les chiffres ci-dessus." : "Pas de résultat avec ces chiffres (division par zéro ou valeur impossible)."}
        </p>
      )}
      {reading && <p>{reading.text}</p>}
    </li>
  );
};

interface Props {
  ids: MetricId[];
  answers: Record<string, string>;
  disabled: boolean;
  onChange: (field: string, value: string) => void;
}

/** The step's figures, entered once and shared by every formula that needs them. */
const MetricCalculator = ({ ids, answers, disabled, onChange }: Props) => (
  <section aria-label="Calculateur" className="space-y-4 rounded-2xl border bg-muted/30 p-4">
    <div>
      <h3 className="text-lg font-semibold">Calculateur</h3>
      <p className="text-sm text-muted-foreground">Les valeurs grisées sont celles de l’exemple : saisissez les vôtres.</p>
    </div>
    <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {inputsOf(ids).map((key) => {
        const field: GrowthInput = INPUTS[key];
        const name = calcKey(key);
        const raw = answers[name] ?? "";
        const invalid = raw.trim() !== "" && readNumber(raw, field.negative) === null;
        return (
          <div key={key} className="space-y-1">
            <Label htmlFor={name}>
              {field.label}
              {field.suffix ? ` (${field.suffix})` : ""}
            </Label>
            <Input
              id={name}
              value={raw}
              placeholder={exampleFigure(key).replace(` ${field.suffix}`, "")}
              inputMode="decimal"
              maxLength={20}
              disabled={disabled}
              aria-invalid={invalid}
              onChange={(e) => onChange(name, e.target.value)}
            />
            {invalid && <p className="text-xs text-destructive">Entrez un nombre{field.negative ? "" : " positif"}.</p>}
          </div>
        );
      })}
    </div>
    <ul className="grid gap-2 sm:grid-cols-2" aria-live="polite">
      {ids.map((id) => (
        <Result key={id} id={id} answers={answers} />
      ))}
    </ul>
  </section>
);

/** Everything the learner has already calculated, gathered on one page. */
export const MetricSummary = ({ ids, answers }: { ids: MetricId[]; answers: Record<string, string> }) => {
  const done = ids.filter((id) => computeFromAnswers(id, answers).value !== null);
  return (
    <section aria-label="Mes résultats" className="space-y-3 rounded-2xl border bg-muted/30 p-4">
      <h3 className="text-lg font-semibold">Mes résultats calculés</h3>
      {done.length ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {done.map((id) => (
            <Result key={id} id={id} answers={answers} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">Remplissez les calculateurs des étapes précédentes : vos résultats apparaîtront ici.</p>
      )}
    </section>
  );
};

export default MetricCalculator;
