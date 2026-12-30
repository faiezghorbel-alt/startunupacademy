import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import JourneyVideo from "@/components/home/JourneyVideo";

vi.mock("react-i18next", () => ({ useTranslation: () => ({ t: (key: string) => key }) }));

describe("stage videos", () => {
  it("loads no video until requested, then exposes a muted controllable player", () => {
    const onPlay = vi.fn();
    const { container } = render(<JourneyVideo src="/scene.mp4" poster="/scene.webp" title="Idée" onPlay={onPlay} />);
    expect(container.querySelector("video")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "home.path.stageVideo" }));
    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("src", "/scene.mp4");
    expect(video).toHaveAttribute("controls");
    expect(video.muted).toBe(true);
    expect(onPlay).toHaveBeenCalledOnce();
    fireEvent.error(video);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByText("home.path.videoRetry")).toBeInTheDocument();
  });
});