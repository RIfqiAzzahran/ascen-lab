import { lang, t } from "../i18n";
import { mono } from "../theme";

/**
 * Pindah bahasa lewat link biasa ke "/" atau "/en/". `section` ikut dikirim
 * sebagai hash supaya pengunjung tetap di bagian yang sedang dibaca
 * (ditangani di App.jsx).
 */
export default function LanguageSwitch({ section }) {
  const label = t("Switch to English", "Ganti ke bahasa Indonesia");

  return (
    <a
      href={t("/en/", "/") + (section ? `#${section}` : "")}
      hrefLang={t("en", "id")}
      lang={t("en", "id")}
      aria-label={label}
      title={label}
      className="lang-switch"
      style={{ fontFamily: mono }}
    >
      {["id", "en"].map((code) => (
        <span key={code} className={code === lang ? "is-active" : undefined}>
          {code.toUpperCase()}
        </span>
      ))}
    </a>
  );
}
