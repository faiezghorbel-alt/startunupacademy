/** Access codes of the Academy courses: which pages need one, how codes look and how typed codes are read. */

export type CodeFormat = "mixed" | "pin" | "words";

export const CODE_FORMATS: { id: CodeFormat; label: string; example: string }[] = [
  { id: "mixed", label: "Lettres et chiffres", example: "EFF-7K4Q-9MXA" },
  { id: "pin", label: "Chiffres (PIN)", example: "4829-1573" },
  { id: "words", label: "Mots faciles à dicter", example: "JASMIN-OLIVE-PHARE-47" },
];

export interface ProtectedCourse {
  slug: string;
  path: string;
  title: string;
  prefix: string;
}

const course = (slug: string, title: string, prefix: string, path = `/formation/${slug}`): ProtectedCourse => ({
  slug,
  title,
  prefix,
  path,
});

/** Every course page. A course added to the app must be listed here (see courseAccess.test.ts). */
export const PROTECTED_COURSES: ProtectedCourse[] = [
  course("effectuation", "Effectuation", "EFF"),
  course("design-thinking", "Design Thinking", "DTH"),
  course("disciplined-entrepreneurship", "Disciplined Entrepreneurship", "DIS"),
  course("mental-models", "Mental Models", "MEN"),
  course("c-chief", "C-CHIEF : diriger l'équipe", "CCH"),
  course("fondements", "Fondements & Mom Test", "FDT", "/startups"),
  course("lean-canvas", "Lean Canvas / Running Lean", "LCV"),
  course("business-model", "Business Model", "BMD"),
  course("bm-comparison", "BMC vs Lean", "BMC"),
  course("green-business", "Green Business", "GRB"),
  course("economie-circulaire", "Économie circulaire", "ECI"),
  course("ai-business", "IA & Business", "AIB"),
  course("startup-montage", "Montage des startups", "MNT"),
  course("operating-model", "Operating Model", "OPM"),
  course("platform-strategy", "Platform Strategy", "PLT"),
  course("growth-hacking", "Growth Hacking", "GRH"),
  course("scaling-lean", "Scaling Lean", "SCL"),
  course("metriques-croissance", "Métriques & Croissance", "MTC"),
  course("croissance", "Croissance & métriques", "CRM"),
  course("startup-marketing", "Marketing des startups", "MKT"),
];

export const courseForPath = (pathname: string): ProtectedCourse | undefined => {
  const clean = pathname.replace(/\/+$/, "").toLowerCase();
  return PROTECTED_COURSES.find((c) => c.path === clean);
};

/** No 0/O, 1/I/L: codes are read aloud and copied by hand. */
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const WORDS = [
  "JASMIN", "OLIVE", "PHARE", "DUNE", "OASIS", "CEDRE", "CORAIL", "FALAISE", "GRENADE", "PALMIER",
  "SAFRAN", "AMANDE", "DATTE", "FIGUE", "MENTHE", "SOURCE", "COLLINE", "RIVAGE", "VOILE", "COMETE",
  "FUSEE", "ORBITE", "BOUSSOLE", "SOMMET", "SENTIER", "PONT", "ATELIER", "GRAINE", "RACINE", "BOURGEON",
  "MOISSON", "HORIZON", "AURORE", "ZENITH", "ARGILE", "CUIVRE", "AMBRE", "INDIGO", "MARBRE", "MOSAIQUE",
  "MEDINA", "PORTAIL", "LANTERNE", "CARAVANE", "BOUTURE", "ESSOR", "ELAN", "CAP",
];

/** Unbiased random integer in [0, max). */
const secureRandomInt = (max: number): number => {
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer);
  while (buffer[0] >= limit);
  return buffer[0] % max;
};

export function generateCode(format: CodeFormat, prefix: string, randomInt = secureRandomInt): string {
  const pick = (source: string | string[]) => source[randomInt(source.length)];
  const block = (source: string, length: number) => Array.from({ length }, () => pick(source)).join("");
  if (format === "pin") return `${block("0123456789", 4)}-${block("0123456789", 4)}`;
  if (format === "words") return `${pick(WORDS)}-${pick(WORDS)}-${pick(WORDS)}-${block("23456789", 2)}`;
  return `${prefix}-${block(LETTERS, 4)}-${block(LETTERS, 4)}`;
}

export function formatOfCode(code: string): CodeFormat {
  if (/^\d{4}-\d{4}$/.test(code)) return "pin";
  if (/^[A-Z]+-[A-Z]+-[A-Z]+-\d{2}$/.test(code)) return "words";
  return "mixed";
}

/** Reads a typed code the way it is stored: capitals, no accents, hyphens between blocks. */
export function normalizeCode(input: string): string {
  const code = input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase()
    .replace(/[\s_–—-]+/g, "-");
  return /^\d{8}$/.test(code) ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
}

const STORAGE_KEY = "startunup_course_codes";

/** Codes already accepted on this device, so a learner types each one once. They are re-checked on every visit. */
export function storedCodes(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function rememberCode(slug: string, code: string) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...storedCodes(), [slug]: code }));
  } catch {
    // Private mode: the code is simply asked again next time.
  }
}
