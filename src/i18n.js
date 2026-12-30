/**
 * Dua bahasa: Indonesia di "/" (index.html) dan Inggris di "/en/"
 * (en/index.html). Bahasanya dibaca dari <html lang="..."> halaman yang dibuka.
 *
 * Tulis setiap teks berdampingan: t("teks Indonesia", "English text").
 * Teks yang sama di kedua bahasa cukup ditulis biasa tanpa t().
 */
export const lang = document.documentElement.lang === "en" ? "en" : "id";

export const t = (id, en) => (lang === "en" ? en : id);
