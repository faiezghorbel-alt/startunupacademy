import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

// Offline support (published site only — src/lib/pwa.ts never registers the worker in previews):
// pages are fetched from the network first; scripts, styles, course resources and images are
// served from the cache at once and refreshed in the background (stale-while-revalidate).
const pwa = VitePWA({
  registerType: "autoUpdate",
  injectRegister: null,
  filename: "sw.js",
  manifest: false, // public/manifest.json is kept as it is
  devOptions: { enabled: false },
  workbox: {
    globPatterns: ["assets/index-*.{js,css}"],
    navigateFallback: null,
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: true,
    importScripts: ["/sw-push.js"],
    runtimeCaching: [
      {
        // Every page of this single-page app is the same document: keep one copy for offline use.
        urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
        handler: "NetworkFirst",
        options: {
          cacheName: "pages",
          networkTimeoutSeconds: 5,
          plugins: [{ cacheKeyWillBeUsed: async () => "/index.html" }],
        },
      },
      {
        // Scripts and styles, including the course chunks of the pages already opened.
        urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/assets/"),
        handler: "StaleWhileRevalidate",
        options: { cacheName: "static-assets", expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 60 } },
      },
      {
        // Course documents, icons and images (videos are streamed, never cached).
        urlPattern: ({ url, sameOrigin, request }) =>
          sameOrigin &&
          !url.pathname.startsWith("/videos/") &&
          (url.pathname.startsWith("/resources/") || url.pathname.startsWith("/icons/") || request.destination === "image" || /\.(pdf|pptx?)$/i.test(url.pathname)),
        handler: "StaleWhileRevalidate",
        options: { cacheName: "course-resources", expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 } },
      },
      {
        urlPattern: ({ url }) => url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com",
        handler: "StaleWhileRevalidate",
        options: { cacheName: "fonts", expiration: { maxEntries: 30 } },
      },
    ],
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), pwa].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime"],
  },
}));
