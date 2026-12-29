import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      reporter: ["text-summary", "html", "lcov"],
      // Just under today's coverage, so a change that drops it fails CI.
      thresholds: { statements: 90, branches: 90, functions: 90, lines: 90 },
    },
  },
});
