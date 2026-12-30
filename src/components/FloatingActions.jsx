import { useState, useEffect } from "react";
import { contact, brand } from "../data/siteData";
import { t } from "../i18n";

const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  t(
    `Halo ${brand.name}, saya ingin konsultasi soal pembuatan website.`,
    `Hi ${brand.name}, I'd like a consultation about building a website.`
  )
)}`;

/**
 * Tombol melayang di pojok kanan bawah: chat WhatsApp (selalu tampil) dan
 * kembali ke atas (muncul setelah halaman di-scroll cukup jauh).
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-actions">
      <button
        className={showTop ? "fab fab-top is-visible" : "fab fab-top"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t("Kembali ke atas", "Back to top")}
        title={t("Kembali ke atas", "Back to top")}
        tabIndex={showTop ? 0 : -1}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      <a
        className="fab fab-whatsapp"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("Chat via WhatsApp", "Chat on WhatsApp")}
      >
        <span className="fab-label">
          {t("Chat via WhatsApp", "Chat on WhatsApp")}
        </span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.9.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.33 11.33 0 0 0 12.04.65C5.76.65.65 5.75.65 12.03c0 2 .52 3.96 1.52 5.69L.55 23.6l6.02-1.58a11.36 11.36 0 0 0 5.46 1.39h.01c6.28 0 11.39-5.1 11.39-11.38 0-3.04-1.19-5.9-3.33-8.05z" />
        </svg>
      </a>
    </div>
  );
}
