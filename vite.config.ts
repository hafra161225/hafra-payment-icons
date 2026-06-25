import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

/** Set in CI to match your GitHub repo name, e.g. /hafra-payment-icons/ */
const pagesBase = process.env.PAGES_BASE ?? "/";

export default defineConfig({
  root: "preview",
  base: pagesBase,
  plugins: [react()],
  resolve: {
    alias: {
      "hafra-payment-icons": resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: resolve(__dirname, "docs-dist"),
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    open: true,
  },
  preview: {
    port: 4173,
  },
});
