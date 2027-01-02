import { fileURLToPath } from "node:url";
import { build, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { ROUTES, pathFor } from "./src/routes.js";

// Domain website saat sudah online.
// Bisa juga diatur lewat env saat build: SITE_URL=https://domain.com npm run build
const SITE_URL = (process.env.SITE_URL || "https://www.ascenlab.site").replace(
  /\/$/,
  ""
);

// Satu HTML beranda per bahasa. Halaman lain disalin dari sini saat build.
const HOME_HTML = { id: "index.html", en: "en/index.html" };
const LANGS = Object.keys(HOME_HTML);

const fromRoot = (path) => fileURLToPath(new URL(path, import.meta.url));

/** Isi siteData.js dalam satu bahasa (teksnya dipilih lewat <html lang>). */
async function loadSiteData(lang) {
  const { output } = await build({
    configFile: false,
    logLevel: "silent",
    define: { "document.documentElement.lang": JSON.stringify(lang) },
    build: { ssr: fromRoot("src/data/siteData.js"), write: false },
  });
  return import(`data:text/javascript,${encodeURIComponent(output[0].code)}`);
}

/** Semua halaman selain beranda: alamat di kedua bahasa, judul, dan deskripsi. */
async function loadPages() {
  const data = {};
  for (const lang of LANGS) data[lang] = await loadSiteData(lang);

  const page = (name, slug, describe) => ({
    paths: Object.fromEntries(LANGS.map((l) => [l, pathFor(l, name, slug)])),
    head: Object.fromEntries(LANGS.map((l) => [l, describe(data[l])])),
  });

  return [
    page("projects", undefined, ({ projectsPage }) => projectsPage),
    page("product", undefined, ({ product }) => ({
      title: `${product.name}: ${product.title}`,
      description: product.description,
    })),
    ...data.id.projects.map(({ slug }, i) =>
      page("project", slug, ({ projects }) => ({
        title: projects[i].name,
        description: projects[i].description,
      }))
    ),
  ];
}

const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

/** Ganti judul, deskripsi, dan alamat di <head> beranda untuk halaman lain. */
function withHead(html, { lang, title, description, paths }) {
  const attr = (tag, key, name, attribute, value) => [
    new RegExp(`(<${tag}\\s+${key}="${name}"[^>]*?\\s${attribute}=")[^"]*`),
    value,
  ];
  const fullTitle = escapeHtml(`${title} | ASCEN LABS`);
  const text = escapeHtml(description);
  const url = (l) => SITE_URL + paths[l];

  return [
    [/(<title>)[^<]*/, fullTitle],
    attr("meta", "name", "description", "content", text),
    attr("link", "rel", "canonical", "href", url(lang)),
    attr("link", "rel", 'alternate" hreflang="id', "href", url("id")),
    attr("link", "rel", 'alternate" hreflang="en', "href", url("en")),
    attr("link", "rel", 'alternate" hreflang="x-default', "href", url("id")),
    attr("meta", "property", "og:url", "content", url(lang)),
    attr("meta", "property", "og:title", "content", fullTitle),
    attr("meta", "property", "og:description", "content", text),
    attr("meta", "name", "twitter:title", "content", fullTitle),
    attr("meta", "name", "twitter:description", "content", text),
  ].reduce((result, [pattern, value]) => {
    if (!pattern.test(result)) {
      throw new Error(`Tag ${pattern} tidak ditemukan di ${HOME_HTML[lang]}`);
    }
    return result.replace(pattern, (_, before) => before + value);
  }, html);
}

/**
 * Isi %SITE_URL% di index.html, lalu buat HTML setiap halaman, robots.txt, dan
 * sitemap.xml saat build supaya domain cukup diatur di satu tempat.
 */
function seo() {
  return {
    name: "ascen-seo",
    // "post": HTML beranda harus sudah jadi sebelum disalin ke halaman lain.
    enforce: "post",
    // "pre": harus sebelum Vite memproses href, karena "%SI…" dianggap URL rusak.
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
    },
    // Saat `npm run dev` halamannya belum berupa file. Yang berbahasa Indonesia
    // otomatis memakai index.html; yang berbahasa Inggris diarahkan di sini.
    configureServer(server) {
      const { projects, product } = ROUTES.en;
      server.middlewares.use((req, _res, next) => {
        if (req.url.startsWith(projects) || req.url.startsWith(product)) {
          req.url = `/${HOME_HTML.en}`;
        }
        next();
      });
    },
    async generateBundle(_options, bundle) {
      const pages = await loadPages();

      for (const { paths, head } of pages) {
        for (const lang of LANGS) {
          this.emitFile({
            type: "asset",
            fileName: `${paths[lang].slice(1)}index.html`,
            source: withHead(bundle[HOME_HTML[lang]].source, {
              lang,
              paths,
              ...head[lang],
            }),
          });
        }
      }

      const today = new Date().toISOString().slice(0, 10);
      const home = {
        paths: { id: ROUTES.id.home, en: ROUTES.en.home },
        priority: "1.0",
      };
      const urls = [home, ...pages]
        .flatMap(({ paths, priority = "0.7" }) => {
          const alternates = LANGS.map(
            (l) =>
              `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${paths[l]}"/>\n`
          ).join("");
          return LANGS.map(
            (l) => `  <url>
    <loc>${SITE_URL}${paths[l]}</loc>
${alternates}    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>
`
          );
        })
        .join("");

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
      input: Object.values(HOME_HTML).map(fromRoot),
    },
  },
});
