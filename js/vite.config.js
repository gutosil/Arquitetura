import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const configDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = resolve(configDirectory, "..");
const htmlDirectory = resolve(projectDirectory, "html");
const pageNames = ["index", "projetos", "escritorio", "midia", "contato"];

function pageRewrite() {
  return {
    name: "project-page-rewrite",
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        const pathname = request.url?.split("?")[0];
        if (pageNames.includes(pathname?.replace(/^\/|\.html$/g, ""))) {
          request.url = `/html${pathname}`;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const pathname = request.url?.split("?")[0];
        if (pageNames.includes(pathname?.replace(/^\/|\.html$/g, ""))) {
          request.url = `/html${pathname}`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  root: projectDirectory,
  publicDir: resolve(projectDirectory, "public"),
  base: "./",
  plugins: [pageRewrite()],
  build: {
    rollupOptions: {
      input: [
        resolve(htmlDirectory, "index.html"),
        resolve(htmlDirectory, "projetos.html"),
        resolve(htmlDirectory, "escritorio.html"),
        resolve(htmlDirectory, "midia.html"),
        resolve(htmlDirectory, "contato.html"),
      ],
    },
  },
});
