import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const backend = "http://127.0.0.1:8000";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": backend, "/auth": backend, "/ai-health": backend, "/analyze": backend, "/chat": backend, "/enhance": backend } },
  build: { rollupOptions: { input: { resumeai: resolve(projectRoot, "index.html"), interviewmate: resolve(projectRoot, "interviewmate.html") } } }
});
