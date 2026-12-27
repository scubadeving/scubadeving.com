import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { discordUrl } from "./src/data/site.ts";

export default defineConfig({
  site: "https://scubadeving.com",
  integrations: [sitemap()],
  // The LoopLogic app links here from About, so the invite can change without an app release.
  redirects: {
    "/looplogic/discord": discordUrl,
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
