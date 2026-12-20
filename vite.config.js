import { defineConfig } from "vite";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";

// Inserta <!-- @header --> y <!-- @footer --> desde /partials en cada página
const partials = () => ({
  name: "partials",
  transformIndexHtml: (html) =>
    html.replace(/<!--\s*@(\w+)\s*-->/g, (_, name) =>
      readFileSync(resolve(__dirname, `partials/${name}.html`), "utf8")
    ),
});

const pages = ["trabajo", "servicios", "productos", "nosotros", "contacto"];

export default defineConfig({
  plugins: [partials()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ...Object.fromEntries(pages.map((p) => [p, resolve(__dirname, `${p}/index.html`)])),
      },
    },
  },
});
