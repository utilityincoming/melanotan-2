// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  output: "static",
  build: { assets: "assets", inlineStylesheets: "never" },
  integrations: [mdx()],
  vite: {
    build: {
      assetsInlineLimit: 0,
      cssCodeSplit: false,
    },
    plugins: [tailwindcss()],
  },
});
