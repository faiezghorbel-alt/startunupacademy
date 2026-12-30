import type { DirectoryActor } from '@/lib/ecosystemDirectory';
/** Export the exact selection, including source status, without making the old records appear verified. */
export async function downloadDirectory(actors: DirectoryActor[], title: string) {
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')]);
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(19); doc.setTextColor(20, 30, 61); doc.text(title, 14, 18);
  doc.setFontSize(9); doc.text('StarTunUp Academy · Fiches localisées, non recensement exhaustif · Appels à vérifier', 14, 26);
  autoTable(doc, {
    startY: 33, head: [['Acteur', 'Catégorie / secteur', 'Localisation', 'Activité', 'Sources']],
    body: actors.map(a => [a.name, [a.category, a.sector].filter(Boolean).join(' / '), a.location, a.description, a.sources?.map(s => `${s.label}\n${s.url}`).join('\n') ? `Consultées le ${a.checkedAt}\n${a.sources!.map(s => s.url).join('\n')}` : 'Fiche d’origine : non vérifiée']),
    styles: { fontSize: 8, cellPadding: 3, overflow: 'linebreak' }, headStyles: { fillColor: [20, 30, 61] },
    columnStyles: { 0: { cellWidth: 32 }, 1: { cellWidth: 32 }, 2: { cellWidth: 40 }, 3: { cellWidth: 82 }, 4: { cellWidth: 82 } },
    margin: { left: 14, right: 14 },
  });
  doc.save(title.startsWith('Annuaire') ? 'annuaire-green.pdf' : 'mapping-ecosysteme.pdf');
}
