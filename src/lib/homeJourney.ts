/** The five stations of the home page journey, from idea to growth, each with its shortcuts into the platform. */

export interface JourneyStation {
  id: "idea" | "model" | "test" | "launch" | "growth";
  /** Position on the flight path, in % of its width and height. */
  x: number;
  y: number;
  line: string;
  /** Home translation keys under `home.path.actions`, with the page each one opens. */
  actions: { key: string; to: string }[];
  /** Course that supports this stage (secondary; opens with its access code). */
  course: { title: string; to: string };
}

export const STATIONS: JourneyStation[] = [
  {
    id: "idea",
    x: 10,
    y: 76,
    line: "pole-line-academy",
    actions: [
      { key: "cofounders", to: "/cofounders" },
      { key: "team", to: "/c-chief" },
      { key: "cockpit", to: "/dashboard" },
    ],
    course: { title: "Effectuation", to: "/formation/effectuation" },
  },
  {
    id: "model",
    x: 30,
    y: 66,
    line: "pole-line-ai",
    actions: [
      { key: "canvas", to: "/communaute/lean-canvas-lab" },
      { key: "market", to: "/market-intelligence" },
      { key: "partners", to: "/annuaire" },
    ],
    course: { title: "Business Model", to: "/formation/business-model" },
  },
  {
    id: "test",
    x: 50,
    y: 56,
    line: "pole-line-ai",
    actions: [
      { key: "mvp", to: "/pole-strategique" },
      { key: "feedback", to: "/communaute" },
      { key: "events", to: "/evenements" },
    ],
    course: { title: "Lean Canvas / Running Lean", to: "/formation/lean-canvas" },
  },
  {
    id: "launch",
    x: 70,
    y: 46,
    line: "pole-line-legal",
    actions: [
      { key: "startupAct", to: "/ecosysteme" },
      { key: "compliance", to: "/profil/conformite" },
      { key: "partners", to: "/annuaire" },
    ],
    course: { title: "Montage des startups", to: "/formation/startup-montage" },
  },
  {
    id: "growth",
    x: 90,
    y: 38,
    line: "pole-line-green",
    actions: [
      { key: "funding", to: "/financement" },
      { key: "dealroom", to: "/deal-room" },
      { key: "marketplace", to: "/marketplace" },
    ],
    course: { title: "Scaling Lean", to: "/formation/scaling-lean" },
  },
];

/** Smooth path between two stations, in a 1000 × 200 drawing. */
export const segmentPath = (from: JourneyStation, to: JourneyStation) => {
  const [x1, y1, x2, y2] = [from.x * 10, from.y * 2, to.x * 10, to.y * 2];
  return `M ${x1} ${y1} C ${x1 + 100} ${y1}, ${x2 - 100} ${y2}, ${x2} ${y2}`;
};
