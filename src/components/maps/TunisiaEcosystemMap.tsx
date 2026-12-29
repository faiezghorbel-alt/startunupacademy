import { useMemo, useState } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TUNISIA_BOUNDARIES } from "@/data/tunisiaBoundaries";

export interface EcosystemMapProps {
  /** key = governorate name, value = numeric metric (e.g. users) */
  values?: Record<string, number>;
  /** highlight a single governorate (e.g. user's) */
  highlight?: string | null;
  onSelect?: (name: string) => void;
  label?: string;
  height?: number;
  /** Extra line shown in the tooltip, per governorate (e.g. a rate). */
  details?: Record<string, string>;
}

/**
 * Geographic boundaries and bubble map of the 24 Tunisian governorates.
 * Markers are placed inside their governorate, in the same projection.
 */
export const TunisiaEcosystemMap = ({ values = {}, highlight, onSelect, label = "Activité", height = 520, details }: EcosystemMapProps) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const max = useMemo(() => Math.max(0, ...Object.values(values)), [values]);

  const colorFor = (v: number) => {
    if (v <= 0) return "hsl(var(--muted))";
    const t = Math.min(1, v / max);
    // blend from muted to primary via opacity on primary
    return `hsl(var(--primary) / ${0.15 + t * 0.85})`;
  };

  const radiusFor = (v: number) => v <= 0 ? 2.5 : 3 + Math.sqrt(v / max) * 7;

  return (
    <div className="relative w-full overflow-hidden rounded-lg border bg-muted/20" style={{ height }} data-testid="tunisia-map">
      <TransformWrapper minScale={1} maxScale={6} smooth wheel={{ step: 0.002 }} doubleClick={{ disabled: true }} panning={{ velocityDisabled: true }}>
        {({ zoomIn, zoomOut, resetTransform }) => <>
        <TransformComponent wrapperStyle={{ width: "100%", height: "100%", touchAction: "none" }} contentStyle={{ width: "100%", height: "100%" }}>
      <svg viewBox="0 0 300 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Carte de la Tunisie par gouvernorat">
        {TUNISIA_BOUNDARIES.map((g) => {
          const v = values[g.name] ?? 0;
          const isHigh = highlight === g.name;
          const isHov = hovered === g.name;
          return (
            <g key={g.name} className="cursor-pointer outline-none" role="button" tabIndex={0} aria-label={g.name} aria-pressed={isHigh} onFocus={() => setHovered(g.name)} onBlur={() => setHovered(null)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect?.(g.name); } }} onMouseEnter={() => setHovered(g.name)} onMouseLeave={() => setHovered(null)} onClick={() => onSelect?.(g.name)}>
              <title>{g.name} — {label} : {v}{details?.[g.name] ? ` · ${details[g.name]}` : ""}</title>
              <path d={g.path} fill={isHigh ? "hsl(var(--cta) / 0.2)" : isHov ? "hsl(var(--primary) / 0.18)" : "hsl(var(--muted))"} stroke={isHigh ? "hsl(var(--cta))" : isHov ? "hsl(var(--primary))" : "hsl(var(--foreground) / 0.35)"} strokeWidth={isHigh || isHov ? 1.5 : 0.6} vectorEffect="non-scaling-stroke" fillRule="evenodd" />
              <circle
                cx={g.center[0]}
                cy={g.center[1]}
                r={radiusFor(v)}
                fill={colorFor(v)}
                stroke={isHigh ? "hsl(var(--cta))" : "hsl(var(--primary) / 0.6)"}
                strokeWidth={isHigh ? 1.5 : 0.6}
                pointerEvents="none"
              />
            </g>
          );
        })}
      </svg>
        </TransformComponent>
        <div className="absolute top-2 start-2 flex flex-col gap-1">
          <Button variant="outline" size="icon" aria-label="Agrandir la carte" onClick={() => zoomIn()}><Plus /></Button>
          <Button variant="outline" size="icon" aria-label="Réduire la carte" onClick={() => zoomOut()}><Minus /></Button>
          <Button variant="outline" size="icon" aria-label="Réinitialiser la carte" onClick={() => resetTransform()}><RotateCcw /></Button>
        </div>
        </>}
      </TransformWrapper>

      {hovered && (
        <div className="pointer-events-none absolute top-2 end-2 max-w-[65%] bg-card border rounded-md px-3 py-2 text-xs shadow-md" role="status">
          <div className="font-semibold">{hovered}</div>
          <div className="text-muted-foreground">
            {label}: <span className="font-mono">{values[hovered] ?? 0}</span>
          </div>
          {details?.[hovered] && <div className="text-muted-foreground">{details[hovered]}</div>}
        </div>
      )}

      {/* Legend */}
      <div className="pointer-events-none absolute bottom-8 start-2 flex items-center gap-2 text-xs bg-card/80 backdrop-blur rounded-md px-2 py-1 border">
        <span className="text-muted-foreground">0</span>
        <div className="w-24 h-2 rounded" style={{ background: "linear-gradient(to right, hsl(var(--muted)), hsl(var(--primary)))" }} />
        <span className="text-muted-foreground">{max > 0 ? max : "Aucune activité"}</span>
      </div>
      <a className="absolute bottom-2 start-2 text-[10px] text-muted-foreground underline" href="https://www.geoboundaries.org/api/current/gbOpen/TUN/ADM1/" target="_blank" rel="noopener noreferrer">geoBoundaries · © OpenStreetMap · ODbL</a>
    </div>
  );
};

export default TunisiaEcosystemMap;
