import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  esbuild: {
    target: "es2022"
  },
  optimizeDeps: {
    esbuildOptions: {
      target: "es2022"
    }
  },
  build: {
    target: "es2022"
  },
  resolve: {
    alias: {
      "@shared": resolve(__dirname, "./src/shared/index.ts")
    }
  },
  server: {
    port: 5173
  }
});
