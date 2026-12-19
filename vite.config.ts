import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pageCatalogue } from "./apps/client/src/i18n/pageCatalogue";

import path from "path";
import { fileURLToPath } from "url";
import { getDeployBasePath } from "./script/deployBase";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  base: getDeployBasePath(),
  plugins: [
    react(),
    {
      name: "localized-page-copy",
      resolveId(id) {
        if (id === "virtual:catalogue-el" || id === "virtual:catalogue-de") return "\0" + id;
      },
      load(id) {
        if (!id.startsWith("\0virtual:catalogue-")) return;
        const locale = id.endsWith("-el") ? "el" : "de";
        const translations = Object.entries(pageCatalogue)
          .filter(([source, copy]) => copy[locale] && copy[locale] !== source)
          .map(([source, copy]) => [source, { [locale]: copy[locale] }]);
        return "export default " + JSON.stringify(Object.fromEntries(translations));
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "apps", "client", "src"),
      "@shared": path.resolve(__dirname, "shared"),
    },
  },

  root: path.resolve(__dirname, "apps", "client"),
  build: {
    manifest: true,
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    allowedHosts: ["localhost", "127.0.0.1"],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
