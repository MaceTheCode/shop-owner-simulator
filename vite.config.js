import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// GitHub Pages serves the site at /shop-owner-simulator/
const base = "/shop-owner-simulator/";

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate", // new versions reach installed phones on their next open
      manifest: {
        name: "Shop Owner Simulator",
        short_name: "Shop Owner",
        description: "Start a tiny store and turn it into a massive business.",
        start_url: base,
        scope: base,
        display: "standalone",
        orientation: "portrait",
        background_color: "#1e1236",
        theme_color: "#1e1236",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,woff,woff2}"],
        cleanupOutdatedCaches: true
      }
    })
  ]
});
