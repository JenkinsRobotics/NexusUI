import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

/**
 * Builds the app kit's demo (framework/nexusui/app_kit/demo): every kit part in one app, on sample data.
 *   look at it:  npm run kit          (a dev server)
 *   build it:    npm run kit:build    -> framework/nexusui/app_kit/demo_dist, committed so it opens without Node.js:
 *                python3 -m http.server -d framework/nexusui/app_kit/demo_dist
 */
const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: here("./framework/nexusui/app_kit/demo"),
  base: "./",
  plugins: [react()],
  resolve: { dedupe: ["react", "react-dom"] },
  build: { outDir: here("./framework/nexusui/app_kit/demo_dist"), emptyOutDir: true },
  server: { fs: { allow: [here(".")] } },
});
