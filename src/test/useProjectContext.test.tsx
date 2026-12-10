import { describe, it, expect, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";

const rows = {
  incubation_projects: [
    { id: "a", name: "Alpha", sector: "Fintech", stage: "mvp", updated_at: "2026-02-01", current_step: 4 },
    { id: "b", name: "Beta", sector: "Agritech", stage: "ideation", updated_at: "2026-01-01", current_step: 1 },
  ],
  mvp_validator_projects: [],
  strategic_projects: [],
};

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) },
    from: (table: keyof typeof rows) => {
      const q: any = { select: () => q, eq: () => q, order: async () => ({ data: rows[table] }) };
      return q;
    },
  },
}));

import { useProjectContext } from "@/hooks/useProjectContext";

describe("active project", () => {
  it("is shared: switching it in one place updates every other consumer", async () => {
    const selector = renderHook(() => useProjectContext());
    const cockpit = renderHook(() => useProjectContext());
    await waitFor(() => expect(cockpit.result.current.active?.name).toBe("Alpha"));
    await waitFor(() => expect(selector.result.current.projects).toHaveLength(2));

    act(() => selector.result.current.setActiveId("b"));

    expect(cockpit.result.current.active?.name).toBe("Beta");
    expect(selector.result.current.active?.name).toBe("Beta");
    expect(localStorage.getItem("activeProjectId")).toBe("b");
  });
});
