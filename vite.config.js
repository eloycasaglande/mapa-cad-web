import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"

export default defineConfig({
    worker: {
        format: "es"
    },
    plugins: [
        VitePWA({
            registerType: "autoUpdate",
            includeAssets: ["icons/*.png"],
            workbox: {
                // DXF exports can be large; raise the default 2 MB precache limit.
                maximumFileSizeToCacheInBytes: 80 * 1024 * 1024,
                globPatterns: ["**/*.{js,css,html,ico,png,svg,ttf,dxf,webmanifest}"]
            },
            manifest: {
                name: "Mapa Ambiental 2026",
                short_name: "Mapa Ambiental",
                description: "Visualizador offline do mapa ambiental em campo",
                theme_color: "#1b1f24",
                background_color: "#1b1f24",
                display: "standalone",
                orientation: "any",
                start_url: "/",
                icons: [
                    { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
                    { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
                    { src: "icons/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
                ]
            }
        })
    ]
})
