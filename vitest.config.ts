import { defineConfig } from "vitest/config";
import type { PluginOption } from "vite";
import marko from "@marko/vite";

export default defineConfig({
  plugins: [marko() as PluginOption],
  test: {
    environment: "jsdom",
  },
});
