import { defineConfig } from "vite"
import { config } from "@shared/config"

export default defineConfig({
    server: {
        port: config.web_port,
        proxy: {
            '/api': {
                target: `http://localhost:${config.api_port}/api`,
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api/, '')
            }
        }
    }
})