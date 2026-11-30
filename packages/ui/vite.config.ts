import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Library build: one ESM bundle plus one stylesheet. React and Base UI stay external, so
// the consuming app owns their versions. The CSS is plain, so consumers need no Tailwind.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index", cssFileName: "styles" },
    cssCodeSplit: false,
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\//, /^lucide-react($|\/)/],
    },
  },
  test: { environment: "jsdom", setupFiles: ["./src/test-setup.ts"] },
});
