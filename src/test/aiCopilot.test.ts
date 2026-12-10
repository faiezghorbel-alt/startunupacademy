import { describe, it, expect } from "vitest";
import {
  buildCopilotRequest,
  clampPanelWidth,
  COPILOT_MODES,
  copilotHiddenOn,
  historyKey,
  modeConfig,
  modeForPath,
  parseSse,
  projectContextLine,
  withProjectContext,
  type CopilotMessage,
  type CopilotProject,
} from "@/lib/aiCopilot";

const project: CopilotProject = { projectId: "p1", source: "incubation", name: "AgriSmart", sector: "Agritech", productStage: "mvp", capitalStage: "seed", governorate: "Sfax", bmValidated: true };
const chat: CopilotMessage[] = [
  { id: "1", role: "user", content: "Bonjour" },
  { id: "2", role: "assistant", content: "Bonjour !" },
  { id: "3", role: "user", content: "Et ensuite ?" },
];

describe("copilot mode chosen from the page", () => {
  it("Lean Canvas and Business Model pages open the Business Model architect", () => {
    expect(modeForPath("/formation/lean-canvas")).toBe("business-model");
    expect(modeForPath("/formation/business-model")).toBe("business-model");
    expect(modeForPath("/communaute/lean-canvas-lab")).toBe("business-model");
  });
  it("MVP Validator and Scrum pages open the Lean & field validation coach", () => {
    expect(modeForPath("/pole-strategique/abc")).toBe("validation");
    expect(modeForPath("/strategic-console/abc")).toBe("validation");
    expect(modeForPath("/dashboard", "?tab=execution")).toBe("validation");
  });
  it("Startup Act, legal and funding pages open the Tunisian ecosystem expert", () => {
    expect(modeForPath("/formation/startup-montage")).toBe("ecosystem");
    expect(modeForPath("/financement")).toBe("ecosystem");
    expect(modeForPath("/profil/conformite")).toBe("ecosystem");
    expect(modeForPath("/dashboard", "?tab=legal")).toBe("ecosystem");
    expect(modeForPath("/dashboard", "?tab=funding")).toBe("ecosystem");
  });
  it("Academy and course pages open the tutor", () => {
    expect(modeForPath("/formations")).toBe("tutor");
    expect(modeForPath("/formation/growth-hacking")).toBe("tutor");
    expect(modeForPath("/fondements/effectuation")).toBe("tutor");
  });
  it("other pages open the general strategist", () => {
    expect(modeForPath("/")).toBe("strategist");
    expect(modeForPath("/dashboard")).toBe("strategist");
    expect(modeForPath("/formationsX")).toBe("strategist");
  });
});

describe("copilot modes", () => {
  it("offers exactly 3 quick prompts per mode, including the requested ones", () => {
    for (const m of COPILOT_MODES) expect(m.prompts).toHaveLength(3);
    expect(modeConfig("ecosystem").prompts[0].label).toBe("Évaluer mes critères Startup Act");
    expect(modeConfig("business-model").prompts[0].label).toBe("Critiquer mon Lean Canvas");
    expect(modeConfig("validation").prompts[0].label).toBe("Générer 5 questions Mom Test");
  });

  it("routes each mode to its backend function, keeping every specialised one in use", () => {
    const fn = (mode: Parameters<typeof buildCopilotRequest>[0]) => buildCopilotRequest(mode, chat, project).fn;
    expect(fn("strategist")).toBe("strategic-orchestrator");
    expect(fn("ecosystem")).toBe("strategic-orchestrator");
    expect(fn("business-model")).toBe("lean-canvas-chatbot");
    expect(fn("validation")).toBe("mvp-chatbot");
    expect(fn("tutor")).toBe("formation-chatbot");
    expect(fn("investment")).toBe("invest-chatbot");
    expect(fn("patterns")).toBe("patterns-assistant");
    expect(fn("market")).toBe("market-intelligence-chatbot");
  });

  it("sends each function the body it expects", () => {
    const tutor = buildCopilotRequest("tutor", chat, project, { formation: { name: "Growth Hacking", context: "AARRR" } });
    expect(tutor.body).toMatchObject({ formationName: "Growth Hacking", formationContext: "AARRR" });
    expect(buildCopilotRequest("tutor", chat, null).body.formationName).toBe("Parcours StarTunUp Academy");

    expect(buildCopilotRequest("patterns", chat, project, { patternSpace: "sustainable" }).body.space).toBe("sustainable");
    expect(buildCopilotRequest("investment", chat, project).body.projectContext).toEqual({ projectName: "AgriSmart", sector: "Agritech", startupStage: "seed" });

    const eco = buildCopilotRequest("ecosystem", chat, project);
    expect(eco.body.type).toBe("strategic_consultation");
    expect(eco.body.prompt).toContain("Startup Act");
    expect(eco.body.prompt).toContain("AgriSmart");
    expect(eco.body.prompt).toContain("Et ensuite ?");

    const market = buildCopilotRequest("market", chat, project, {}, "stress-test");
    expect(market.stream).toBe(false);
    expect(market.body.analysisType).toBe("stress-test");
    expect((market.body.sources as any[])[0].content).toContain("AgriSmart");
  });
});

describe("active project context", () => {
  it("describes the active project in one line", () => {
    expect(projectContextLine(project)).toBe("[Projet actif : AgriSmart · secteur Agritech · stade produit mvp · stade de financement seed · gouvernorat Sfax · modèle économique validé]");
    expect(projectContextLine(null)).toBe("");
  });
  it("adds it to the first user message only", () => {
    const out = withProjectContext(chat, project);
    expect(out[0].content.startsWith("[Projet actif : AgriSmart")).toBe(true);
    expect(out[0].content.endsWith("Bonjour")).toBe(true);
    expect(out[2].content).toBe("Et ensuite ?");
    expect(withProjectContext(chat, null)[0].content).toBe("Bonjour");
  });
  it("keeps one history per project and mode", () => {
    expect(historyKey("p1", "tutor")).not.toBe(historyKey("p2", "tutor"));
    expect(historyKey("p1", "tutor")).not.toBe(historyKey("p1", "validation"));
    expect(historyKey(null, "tutor")).toBe("copilot:history:sans-projet:tutor");
  });
});

describe("copilot helpers", () => {
  it("reads a streamed answer and keeps an unfinished line for the next chunk", () => {
    const line = (t: string) => `data: ${JSON.stringify({ choices: [{ delta: { content: t } }] })}\n`;
    const a = parseSse(line("Bon") + ": ping\n" + 'data: {"choices":[{"delta":{"con');
    expect(a.deltas).toEqual(["Bon"]);
    expect(a.done).toBe(false);
    const b = parseSse(a.rest + 'tent":"jour"}}]}\n' + "data: [DONE]\n");
    expect(b.deltas).toEqual(["jour"]);
    expect(b.done).toBe(true);
  });
  it("keeps the panel width within its limits and the screen", () => {
    expect(clampPanelWidth(100, 1280)).toBe(360);
    expect(clampPanelWidth(2000, 1280)).toBe(760);
    expect(clampPanelWidth(700, 600)).toBe(552);
  });
  it("hides the floating button on sign-in and admin pages only", () => {
    expect(copilotHiddenOn("/auth")).toBe(true);
    expect(copilotHiddenOn("/admin")).toBe(true);
    expect(copilotHiddenOn("/dashboard")).toBe(false);
  });
});
