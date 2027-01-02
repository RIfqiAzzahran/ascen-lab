import { useState, useEffect } from "react";
import Logo from "./Logo";
import LanguageSwitch from "./LanguageSwitch";
import ThemeToggle from "./ThemeToggle";
import { lang, t } from "../i18n";
import { pathFor } from "../routes";
import { colors, mono } from "../theme";

const HOME = pathFor(lang, "home");

// Section di beranda. Urutannya sama dengan nomor section (01 Studio s.d. 06 FAQ).
const SECTIONS = [
  { id: "about", label: "Studio" },
  { id: "services", label: t("Layanan", "Services") },
  { id: "clients", label: t("Mitra", "Partners") },
  { id: "process", label: t("Proses", "Process") },
  { id: "pricing", label: t("Harga", "Pricing") },
  { id: "faq", label: "FAQ" },
].map((link, i) => ({
  ...link,
  href: `${HOME}#${link.id}`,
  marker: String(i + 1).padStart(2, "0"),
}));

// Halaman tersendiri. `pages` = halaman yang membuat link ini aktif.
const PAGES = [
  {
    id: "projects",
    label: t("Proyek", "Projects"),
    href: pathFor(lang, "projects"),
    pages: ["projects", "project"],
    marker: "→",
  },
  {
    id: "product",
    label: t("Produk", "Product"),
    href: pathFor(lang, "product"),
    pages: ["product"],
    marker: "→",
  },
];

const LINKS = [...SECTIONS, ...PAGES];

export default function Navbar({ route }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section aktif = section yang sedang melewati garis tengah layar.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    document.querySelectorAll("main section[id]").forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Menu HP: tutup dengan Escape, atau otomatis saat layar dilebarkan.
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 1080 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Di beranda cukup menggulir; dari halaman lain link-nya membuka beranda.
  const scrollTo = (id) => (e) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  };

  const isActive = (link) =>
    link.pages ? link.pages.includes(route.page) : active === link.id;

  const solid = scrolled || menuOpen;

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: solid ? colors.navBg : "transparent",
        backdropFilter: solid ? "blur(12px)" : "none",
        WebkitBackdropFilter: solid ? "blur(12px)" : "none",
        borderBottom: `1px solid ${solid ? colors.border : "transparent"}`,
        transition: "background 0.3s, border-color 0.3s",
        padding: "0 clamp(1rem, 4vw, 2rem)",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <a
        href={HOME}
        onClick={scrollTo("hero")}
        aria-label={t("ASCEN LABS, ke beranda", "ASCEN LABS, go to home page")}
      >
        <Logo />
      </a>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(8px, 2vw, 1.25rem)",
        }}
      >
        <ul
          className="nav-links"
          style={{
            display: "flex",
            gap: "1.75rem",
            listStyle: "none",
            margin: "0 0.75rem 0 0",
            padding: 0,
          }}
        >
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={scrollTo(link.id)}
                className={isActive(link) ? "nav-link is-active" : "nav-link"}
                aria-current={isActive(link) ? "true" : undefined}
                style={{ fontSize: "13px", textDecoration: "none" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <LanguageSwitch route={route} section={active} />
          <ThemeToggle />
        </div>

        <a
          href={`${HOME}#contact`}
          onClick={scrollTo("contact")}
          className="nav-cta"
          style={{
            fontFamily: mono,
            fontSize: "11px",
            letterSpacing: "0.08em",
            padding: "8px 14px",
            background: colors.text,
            color: colors.bg,
            borderRadius: "7px",
            textDecoration: "none",
            whiteSpace: "nowrap",
            fontWeight: 500,
            transition: "opacity 0.15s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.82")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {t("MULAI PROYEK", "START A PROJECT")}
        </a>

        <button
          className="nav-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={
            menuOpen ? t("Tutup menu", "Close menu") : t("Buka menu", "Open menu")
          }
        >
          <span className={menuOpen ? "burger is-open" : "burger"} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* Menu HP — panel di bawah navbar */}
      <div
        id="mobile-menu"
        className={menuOpen ? "mobile-menu is-open" : "mobile-menu"}
        inert={menuOpen ? undefined : ""}
      >
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {LINKS.map((link, i) => (
            <li key={link.id} style={{ "--i": i }}>
              <a
                href={link.href}
                onClick={scrollTo(link.id)}
                className={
                  isActive(link) ? "mobile-link is-active" : "mobile-link"
                }
                aria-current={isActive(link) ? "true" : undefined}
              >
                <span
                  aria-hidden="true"
                  style={{
                    fontFamily: mono,
                    fontSize: "11px",
                    color: colors.textDim,
                    minWidth: "14px",
                  }}
                >
                  {link.marker}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`${HOME}#contact`}
          onClick={scrollTo("contact")}
          style={{
            display: "block",
            textAlign: "center",
            textDecoration: "none",
            marginTop: "1rem",
            fontFamily: mono,
            fontSize: "12px",
            letterSpacing: "0.08em",
            padding: "13px 14px",
            background: colors.text,
            color: colors.bg,
            borderRadius: "8px",
            fontWeight: 500,
          }}
        >
          {t("MULAI PROYEK", "START A PROJECT")} →
        </a>
      </div>
    </nav>
  );
}
