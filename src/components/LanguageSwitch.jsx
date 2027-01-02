import { lang, rememberLang, t } from "../i18n";
import { pathFor } from "../routes";
import { mono } from "../theme";

/**
 * Pindah bahasa lewat link biasa ke halaman yang sama dalam bahasa lain.
 * `section` ikut dikirim sebagai hash supaya pengunjung tetap di bagian yang
 * sedang dibaca (ditangani di App.jsx). Pilihannya diingat supaya tidak dialihkan lagi
 * berdasarkan IP (lihat vercel.json).
 */
export default function LanguageSwitch({ route, section }) {
  const label = t("Switch to English", "Ganti ke bahasa Indonesia");
  const target = t("en", "id");
  const remember = () => rememberLang(target);

  return (
    <a
      href={
        pathFor(target, route.page, route.slug) + (section ? `#${section}` : "")
      }
      onClick={remember}
      onAuxClick={remember}
      hrefLang={target}
      lang={target}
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
