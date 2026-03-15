import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// EduSpace LMS – Vite config with proxy to Express backend.

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true
      }
    }
  }
});

