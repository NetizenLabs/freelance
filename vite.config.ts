import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { sitemapPlugin } from "./vite-plugin-sitemap";
import { prerenderPlugin } from "./vite-plugin-prerender";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sitemapPlugin({ siteUrl: "https://taxforfreelancers.online" }),
    prerenderPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
