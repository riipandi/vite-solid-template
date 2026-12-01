import { resolve } from "node:path";
import { playwright } from "@vitest/browser-playwright";
import { fileRoutes } from "filesystem-routing/vite";
import { defineConfig } from "vitest/config";
import solid from "@solidjs/vite-plugin";
import stylex from "@stylexjs/unplugin/vite";

export default defineConfig(({ mode }) => ({
  plugins: [
    stylex({
      aliases: { "#/*": resolve("./src/*") },
      enableDevClassNames: mode === "development",
      useCSSLayers: { before: ["reset"], prefix: "stylex" },
    }),
    solid({
      ssr: false,
      start: true,
      extensions: [".jsx", ".tsx"],
      diagnostics: true,
    }),
    fileRoutes({
      types: true,
      codeSplitting: false,
    }),
  ],
  build: {
    emptyOutDir: true,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1024,
    reportCompressedSize: false,
    target: "esnext",
  },
  server: { port: 3000 },
  preview: { port: 3000 },
  test: {
    globals: false,
    setupFiles: ["./vitest-setup.ts"],
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [{ browser: "chromium" }],
    },
  },
}));
