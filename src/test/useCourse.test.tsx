import { describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

const auth = vi.hoisted(() => ({ user: null, loading: true }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => auth }));
vi.mock("@/hooks/useProjectContext", () => ({ useProjectContext: () => ({ active: null, loading: false }) }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: vi.fn() } }));
import { useCourseWorkbook } from "@/hooks/useCourse";

describe("workbook session loading", () => {
  it("keeps inputs unavailable until the session is known, so typing cannot be lost on hydration", () => {
    const client = new QueryClient();
    const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    const { result, rerender } = renderHook(() => useCourseWorkbook("scaling-lean"), { wrapper });
    expect(result.current.ready).toBe(false);
    auth.loading = false;
    rerender();
    expect(result.current.ready).toBe(true);
  });
});