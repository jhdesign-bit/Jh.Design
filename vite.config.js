import { cpSync, createReadStream, existsSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { defineConfig } from "vite";

const figureRoot = resolve(__dirname, "figure");
const imageTypes = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

function figureAssets() {
  return {
    name: "figure-assets",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        let url = req.url?.split("?")[0] || "";
        try {
          url = decodeURIComponent(url);
        } catch {
          return next();
        }
        if (!url.startsWith("/figure/")) return next();
        const file = resolve(figureRoot, `.${url.slice("/figure".length)}`);
        if (file !== figureRoot && !file.startsWith(figureRoot + sep)) return next();
        if (!existsSync(file) || !statSync(file).isFile()) return next();
        res.setHeader("Content-Type", imageTypes[extname(file).toLowerCase()] || "application/octet-stream");
        createReadStream(file).pipe(res);
      });
    },
    closeBundle() {
      cpSync(figureRoot, resolve(__dirname, "dist/figure"), { recursive: true });
      const distRoot = resolve(__dirname, "dist");
      for (const name of ["index.html", "catalog.html", "product.html", "buy.html", "notes.html"]) {
        const file = resolve(distRoot, name);
        if (!existsSync(file)) continue;
        const html = readFileSync(file, "utf8").replace(/\.\/assets\/JH_design-[^"]+\.png/g, "./figure/logo/JH_design.png");
        writeFileSync(file, html);
      }
      const assetsDir = resolve(distRoot, "assets");
      if (!existsSync(assetsDir)) return;
      for (const name of readdirSync(assetsDir)) {
        if (/^JH_design-.*\.png$/i.test(name)) unlinkSync(resolve(assetsDir, name));
      }
    }
  };
}

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [figureAssets()],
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
