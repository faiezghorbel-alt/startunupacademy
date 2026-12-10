import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/security/**/*.test.ts"],
    env: loadEnv("test", process.cwd(), "VITE_"),
    maxWorkers: 2,
  },
});