import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./src/App.tsx";

const base = process.env.GITHUB_REPOSITORY
  ? "/imigracao-portugal-premium/"
  : "/";

export default defineConfig({
  base,
  publicDir: "static",
  plugins: [
    react(),
    {
      name: "pre-render-home",
      transformIndexHtml(html) {
        return html.replace("<!--site-->", () =>
          renderToString(createElement(App, { base })),
        );
      },
    },
  ],
});
