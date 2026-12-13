import { readdirSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const components = readdirSync("src/components", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => [`components/${name}/index`, `src/components/${name}/index.ts`]);

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: { index: "src/index.ts", ...Object.fromEntries(components) }, formats: ["es"] },
    rollupOptions: {
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@base-ui\//,
        /^@tiptap\//,
        /^lucide-react($|\/)/,
        "clsx",
        "tailwind-merge",
      ],
      output: { entryFileNames: "[name].js", chunkFileNames: "shared/[name]-[hash].js" },
    },
  },
  test: { environment: "jsdom", setupFiles: ["./src/test-setup.ts"] },
});
