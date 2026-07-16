import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import { sites } from "./build/sites-vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      includeAssets: ["icons/icon-180.png"],
      manifest: {
        name: "MoodBoard — Editorial Folio",
        short_name: "MoodBoard",
        description: "Personalised visual news for understanding and conversation.",
        theme_color: "#f4efe6",
        background_color: "#f4efe6",
        display: "standalone",
        orientation: "portrait-primary",
        scope: "/",
        start_url: "/",
        categories: ["news", "education", "lifestyle"],
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,png,svg,webp,avif,woff,woff2,json}"],
      },
      devOptions: {
        enabled: true,
        navigateFallbackAllowlist: [
          /^\/$/,
          /^\/story\//,
          /^\/campus$/,
          /^\/campus\/[a-z0-9]+(?:-[a-z0-9]+)*$/,
          /^\/campus\/story\//,
          /^\/reference\/v2-1$/,
          /^\/reference\/v2-1\/story\//,
          /^\/topics$/,
          /^\/saved$/,
          /^\/profile$/,
          /^\/about-sources$/,
          /^\/offline$/,
        ],
      },
    }),
    sites(),
  ],
  build: {
    outDir: "dist/client",
    emptyOutDir: false,
    target: "es2022",
    sourcemap: true,
  },
});
