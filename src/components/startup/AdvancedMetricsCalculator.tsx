import { useState } from "react";
import { Calculator, CheckCircle2, AlertTriangle, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProjectContextBadge from "@/components/shared/ProjectContextBadge";
import { useProjectContext } from "@/hooks/useProjectContext";
import {
  ECOSYSTEMS,
  METRICS,
  PHASES,
  SECTORS,
  formatMetric,
  meetsTarget,
  patternsForSector,
  phaseForProductStage,
  readInputs,
  sectorKeyFor,
  type EcosystemId,
  type Phase,
} from "@/lib/patternMetrics";
import { TUNISIA_GOVERNORATES } from "@/data/tunisiaGovernorates";
import { cn } from "@/lib/utils";

/** Indicative ranges kept from the first calculator, for its original types only. */
const RANGES: Record<string, Record<string, [string, string, string]>> = {
  "ltv-cac": { saas: ["> 3x", "2-3x", "< 2x"], marketplace: ["> 2x", "1,5-2x", "< 1,5x"], circular: ["> 2,5x", "1,5-2,5x", "< 1,5x"], "product-service": ["> 4x", "2-4x", "< 2x"], freemium: ["> 3x", "2-3x", "< 2x"], impact: ["> 2x", "1,5-2x", "< 1,5x"] },
  "cac-payback": { saas: ["< 12 mois", "12-18 mois", "> 18 mois"], marketplace: ["< 6 mois", "6-12 mois", "> 12 mois"], circular: ["< 18 mois", "18-24 mois", "> 24 mois"], "product-service": ["< 12 mois", "12-18 mois", "> 18 mois"], freemium: ["< 6 mois", "6-12 mois", "> 12 mois"], impact: ["< 18 mois", "18-24 mois", "> 24 mois"] },
  "unit-economics": { saas: ["> 1000 DT", "500-1000 DT", "< 500 DT"], marketplace: ["> 200 DT", "50-200 DT", "< 50 DT"], circular: ["> 500 DT", "200-500 DT", "< 200 DT"], "product-service": ["> 800 DT", "400-800 DT", "< 400 DT"], freemium: ["> 300 DT", "100-300 DT", "< 100 DT"], impact: ["> 400 DT", "150-400 DT", "< 150 DT"] },
  runway: { saas: ["> 18 mois", "12-18 mois", "< 12 mois"], marketplace: ["> 18 mois", "12-18 mois", "< 12 mois"], circular: ["> 24 mois", "12-24 mois", "< 12 mois"], "product-service": ["> 18 mois", "12-18 mois", "< 12 mois"], freemium: ["> 18 mois", "12-18 mois", "< 12 mois"], impact: ["> 24 mois", "18-24 mois", "< 18 mois"] },
  nrr: { saas: ["> 120 %", "100-120 %", "< 100 %"], marketplace: ["> 110 %", "100-110 %", "< 100 %"], circular: ["> 105 %", "95-105 %", "< 95 %"], "product-service": ["> 115 %", "100-115 %", "< 100 %"], freemium: ["> 110 %", "100-110 %", "< 100 %"], impact: ["> 105 %", "95-105 %", "< 95 %"] },
  sroi: { saas: ["> 2:1", "1-2:1", "< 1:1"], marketplace: ["> 2:1", "1-2:1", "< 1:1"], circular: ["> 4:1", "2-4:1", "< 2:1"], "product-service": ["> 3:1", "1,5-3:1", "< 1,5:1"], freemium: ["> 2:1", "1-2:1", "< 1:1"], impact: ["> 5:1", "3-5:1", "< 3:1"] },
};

const metricById = (id: string) => METRICS.find((m) => m.id === id)!;
const choice = (selected: boolean) =>
  cn(
    "rounded-xl border p-3 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    selected ? "border-cta bg-cta/10 ring-1 ring-cta" : "bg-card hover:bg-accent",
  );

export const AdvancedMetricsCalculator = () => {
  const { active } = useProjectContext();
  const [pickedPhase, setPhase] = useState<Phase | null>(null);
  const [pickedSector, setSector] = useState<string | null>(null);
  const [pickedEcosystem, setEcosystem] = useState<EcosystemId | null>(null);
  const [pickedPattern, setPattern] = useState<string | null>(null);
  const [pickedMetric, setMetric] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [targets, setTargets] = useState<Record<string, string>>({});

  // Until the founder chooses, the phase, sector and ecosystem follow the active project.
  const phase = pickedPhase ?? phaseForProductStage(active?.productStage) ?? "probleme";
  const governorate = TUNISIA_GOVERNORATES.find((g) => g.name === active?.governorate);
  const ecosystemId = pickedEcosystem ?? (governorate ? "region" : "communaute");
  const ecosystem = ECOSYSTEMS.find((e) => e.id === ecosystemId)!;
  const sectorId = pickedSector ?? sectorKeyFor(active?.sector) ?? "all";
  const sector = SECTORS.find((e) => e.id === sectorId);
  const patterns = patternsForSector(sector?.id ?? null);
  const pattern = patterns.find((x) => x.id === pickedPattern) ?? patterns[0];
  const focus = metricById(pattern.focus[phase]);
  const ecosystemFocus = metricById(ecosystem.focus[phase]);
  const available = [...pattern.metrics, ...ecosystem.metrics];
  const metric = pickedMetric && available.includes(pickedMetric) ? metricById(pickedMetric) : focus;
  const metricGroups = [
    { title: "Mon modèle", label: "Métriques du modèle", ids: pattern.metrics },
    { title: `Mon écosystème : ${ecosystem.name}`, label: "Métriques de l’écosystème", ids: ecosystem.metrics },
  ];

  const { values: numbers, missing } = readInputs(metric, values);
  const complete = missing.length === 0;
  const result = complete ? metric.compute(numbers) : null;
  const targetText = (targets[metric.id] ?? "").replace(/\s/g, "").replace(",", ".");
  const target = targetText && Number.isFinite(Number(targetText)) ? Number(targetText) : null;
  const reached = result !== null && target !== null ? meetsTarget(metric, result, target) : null;
  const range = RANGES[metric.id]?.[pattern.id];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold md:text-3xl">Métriques × Business Model</h2>
        <p className="text-muted-foreground">
          Choisissez votre phase, votre écosystème (communauté, région ou pays) et votre modèle : le calculateur vous indique les métriques à suivre en priorité.
        </p>
        <ProjectContextBadge compact />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">1. Ma phase et mon écosystème</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3" role="group" aria-label="Phase du projet">
            {PHASES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={phase === item.id}
                className={choice(phase === item.id)}
                onClick={() => {
                  setPhase(item.id);
                  setMetric(null);
                }}
              >
                <span className="block font-semibold">{item.label}</span>
                <span className="block text-xs text-muted-foreground">{item.question}</span>
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-3" role="group" aria-label="Écosystème">
            {ECOSYSTEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={ecosystem.id === item.id}
                className={choice(ecosystem.id === item.id)}
                onClick={() => {
                  setEcosystem(item.id);
                  setMetric(null);
                }}
              >
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-xs text-muted-foreground">{item.question}</span>
              </button>
            ))}
          </div>
          <p className="rounded-xl bg-muted p-3 text-sm">
            {ecosystem.watch}
            {ecosystem.id === "region" && governorate && (
              <span className="mt-1 block font-medium">
                Votre projet : {governorate.name} (région {governorate.region}).
              </span>
            )}
          </p>
          <div className="space-y-2">
            <Label htmlFor="sector">Secteur d’activité</Label>
            <Select
              value={sectorId}
              onValueChange={(value) => {
                setSector(value);
                setPattern(null);
                setMetric(null);
              }}
            >
              <SelectTrigger id="sector">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les secteurs</SelectItem>
                {SECTORS.map((e) => (
                  <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {sector && <p className="text-sm text-muted-foreground">{sector.watch}</p>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">2. Mon modèle</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="group" aria-label="Modèle d’affaires">
            {patterns.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={pattern.id === item.id}
                className={choice(pattern.id === item.id)}
                onClick={() => {
                  setPattern(item.id);
                  setMetric(null);
                }}
              >
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-xs text-muted-foreground">{item.description}</span>
                {sector?.patterns.includes(item.id) && (
                  <Badge variant="academy" className="mt-2">Conseillé ici</Badge>
                )}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Exemples : {pattern.examples}.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">3. Mes métriques</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1 rounded-xl border border-pole-academy/30 bg-pole-academy/10 p-3 text-sm" role="status">
            <p>
              <Target className="me-2 inline h-4 w-4" />
              En phase {PHASES.find((x) => x.id === phase)!.label}, suivez d’abord : <strong>{focus.name}</strong>
            </p>
            <p className="ps-6">
              Dans votre écosystème ({ecosystem.name}) : <strong>{ecosystemFocus.name}</strong>
            </p>
          </div>
          {metricGroups.map((group) => (
            <div key={group.label} className="space-y-2">
              <p className="text-sm font-medium">{group.title}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={group.label}>
                {group.ids.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={metric.id === id}
                    className={cn(choice(metric.id === id), "px-3 py-2 text-sm")}
                    onClick={() => setMetric(id)}
                  >
                    {metricById(id).name}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-xl bg-muted p-3">
            <p className="text-sm font-medium">{metric.formula}</p>
            <p className="mt-1 text-sm text-muted-foreground">{metric.note}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {metric.inputs.map((input) => (
              <div key={input.id} className="space-y-2">
                <Label htmlFor={`calc-${input.id}`}>
                  {input.label}
                  {input.suffix && ` (${input.suffix})`}
                </Label>
                <Input
                  id={`calc-${input.id}`}
                  inputMode="decimal"
                  placeholder={`Ex. ${input.placeholder}`}
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValues((prev) => ({ ...prev, [input.id]: e.target.value }))}
                />
              </div>
            ))}
            <div className="space-y-2">
              <Label htmlFor="calc-target">
                Mon objectif, facultatif ({metric.better === "higher" ? "au moins" : "au plus"})
              </Label>
              <Input
                id="calc-target"
                inputMode="decimal"
                placeholder={metric.unit === "nombre" ? "Nombre visé" : `En ${metric.unit === "x" ? "fois" : metric.unit}`}
                value={targets[metric.id] ?? ""}
                onChange={(e) => setTargets((prev) => ({ ...prev, [metric.id]: e.target.value }))}
              />
            </div>
          </div>

          <div
            data-testid="calc-result"
            aria-live="polite"
            className={cn(
              "rounded-xl border-2 p-5 text-center",
              reached === true && "border-status-success bg-status-success/10",
              reached === false && "border-status-warning bg-status-warning/10",
            )}
          >
            {!complete ? (
              <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Calculator className="h-4 w-4" /> Remplissez les {metric.inputs.length} champs pour voir le résultat.
              </p>
            ) : result === null ? (
              <p className="font-medium">
                {metric.id === "runway"
                  ? "Vos revenus couvrent vos dépenses : pas de limite de trésorerie à ce rythme."
                  : "Calcul impossible avec ces chiffres : le diviseur doit être supérieur à zéro."}
              </p>
            ) : (
              <>
                <p className="text-sm text-muted-foreground">{metric.name}</p>
                <p className="text-4xl font-bold">{formatMetric(result, metric.unit)}</p>
                {reached !== null && (
                  <p className="mt-2 flex items-center justify-center gap-2 text-sm font-medium">
                    {reached ? <CheckCircle2 className="h-4 w-4 text-status-success" /> : <AlertTriangle className="h-4 w-4" />}
                    {reached ? "Objectif atteint." : "Objectif non atteint : cherchez la contrainte avant d’accélérer."}
                  </p>
                )}
              </>
            )}
          </div>

          {range && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Repères indicatifs, à adapter à votre marché</p>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                {(["Bon", "Attention", "Critique"] as const).map((label, index) => (
                  <div key={label} className="rounded-lg border p-2">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-semibold">{range[index]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedMetricsCalculator;
