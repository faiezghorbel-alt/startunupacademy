import { lazy, Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { TunisiaEcosystemMap, type EcosystemMapProps } from "./TunisiaEcosystemMap";
import type { MarketplaceMapProps } from "./TunisiaMarketplaceMap";

// The street map (Leaflet) is only downloaded when the marketplace mode is shown.
const TunisiaMarketplaceMap = lazy(() => import("./TunisiaMarketplaceMap"));

export type TunisiaMapProps =
  | ({ mode: "ecosystem" } & EcosystemMapProps)
  | ({ mode: "marketplace" } & MarketplaceMapProps);

/**
 * The one map of Tunisia.
 * - mode="ecosystem": a value per governorate (bubbles), for the equity dashboards.
 * - mode="marketplace": startups pinned on a street map.
 */
export function TunisiaMap(props: TunisiaMapProps) {
  if (props.mode === "marketplace") {
    return (
      <Suspense fallback={<Skeleton className="h-[500px] rounded-2xl" />}>
        <TunisiaMarketplaceMap startups={props.startups} />
      </Suspense>
    );
  }
  const { mode: _mode, ...rest } = props;
  return <TunisiaEcosystemMap {...rest} />;
}

export default TunisiaMap;
