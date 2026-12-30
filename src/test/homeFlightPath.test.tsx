import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import HomeFlightPath from "@/components/home/HomeFlightPath";

vi.mock("react-i18next", () => ({ useTranslation: () => ({ t: (key: string) => key }) }));

const setup = () => render(<MemoryRouter><HomeFlightPath /></MemoryRouter>);

describe("home journey interaction", () => {
  it("keeps the chosen stage and exposes its tools directly", () => {
    setup();
    const stage = screen.getByRole("button", { name: "home.path.stages.test.name" });
    fireEvent.click(stage);
    expect(stage).toHaveAttribute("aria-current", "step");
    expect(within(screen.getByTestId("journey-panel")).getByRole("link", { name: "home.path.actions.mvp" })).toHaveAttribute("href", "/pole-strategique");
    fireEvent.click(screen.getByRole("button", { name: "home.path.play" }));
    expect(screen.getByRole("button", { name: "home.path.pause" })).toBeInTheDocument();
    expect(stage).toHaveAttribute("aria-current", "step");
  });
});
