/// <reference types="vitest" />
import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  server: {
    headers: {
      "X-Frame-Options": "DENY", // Stops site being used as an iframe
    }
  },
  plugins: [react()],
  test: {
    environment: "jsdom",
    // Tests talk to MSW, never a real console
    env: { VITE_API_URL: "http://console.test" },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
