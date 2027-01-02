import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  // publicDir: '../public', // Optional: keep public folder at project root
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "src/index.html"),
        404: resolve(import.meta.dirname, "src/404.html"),
      },
    },
  },
});
