import { describe, it, expect } from "vitest";
import { canRegisterServiceWorker, isPreviewHost } from "@/lib/pwa";

const base = { prod: true, inIframe: false, hostname: "startunup.tn", search: "" };

describe("offline service worker registration", () => {
  it("is allowed on the published site and custom domains", () => {
    expect(canRegisterServiceWorker(base)).toBe(true);
    expect(canRegisterServiceWorker({ ...base, hostname: "startunup-academy.lovable.app" })).toBe(true);
    expect(canRegisterServiceWorker({ ...base, hostname: "preview-v2--shop.example.com" })).toBe(true);
  });
  it("is refused in dev, in a frame and with ?sw=off", () => {
    expect(canRegisterServiceWorker({ ...base, prod: false })).toBe(false);
    expect(canRegisterServiceWorker({ ...base, inIframe: true })).toBe(false);
    expect(canRegisterServiceWorker({ ...base, search: "?sw=off" })).toBe(false);
  });
  it("is refused on every Lovable preview host", () => {
    for (const host of [
      "id-preview--5e63dcca-d19d-44bd-89ba-6c9ac65521cc.lovable.app",
      "id-preview-abc123--5e63dcca-d19d-44bd-89ba-6c9ac65521cc.lovable.app",
      "preview--my-app.lovable.app",
      "project--5e63dcca-d19d-44bd-89ba-6c9ac65521cc-dev.lovable.app",
      "x.lovableproject.com",
      "lovableproject-dev.com",
      "beta.lovable.dev",
      "localhost",
    ]) {
      expect(isPreviewHost(host), host).toBe(true);
      expect(canRegisterServiceWorker({ ...base, hostname: host })).toBe(false);
    }
  });
});
