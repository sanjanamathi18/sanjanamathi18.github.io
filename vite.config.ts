import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    // Renders the page to plain files in dist/client, so any static host can serve it.
    // Keep crawlLinks off: it follows the résumé link and overwrites the .docx with a broken copy.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    viteReact(),
  ],
});
