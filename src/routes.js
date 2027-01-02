/**
 * Alamat setiap halaman per bahasa. Dipakai di browser untuk memilih halaman,
 * dan di vite.config.js untuk membuat file HTML & sitemap saat build.
 */
export const ROUTES = {
  id: { home: "/", projects: "/proyek/", product: "/reguma/" },
  en: { home: "/en/", projects: "/en/projects/", product: "/en/reguma/" },
};

/** `slug` hanya dipakai untuk page "project" (halaman detail proyek). */
export const pathFor = (lang, page, slug) =>
  page === "project"
    ? `${ROUTES[lang].projects}${slug}/`
    : ROUTES[lang][page];

/** Kebalikan dari pathFor: "/proyek/hris/" → { page: "project", slug: "hris" } */
export const matchRoute = (lang, pathname) => {
  const path = pathname.replace(/\/*$/, "/");
  const { projects, product } = ROUTES[lang];

  if (path === product) return { page: "product" };
  if (path === projects) return { page: "projects" };
  if (path.startsWith(projects)) {
    return { page: "project", slug: path.slice(projects.length, -1) };
  }
  return { page: "home" };
};
