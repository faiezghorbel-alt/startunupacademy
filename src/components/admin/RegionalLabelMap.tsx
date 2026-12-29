import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TunisiaMap } from "@/components/maps/TunisiaMap";
import { regionalCross, zoneSummary, type RegionStat } from "@/lib/regionalEquity";

const fmtRate = (s: RegionStat) => (s.rate === null ? "—" : `${s.rate}%`);

/** Interactive map crossing projects per governorate with the Startup Act labelling rate. */
export default function RegionalLabelMap() {
  const [selected, setSelected] = useState<string | null>(null);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin", "regional-label-map"],
    queryFn: async () => {
      const [stats, legal, profiles] = await Promise.all([
        (supabase as any).from("regional_equity_stats").select("governorate,projects_count"),
        supabase.from("startup_legal_compliance").select("user_id,startup_act_verified"),
        supabase.from("profiles").select("user_id,wilaya"),
      ]);
      if (stats.error) throw stats.error;
      if (legal.error) throw legal.error;
      const wilaya = new Map((profiles.data || []).map((p: any) => [p.user_id, p.wilaya]));
      const projects = Object.fromEntries(((stats.data as any[]) || []).map((r) => [r.governorate, Number(r.projects_count) || 0]));
      return regionalCross(projects, (legal.data || []).map((l) => ({ governorate: wilaya.get(l.user_id) ?? null, verified: l.startup_act_verified })));
    },
  });

  const stats = data || [];
  const zones = useMemo(() => zoneSummary(stats), [stats]);
  const values = useMemo(() => Object.fromEntries(stats.map((s) => [s.name, s.projects])), [stats]);
  const details = useMemo(() => Object.fromEntries(stats.map((s) => [s.name, `Labellisation : ${fmtRate(s)}`])), [stats]);
  const focus = stats.find((s) => s.name === selected) || null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> Projets et labellisation par gouvernorat</CardTitle>
        <CardDescription>Taille des bulles : nombre de projets. Sélectionnez un gouvernorat pour son taux de labellisation Startup Act.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[420px] w-full" />
        ) : isError ? (
          <p role="alert" className="text-sm text-status-danger">Les données régionales n'ont pas pu être chargées.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <TunisiaMap mode="ecosystem" values={values} details={details} label="Projets" highlight={selected} onSelect={setSelected} height={420} />
            <div className="min-w-0 space-y-4">
              <div className="rounded-md border border-border/60 p-4" data-testid="regional-focus" aria-live="polite">
                {focus ? (
                  <>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Gouvernorat sélectionné</p>
                    <p className="text-xl font-bold">{focus.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {focus.projects} projet{focus.projects > 1 ? "s" : ""} · {focus.labeled}/{focus.files} dossier{focus.files > 1 ? "s" : ""} labellisé{focus.labeled > 1 ? "s" : ""} · taux {fmtRate(focus)}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">Aucun gouvernorat sélectionné.</p>
                )}
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone</TableHead>
                    <TableHead className="text-end">Projets</TableHead>
                    <TableHead className="text-end">Dossiers labellisés</TableHead>
                    <TableHead className="text-end">Taux de labellisation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {zones.map((z) => (
                    <TableRow key={z.name} data-testid={`zone-${z.name}`}>
                      <TableCell className="font-medium">{z.name}</TableCell>
                      <TableCell className="text-end tabular-nums">{z.projects}</TableCell>
                      <TableCell className="text-end tabular-nums">{z.labeled}/{z.files}</TableCell>
                      <TableCell className="text-end tabular-nums">{fmtRate(z)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-xs text-muted-foreground">
                Régions intérieures : Nord-Ouest, Centre-Ouest et Sud-Ouest. Taux = dossiers au label vérifié / dossiers juridiques du gouvernorat.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
