import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      // Types and barrels hold no logic to test.
      exclude: ["src/**/*.types.ts", "src/types/**", "src/**/index.ts"],
      reporter: ["text-summary", "html", "lcov"],
      // Just under today's coverage, so a change that drops it fails CI.
      thresholds: { statements: 95, branches: 85, functions: 95, lines: 95 },
    },
  },
});
