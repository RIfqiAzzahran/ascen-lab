/**
 * Dua bahasa: Indonesia di "/" (index.html) dan Inggris di "/en/"
 * (en/index.html). Bahasanya dibaca dari <html lang="..."> halaman yang dibuka.
 *
 * Tulis setiap teks berdampingan: t("teks Indonesia", "English text").
 * Teks yang sama di kedua bahasa cukup ditulis biasa tanpa t().
 *
 * Bahasa awal diatur di vercel.json: pengunjung "/" dari luar Indonesia
 * (menurut IP) dialihkan ke "/en/", kecuali bot mesin pencari & pratinjau link.
 * Pilihan lewat tombol ID/EN disimpan di cookie `lang` dan selalu didahulukan.
 */
export const lang = document.documentElement.lang === "en" ? "en" : "id";

export const t = (id, en) => (lang === "en" ? en : id);

const ONE_YEAR = 60 * 60 * 24 * 365;

export const rememberLang = (code) => {
  document.cookie = `lang=${code}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
};
