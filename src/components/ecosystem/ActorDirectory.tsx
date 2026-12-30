import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, MapPin, ExternalLink, ArrowUpRight, Download, CheckCircle2, Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import TunisiaMap from '@/components/maps/TunisiaMap';
import { TUNISIA_BOUNDARIES } from '@/data/tunisiaBoundaries';
import { filterDirectory, directoryMapValues, type DirectoryActor, type DirectoryFilters } from '@/lib/ecosystemDirectory';
import { cn } from '@/lib/utils';

interface Props { actors: DirectoryActor[]; space: 'green' | 'mapping' }
const PAGE_SIZE = 24;
const ActorDirectory = ({ actors, space }: Props) => {
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState<DirectoryActor | null>(null);
  const prefix = space === 'green' ? 'g-' : 'm-';
  const get = (key: string) => params.get(prefix + key) ?? '';
  const update = (key: string, value: string) => setParams(prev => {
    const next = new URLSearchParams(prev);
    value ? next.set(prefix + key, value) : next.delete(prefix + key);
    next.delete(prefix + 'page');
    return next;
  }, { replace: true });
  const filters: DirectoryFilters = { search: get('q'), category: get('category'), sector: get('sector'), geography: get('gov'), verified: get('source') === 'verified' };
  const filtered = filterDirectory(actors, filters);
  // Map is a geographic filter; keeping the other filters makes counts and visible records agree.
  const mapActors = filterDirectory(actors, { ...filters, geography: '' });
  const values = directoryMapValues(mapActors);
  const categories = useMemo(() => [...new Set(actors.map(a => a.category))].sort((a,b) => a.localeCompare(b, 'fr')), [actors]);
  const sectors = useMemo(() => [...new Set(actors.map(a => a.sector).filter(Boolean))].sort(), [actors]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const n = Number(get('page'));
  const current = Number.isInteger(n) && n > 0 ? Math.min(n, pages) : 1;
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const setPage = (p: number) => setParams(prev => { const next = new URLSearchParams(prev); next.set(prefix + 'page', String(p)); return next; });
  const clear = () => setParams(prev => { const next = new URLSearchParams(prev); [...next.keys()].filter(k => k.startsWith(prefix)).forEach(k => next.delete(k)); return next; });
  const green = space === 'green';
  const select = (label: string, key: string, options: { value: string; label: string }[]) => (
    <Select value={get(key) || 'all'} onValueChange={v => update(key, v === 'all' ? '' : v)}>
      <SelectTrigger aria-label={label} className="min-w-0 bg-card"><SelectValue placeholder={label} /></SelectTrigger>
      <SelectContent><SelectItem value="all">{label}</SelectItem>{options.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
    </Select>
  );
  return (
    <div className="space-y-6" data-testid={`directory-${space}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant={green ? 'green' : 'academy'}>{green ? 'Entrepreneuriat vert' : 'Écosystème tunisien'}</Badge>
          <h3 className="mt-3 text-2xl font-bold">{green ? 'Des acteurs pour votre transition' : 'Trouvez le bon interlocuteur'}</h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Explorez les fiches par activité et gouvernorat. Les sources consultées sont datées ; les informations anciennes restent signalées.</p>
        </div>
        <Button variant="outline" disabled={!filtered.length} onClick={() => import('./directoryPdf').then(m => m.downloadDirectory(filtered, green ? 'Annuaire Green' : 'Mapping de l’écosystème'))}>
          <Download className="me-2 h-4 w-4" /> Exporter la sélection
        </Button>
      </div>
      {green && <div className="grid gap-3 sm:grid-cols-2">
        {[['Green Business', '/formation/green-business'], ['Économie circulaire', '/formation/economie-circulaire']].map(([title, to]) => <Link key={to} to={to} className="flex items-center justify-between rounded-xl border bg-card p-4 text-sm font-semibold transition-colors hover:bg-accent"><span>{title}<span className="block text-xs font-normal text-muted-foreground">Formation et présentation détaillée</span></span><ArrowUpRight className="h-5 w-5 rtl:-rotate-90" /></Link>)}
      </div>}
      <div className="rounded-xl border bg-card p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input aria-label="Rechercher un acteur" placeholder="Nom, activité, lieu, phase…" value={get('q')} onChange={e => update('q', e.target.value)} className="ps-10" />
        </div>
        <div className={cn('mt-3 grid gap-3 sm:grid-cols-2', green ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
          {select('Toutes les catégories', 'category', categories.map(c => ({ value: c, label: c })))}
          {green && select('Tous les secteurs', 'sector', sectors.map(s => ({ value: s!, label: s! })))}
          {select('Tous les territoires', 'gov', [ ...TUNISIA_BOUNDARIES.map(g => ({ value: g.name, label: g.name })), { value: 'national', label: 'Couverture nationale' }, { value: 'unknown', label: 'Localisation à préciser' } ])}
          {select('Toutes les fiches', 'source', [{ value: 'verified', label: 'Sources consultées uniquement' }])}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <section aria-label="Répartition géographique" className="space-y-3">
          <div className="rounded-2xl border bg-card p-4 lg:sticky lg:top-28">
            <h4 className="font-semibold">La Tunisie, gouvernorat par gouvernorat</h4>
            <p className="mb-4 mt-1 text-xs text-muted-foreground">Cliquez sur une région pour filtrer les fiches. Agrandissez avec la molette ou les boutons.</p>
            <TunisiaMap mode="ecosystem" values={values} highlight={get('gov')} onSelect={g => update('gov', g === get('gov') ? '' : g)} label="Fiches localisées" height={460} />
            <p className="mt-3 text-xs text-muted-foreground">La carte compte les implantations déclarées, pas l’ensemble des acteurs présents. Un zéro signifie « aucune fiche ici », pas « aucun acteur ». Une structure peut figurer dans plusieurs gouvernorats.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant={get('gov') === 'national' ? 'default' : 'outline'} onClick={() => update('gov', get('gov') === 'national' ? '' : 'national')}>Couverture nationale ({mapActors.filter(a => a.national).length})</Button>
              <Button size="sm" variant="ghost" onClick={() => update('gov', '')}>Tous les territoires</Button>
            </div>
          </div>
        </section>
        <section aria-label="Fiches des acteurs" className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p role="status" className="text-sm"><strong>{filtered.length}</strong> fiche{filtered.length > 1 ? 's' : ''}{get('gov') && ` · ${get('gov') === 'national' ? 'Couverture nationale' : get('gov')}`}</p>
            {Object.values(filters).some(Boolean) && <Button variant="ghost" size="sm" onClick={clear}><X className="me-1 h-4 w-4" /> Effacer les filtres</Button>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {visible.map(a => <button type="button" key={a.id} aria-label={`Voir ${a.name}`} onClick={() => setSelected(a)} className="group flex min-w-0 flex-col rounded-xl border bg-card p-4 text-start transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <div className="flex items-start justify-between gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-bold text-primary">{a.symbol}</span><ArrowUpRight className="h-4 w-4 text-muted-foreground rtl:-rotate-90" /></div>
              <h4 className="mt-3 font-semibold">{a.name}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{a.category}{a.sector && ` · ${a.sector}`}</p>
              <p className="mb-4 mt-2 line-clamp-2 text-sm text-muted-foreground">{a.description}</p>
              <p className="mt-auto flex items-start gap-1.5 text-xs text-muted-foreground"><MapPin className="mt-0.5 h-3 w-3 shrink-0" />{a.national ? 'Couverture nationale' : a.location}</p>
              <p className="mt-2 text-xs">{a.checkedAt ? <span className="inline-flex items-center gap-1 text-status-success"><CheckCircle2 className="h-3 w-3" /> Source consultée · {a.checkedAt}</span> : <span className="text-muted-foreground">Fiche d’origine · à vérifier</span>}</p>
            </button>)}
          </div>
          {!visible.length && <div className="rounded-xl border border-dashed p-8 text-center"><p className="font-semibold">Aucune fiche pour ces critères</p><p className="mt-1 text-sm text-muted-foreground">Élargissez la recherche ou consultez la couverture nationale.</p><Button className="mt-3" variant="outline" onClick={clear}>Effacer les filtres</Button></div>}
          {pages > 1 && <div className="flex items-center justify-between gap-2"><Button variant="outline" size="sm" disabled={current === 1} onClick={() => setPage(current - 1)}>Précédente</Button><p className="text-xs text-muted-foreground">Page {current} / {pages}</p><Button size="sm" disabled={current === pages} onClick={() => setPage(current + 1)}>Suivante</Button></div>}
        </section>
      </div>
      <aside className="flex gap-3 rounded-xl border bg-muted/40 p-4 text-xs text-muted-foreground"><Info className="h-4 w-4 shrink-0" /><p>Les sources consultées confirment les informations indiquées, pas l’ouverture d’un appel ni une certification environnementale. Les fiches d’origine n’ont pas toutes été vérifiées. {green && <>GreenGate est une ressource de référence, sans affiliation avec StarTunUp. <a className="underline" href="https://greenovi.tn/2026/02/04/lancement-de-greengate-le-repertoire-des-acteurs-de-lecosysteme-entrepreneurial-vert-tunisien/" target="_blank" rel="noopener noreferrer">Présentation officielle de GreenGate</a>.</>}</p></aside>
      <Dialog open={!!selected} onOpenChange={open => !open && setSelected(null)}>
        <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] overflow-y-auto sm:max-w-xl">
          {selected && <>
            <DialogHeader><DialogTitle>{selected.name}</DialogTitle><DialogDescription>{selected.category}{selected.sector && ` · ${selected.sector}`}</DialogDescription></DialogHeader>
            <p className="text-sm">{selected.description}</p>
            <div className="flex flex-wrap gap-2">{selected.services.map(s => <Badge key={s} variant="secondary">{s}</Badge>)}</div>
            <p className="flex items-start gap-2 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{selected.location}</p>
            {selected.phase && <p className="text-sm">Phase : {selected.phase}</p>}{selected.duration && <p className="text-sm">Durée : {selected.duration}</p>}
            <div className="rounded-lg bg-muted p-3 text-sm">
              <h5 className="font-semibold">Sources et actualisation</h5>
              {selected.sources?.length ? <><p className="mt-1 text-xs text-muted-foreground">Consultées le {selected.checkedAt}</p><ul className="mt-2 space-y-2">{selected.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary underline">{s.label}<ExternalLink className="h-3 w-3" /></a></li>)}</ul></> : <p className="mt-1 text-xs text-muted-foreground">Fiche conservée du support d’origine. Activité et localisation non confirmées en ligne ; vérifiez avant toute démarche.</p>}
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </div>
  );
};
export default ActorDirectory;
