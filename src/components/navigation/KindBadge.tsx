import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { CONTENT_KINDS, type ContentKind } from "./navConfig";

const KIND_STYLE: Record<ContentKind, string> = {
  A: "border-pole-academy/30 bg-pole-academy/10 text-pole-academy",
  P: "border-pole-legal/30 bg-pole-legal/10 text-pole-legal",
  O: "border-pole-ai/30 bg-pole-ai/10 text-pole-ai",
};

/** Letter showing the nature of a content: A (Académie), P (Parcours), O (Outils). */
export const KindBadge = ({ kind, className }: { kind: ContentKind; className?: string }) => {
  const { t } = useTranslation();
  const def = CONTENT_KINDS.find((k) => k.kind === kind)!;
  const label = t(def.labelKey, def.label);
  return (
    <span
      data-kind={kind}
      title={label}
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs font-bold leading-none",
        KIND_STYLE[kind],
        className
      )}
    >
      <span aria-hidden>{kind}</span>
      <span className="sr-only">{label} : </span>
    </span>
  );
};

/** Legend explaining the three letters. */
export const KindLegend = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground", className)} data-testid="kind-legend">
      <span className="font-medium">{t("nav.kindLegend", "Nature du contenu")}</span>
      {CONTENT_KINDS.map((k) => (
        <span key={k.kind} className="inline-flex items-center gap-1.5">
          <KindBadge kind={k.kind} />
          {t(k.labelKey, k.label)}
        </span>
      ))}
    </div>
  );
};

export default KindBadge;
