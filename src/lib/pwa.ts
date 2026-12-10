const SW_PATH = "/sw.js";
const PROJECT_ID = "5e63dcca-d19d-44bd-89ba-6c9ac65521cc";
const LOVABLE_DOMAINS = ["lovable.app", "gpt-eng.com", "gptengineer.run"];

/** true on Lovable previews and editor hosts, where a service worker must never run. */
export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return true;
  for (const domain of LOVABLE_DOMAINS) {
    if (!host.endsWith(`.${domain}`)) continue;
    const label = host.split(".")[0];
    if (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label)) return true;
    if (host === `project--${PROJECT_ID}-dev.${domain}`) return true;
  }
  return ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"].some((d) => host === d || host.endsWith(`.${d}`));
}

/** Offline support is only switched on for the published site, outside any frame, without ?sw=off. */
export function canRegisterServiceWorker(env: { prod: boolean; inIframe: boolean; hostname: string; search: string }): boolean {
  if (!env.prod || env.inIframe) return false;
  if (isPreviewHost(env.hostname)) return false;
  if (new URLSearchParams(env.search).get("sw") === "off") return false;
  return true;
}

async function unregisterAppWorkers() {
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    regs
      .filter((r) => [r.active, r.waiting, r.installing].some((w) => w && new URL(w.scriptURL).pathname === SW_PATH))
      .map((r) => r.unregister()),
  );
}

/**
 * Registers the offline service worker (generated at build time as /sw.js).
 * The only place that registers it; previews, frames and dev remove it instead.
 */
export function registerServiceWorker() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

  const inIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  if (!canRegisterServiceWorker({ prod: import.meta.env.PROD, inIframe, hostname: window.location.hostname, search: window.location.search })) {
    unregisterAppWorkers().catch(() => {});
    return;
  }

  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register(SW_PATH, { scope: "/" });
      // Keep a copy of the app page right away, so it opens offline even before a second visit.
      const cache = await caches.open("pages");
      if (!(await cache.match("/index.html"))) {
        const page = await fetch(window.location.pathname, { credentials: "same-origin" });
        if (page.ok) await cache.put("/index.html", page);
      }
    } catch {}
  });
}

/**
 * Hook to surface the browser's beforeinstallprompt event so an
 * "Install app" button can call it later. Returns the deferred event.
 */
export function listenInstallPrompt(onAvailable: (e: any) => void) {
  const handler = (e: any) => {
    e.preventDefault();
    onAvailable(e);
  };
  window.addEventListener("beforeinstallprompt", handler);
  return () => window.removeEventListener("beforeinstallprompt", handler);
}
