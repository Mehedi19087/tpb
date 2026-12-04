import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { DEFAULT_API_ORIGIN } from "./src/lib/api-config.js";

export default defineConfig(({ mode }) => {
  const { NEWS_API_BASE_URL } = loadEnv(mode, process.cwd(), "NEWS_API_BASE_URL");
  const proxy = {
    "^/api/(accounts|news)/": {
      target: NEWS_API_BASE_URL || DEFAULT_API_ORIGIN,
      changeOrigin: true,
    },
  };

  return {
    plugins: [react(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    server: { port: 3000, proxy },
    preview: { port: 4173, proxy },
  };
});
