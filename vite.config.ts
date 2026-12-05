import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwindcss()],
  esbuild: { tsconfigRaw: {} },
  optimizeDeps: { esbuildOptions: { tsconfigRaw: {} } },
  base: process.env.VITE_BASE_PATH || "/Career-Coaching/",
});
