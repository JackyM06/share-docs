import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  root: "kcdn",
  base: "./",
  publicDir: false,
  plugins: [react()],
  build: {
    outDir: "../dist/kcdn-single-build",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        codeSplitting: false,
        entryFileNames: "app.js",
        assetFileNames: "[name][extname]",
      },
    },
  },
});
