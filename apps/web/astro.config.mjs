import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://pabloborrego.dev",
  trailingSlash: "always",
  integrations: [react(), sitemap()],
  build: { inlineStylesheets: "never" },
  // Its inline styles would be blocked by the Content-Security-Policy.
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        // Tools handle tokens and private data: the browser must block any
        // attempt to send them somewhere.
        "connect-src 'none'",
        "form-action 'none'",
        "object-src 'none'",
        "base-uri 'none'",
      ],
    },
  },
});
