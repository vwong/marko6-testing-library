import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import marko from "@marko/vite";

export default defineConfig({
  plugins: [marko()],
  test: {
    projects: [
      {
        plugins: [marko()],
        test: {
          css: true,
          include: ["**/*.markotest.ts"],
          name: "browser",
          browser: {
            enabled: true,
            provider: playwright(),
            // headless: true,
            instances: [{ browser: "chromium" }],
          },
        },
      },
      {
        test: {
          include: ["**/*.test.ts"],
          name: "unit",
          environment: "node",
        },
      },
    ],
  },
});
