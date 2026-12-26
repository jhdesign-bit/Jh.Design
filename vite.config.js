import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        catalog: resolve(__dirname, "catalog.html"),
        product: resolve(__dirname, "product.html"),
        buy: resolve(__dirname, "buy.html"),
        notes: resolve(__dirname, "notes.html")
      }
    }
  },
  test: {
    environment: "node"
  }
});
