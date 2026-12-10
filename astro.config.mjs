// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import { remarkReadingTime } from "./remark-reading-time.mjs";
import expressiveCode from "astro-expressive-code";
import partytown from "@astrojs/partytown";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://fe2x.cc",
  markdown: {
    remarkPlugins: [remarkReadingTime],
  },
  integrations: [
    expressiveCode({
      themes: ["github-light", "github-dark"],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => (theme.type === "dark" ? ".dark" : false),
      styleOverrides: {
        borderRadius: "12px",
        borderColor: "var(--color-border)",
        codeFontSize: "14px",
        codeLineHeight: "1.6",
        frames: {
          frameBoxShadowCssValue: "none",
        },
      },
    }),
    preact(),
    sitemap(),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
  ],
  build: {
    // Post CSS is ~6KB gzip but split into two render-blocking files.
    // Inlining removes that second round trip from LCP.
    inlineStylesheets: "always",
  },
  image: {
    service: passthroughImageService(),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
