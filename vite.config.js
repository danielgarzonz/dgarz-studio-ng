import { defineConfig } from "vite";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";

// Injects <!-- @header --> and <!-- @footer --> from /partials into every page
const partials = () => ({
  name: "partials",
  transformIndexHtml: (html) =>
    html.replace(/<!--\s*@(\w+)\s*-->/g, (_, name) =>
      readFileSync(resolve(__dirname, `partials/${name}.html`), "utf8")
    ),
});

const pages = ["work", "services", "products", "products/dgarz-design", "products/toddih", "about", "contact"];

export default defineConfig({
  plugins: [partials()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ...Object.fromEntries(pages.map((page) => [page, resolve(__dirname, `${page}/index.html`)])),
      },
    },
  },
});
