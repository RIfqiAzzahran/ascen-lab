import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Domain website saat sudah online.
// Bisa juga diatur lewat env saat build: SITE_URL=https://domain.com npm run build
const SITE_URL = (process.env.SITE_URL || "https://www.ascenlab.site").replace(
  /\/$/,
  ""
);

// Satu halaman HTML per bahasa.
const PAGES = [
  { lang: "id", path: "/", file: "index.html" },
  { lang: "en", path: "/en/", file: "en/index.html" },
];

/**
 * Isi %SITE_URL% di index.html, lalu buat robots.txt & sitemap.xml saat build
 * supaya domain cukup diatur di satu tempat.
 */
function seo() {
  return {
    name: "ascen-seo",
    // "pre": harus sebelum Vite memproses href, karena "%SI…" dianggap URL rusak.
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const alternates = PAGES.map(
        ({ lang, path }) =>
          `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${path}"/>\n`
      ).join("");
      const urls = PAGES.map(
        ({ path }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
${alternates}    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
`
      ).join("");

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>
`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  build: {
    rollupOptions: {
      input: PAGES.map(({ file }) =>
        fileURLToPath(new URL(file, import.meta.url))
      ),
    },
  },
});
