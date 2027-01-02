import { useState } from "react";
import { contact, brand } from "../data/siteData";
import { t } from "../i18n";
import { colors, mono, section, sectionLabel, sectionTitle } from "../theme";

const LINKS = [
  {
    key: "email",
    href: `mailto:${contact.email}`,
    label: contact.email,
    icon: "✉",
  },
  {
    key: "whatsapp",
    href: `https://wa.me/${contact.whatsapp}`,
    label: `${contact.whatsappLabel} (WhatsApp)`,
    icon: "✆",
    external: true,
  },
  contact.whatsapp2 && {
    key: "whatsapp2",
    href: `https://wa.me/${contact.whatsapp2}`,
    label: `${contact.whatsapp2Label} (WhatsApp)`,
    icon: "✆",
    external: true,
  },
].filter(Boolean);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = t(
      `Proyek baru dari ${form.name}`,
      `New project from ${form.name}`,
    );
    const body = [
      `${t("Nama", "Name")}    : ${form.name}`,
      `Email   : ${form.email}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const handleWhatsApp = () => {
    if (!form.name || !form.message) return;
    const text = [
      t(
        `Halo ${brand.name}, saya ${form.name}.`,
        `Hi ${brand.name}, I'm ${form.name}.`,
      ),
      "",
      form.message,
      "",
      form.email
        ? `${t("Email saya", "My email")}: ${form.email}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    fontSize: "14px",
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    fontFamily: "inherit",
    color: colors.text,
    background: colors.surface,
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={section} data-reveal-stagger>
      <p style={sectionLabel}>07 / {t("Kontak", "Contact")}</p>
      <h2 style={sectionTitle}>
        {t("Diskusikan proyek Anda", "Let's discuss your project")}
      </h2>

      <div
        data-reveal-stagger
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "3rem",
          alignItems: "start",
          marginTop: "2.5rem",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "15px",
              color: colors.textMuted,
              lineHeight: 1.85,
              marginBottom: "2rem",
              maxWidth: "400px",
            }}
          >
            {t(
              "Ceritakan ide Anda, walau masih kasar. Kami balas dalam 1×24 jam dengan pertanyaan lanjutan atau ajakan ngobrol singkat.",
              "Tell us about your idea, even if it's still rough. We reply within 24 hours with follow-up questions or an invitation to a short chat.",
            )}
          </p>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {LINKS.map((link) => (
              <a
                key={link.key}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="contact-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: mono,
                  fontSize: "13px",
                  textDecoration: "none",
                }}
              >
                <span
                  className="contact-icon"
                  style={{
                    fontSize: "11px",
                    width: "24px",
                    height: "24px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "6px",
                    color: colors.accent,
                    flexShrink: 0,
                  }}
                >
                  {link.icon}
                </span>
                <span className="contact-label">{link.label}</span>
              </a>
            ))}
          </div>

          <p
            style={{
              fontFamily: mono,
              fontSize: "11px",
              color: colors.textDim,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginTop: "2rem",
            }}
          >
            {brand.location}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <input
            type="text"
            placeholder={t("Nama Anda", "Your name")}
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = colors.accent)}
            onBlur={(e) => (e.target.style.borderColor = colors.border)}
          />
          <input
            type="email"
            placeholder={t("Email Anda", "Your email")}
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = colors.accent)}
            onBlur={(e) => (e.target.style.borderColor = colors.border)}
          />
          <textarea
            placeholder={t(
              "Ceritakan proyek Anda...",
              "Tell us about your project...",
            )}
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            style={{ ...inputStyle, resize: "vertical", minHeight: "140px" }}
            onFocus={(e) => (e.target.style.borderColor = colors.accent)}
            onBlur={(e) => (e.target.style.borderColor = colors.border)}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <button
              type="submit"
              style={{
                padding: "11px 22px",
                fontSize: "13px",
                fontWeight: 500,
                background: sent ? colors.green : colors.text,
                color: colors.bg,
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "background 0.3s, opacity 0.15s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {sent
                ? t("Email dibuka ✓", "Email opened ✓")
                : t("Kirim lewat email", "Send by email")}
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              style={{
                padding: "11px 22px",
                fontSize: "13px",
                fontWeight: 500,
                background: "transparent",
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: "8px",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "border-color 0.2s, opacity 0.15s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.borderColor = colors.accent)
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.borderColor = colors.border)
              }
            >
              {t("Kirim lewat WhatsApp", "Send by WhatsApp")}
            </button>
          </div>

          <p
            style={{
              fontFamily: mono,
              fontSize: "11px",
              color: colors.textDim,
              lineHeight: 1.7,
            }}
          >
            {t(
              "Tombol di atas membuka email atau WhatsApp dengan pesan yang sudah terisi. Anda tinggal menekan kirim.",
              "The buttons above open your email app or WhatsApp with the message already filled in. You just press send.",
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
