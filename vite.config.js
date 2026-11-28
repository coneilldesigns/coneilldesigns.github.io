import { readFileSync } from "node:fs";
import { defineConfig } from "vite";

const siteUrl = (process.env.VITE_SITE_URL || "").replace(/\/$/, "");
const robots = readFileSync(new URL("./public/robots.txt", import.meta.url), "utf8");

export default defineConfig({
  server: {
    port: 5173,
    host: "127.0.0.1",
    strictPort: true,
  },
  plugins: [
    {
      name: "seo-sitemap",
      transformIndexHtml(html) {
        return html.replaceAll("%ORIGIN%", siteUrl);
      },
      generateBundle() {
        if (!siteUrl) return;
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
        });
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `${robots.trimEnd()}\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
        });
      },
    },
  ],
});
