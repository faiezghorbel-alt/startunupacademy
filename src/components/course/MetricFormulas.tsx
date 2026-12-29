import { EXAMPLE, METRICS, exampleFigure, formatValue, type GrowthMetric, type MetricId } from "@/lib/growthMetrics";

/** Each formula of a step with its worked example, computed like the calculator. */
const MetricFormulas = ({ ids }: { ids: MetricId[] }) => (
  <section aria-label="Formules et exemple de calcul" className="space-y-3">
    <h3 className="text-lg font-semibold">Formules et exemple de calcul</h3>
    <ul className="grid gap-3 lg:grid-cols-2">
      {ids.map((id) => {
        const metric: GrowthMetric = METRICS[id];
        const result = metric.compute(EXAMPLE);
        return (
          <li key={id} className="min-w-0 space-y-2 rounded-xl border bg-card p-4 text-sm">
            <h4 className="font-semibold">{metric.name}</h4>
            <p className="rounded-lg bg-muted p-2 font-medium">{metric.formula}</p>
            {result !== null && (
              <p className="break-words text-muted-foreground">
                Exemple : {metric.show(exampleFigure)} = <strong className="text-foreground">{formatValue(result, metric.unit)}</strong>
              </p>
            )}
            {metric.note && <p className="text-muted-foreground">{metric.note}</p>}
          </li>
        );
      })}
    </ul>
  </section>
);

export default MetricFormulas;
