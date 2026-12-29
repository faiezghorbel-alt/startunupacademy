// Data room checklist and cap table template offered by the "Métriques & Croissance"
// course, as CSV files that open in Notion, Google Sheets or a spreadsheet.

export const DATA_ROOM_ACCESS = ["1. Présentation", "2. Après confidentialité", "3. Avant signature"] as const;

export const DATA_ROOM: { folder: string; document: string; access: (typeof DATA_ROOM_ACCESS)[number] }[] = [
  { folder: "Projet", document: "Présentation (pitch deck)", access: "1. Présentation" },
  { folder: "Projet", document: "Résumé d’une page et demande de financement", access: "1. Présentation" },
  { folder: "Métriques", document: "Tableau de bord mensuel avec définitions", access: "1. Présentation" },
  { folder: "Métriques", document: "Cohortes de rétention et calcul LTV / CAC", access: "2. Après confidentialité" },
  { folder: "Finances", document: "États financiers et relevés des 24 derniers mois (ou depuis la création)", access: "2. Après confidentialité" },
  { folder: "Finances", document: "Prévisionnel de trésorerie sur 18 à 24 mois et usage des fonds", access: "2. Après confidentialité" },
  { folder: "Capital", document: "Cap table entièrement diluée et scénario du tour", access: "2. Après confidentialité" },
  { folder: "Capital", document: "Pacte d’associés, promesses d’actions et titres convertibles", access: "3. Avant signature" },
  { folder: "Société", document: "Statuts, extrait du Registre national des entreprises et identifiant fiscal", access: "2. Après confidentialité" },
  { folder: "Société", document: "Procès-verbaux des assemblées et décisions", access: "3. Avant signature" },
  { folder: "Société", document: "Label Startup Act, le cas échéant", access: "2. Après confidentialité" },
  { folder: "Clients", document: "Contrats, pilotes et lettres d’intention", access: "2. Après confidentialité" },
  { folder: "Équipe", document: "Organigramme, contrats de travail et plan de recrutement", access: "3. Avant signature" },
  { folder: "Propriété intellectuelle", document: "Cessions de droits (salariés et prestataires), marques, noms de domaine", access: "3. Avant signature" },
  { folder: "Conformité", document: "Déclarations fiscales et sociales (CNSS)", access: "3. Avant signature" },
  { folder: "Conformité", document: "Protection des données personnelles et autorisations du secteur", access: "3. Avant signature" },
];

export function toCsv(rows: (string | number)[][]) {
  return rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
}

export const dataRoomCsv = () =>
  toCsv([
    ["Dossier", "Document", "Accès", "Responsable", "Statut", "Lien"],
    ...DATA_ROOM.map((d) => [d.folder, d.document, d.access, "", "À préparer", ""]),
  ]);

/** Fictional example of the course: 300 000 DT raised on 1 200 000 DT pre-money, 10 % pool. */
export const CAP_TABLE_EXAMPLE = [
  { holder: "Fondatrice A", category: "Fondateur", shares: 4200, invested: 0 },
  { holder: "Fondateur B", category: "Fondateur", shares: 2800, invested: 0 },
  { holder: "Pool salariés (non attribué)", category: "Pool", shares: 1000, invested: 0 },
  { holder: "Investisseur amorçage", category: "Investisseur", shares: 2000, invested: 300000 },
];

export function capTableCsv() {
  const total = CAP_TABLE_EXAMPLE.reduce((sum, row) => sum + row.shares, 0);
  return toCsv([
    ["Actionnaire (exemple fictif)", "Catégorie", "Actions", "Part (%)", "Montant investi (DT)"],
    ...CAP_TABLE_EXAMPLE.map((r) => [r.holder, r.category, r.shares, (r.shares / total) * 100, r.invested]),
    ["Total", "", total, 100, CAP_TABLE_EXAMPLE.reduce((sum, r) => sum + r.invested, 0)],
  ]);
}

export function downloadCsv(filename: string, csv: string) {
  // The byte order mark keeps accents readable in spreadsheets.
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
