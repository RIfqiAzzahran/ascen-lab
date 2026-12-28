import { useState } from "react";
import { pricing, contact, brand } from "../data/siteData";
import {
  colors,
  mono,
  section,
  sectionLabel,
  sectionTitle,
  sectionIntro,
} from "../theme";

// Pesan WhatsApp berisi pilihan pengunjung; yang kosong tidak ikut ditulis.
const whatsappLink = (type, features) => {
  const text = [
    `Halo ${brand.name}, saya ingin minta penawaran pembuatan website.`,
    type && `Jenis: ${type}`,
    features.length > 0 && `Fitur:\n${features.map((f) => `- ${f}`).join("\n")}`,
    "Boleh diskusi lebih lanjut?",
  ]
    .filter(Boolean)
    .join("\n\n");

  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
};

const summaryLabel = {
  fontFamily: mono,
  fontSize: "10px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: colors.textMuted,
  marginBottom: "8px",
};

export default function Pricing() {
  const { trust, projectTypes, features, included } = pricing;
  const [type, setType] = useState("");
  const [selected, setSelected] = useState([]);

  // Disaring dari `features` supaya urutannya tetap, apa pun urutan kliknya.
  const toggleFeature = (feature) =>
    setSelected((current) =>
      features.filter((f) =>
        f === feature ? !current.includes(f) : current.includes(f)
      )
    );

  return (
    <section id="pricing" style={section} data-reveal-stagger>
      <p style={sectionLabel}>06 / Harga</p>
      <h2 style={sectionTitle}>Harga mengikuti fitur yang Anda butuhkan</h2>
      <p style={sectionIntro}>
        Setiap proyek berbeda, jadi biayanya dihitung dari fitur yang dipilih.
        Tandai kebutuhan Anda, lalu kami kirimkan estimasinya.
      </p>

      {/* Bukti kepercayaan */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "1.5rem 2rem",
          padding: "1.5rem 1.6rem",
          marginBottom: "14px",
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: "14px",
        }}
      >
        <div style={{ flexShrink: 0 }}>
          <span
            style={{
              display: "block",
              fontSize: "40px",
              fontWeight: 500,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: colors.accent,
            }}
          >
            {trust.value}
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: "10px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: colors.textDim,
            }}
          >
            {trust.label}
          </span>
        </div>

        <div style={{ flex: "1 1 320px" }}>
          <p
            style={{
              fontSize: "15px",
              fontWeight: 500,
              color: colors.text,
              letterSpacing: "-0.01em",
              marginBottom: "6px",
            }}
          >
            {trust.headline}
          </p>
          <p
            style={{
              fontSize: "13px",
              color: colors.textMuted,
              lineHeight: 1.75,
              marginBottom: "12px",
            }}
          >
            {trust.description}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {trust.clients.map((client) => (
              <span
                key={client}
                style={{
                  fontFamily: mono,
                  fontSize: "11px",
                  padding: "4px 8px",
                  background: colors.bg,
                  border: `1px solid ${colors.border}`,
                  borderRadius: "5px",
                  color: colors.textMuted,
                }}
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Pilih kebutuhan → minta penawaran */}
      <div className="quote-panel">
        <div className="quote-options">
          <fieldset className="quote-group">
            <legend>Apa yang ingin Anda buat?</legend>
            <div className="quote-chips">
              {projectTypes.map((item) => (
                <label key={item} className="quote-chip">
                  <input
                    type="radio"
                    name="project-type"
                    checked={type === item}
                    onChange={() => setType(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="quote-group">
            <legend>Fitur apa saja yang diinginkan?</legend>
            <div className="quote-chips">
              {features.map((item) => (
                <label key={item} className="quote-chip">
                  <input
                    type="checkbox"
                    checked={selected.includes(item)}
                    onChange={() => toggleFeature(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>

          <div
            style={{
              paddingTop: "1.5rem",
              borderTop: `1px solid ${colors.border}`,
            }}
          >
            <p
              style={{
                fontSize: "14px",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: colors.text,
                marginBottom: "12px",
              }}
            >
              Sudah termasuk di setiap proyek
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              {included.map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "13px",
                    color: colors.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ color: colors.accent, flexShrink: 0 }}
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="quote-summary">
          <p style={summaryLabel}>Harga</p>
          <p
            style={{
              fontSize: "28px",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              color: colors.text,
              marginBottom: "10px",
            }}
          >
            Mengikuti fitur
          </p>
          <p
            style={{
              fontSize: "13px",
              color: colors.textMuted,
              lineHeight: 1.75,
              marginBottom: "24px",
            }}
          >
            Makin sederhana kebutuhannya, makin ringan biayanya. Anda menerima
            estimasi tertulis sebelum pengerjaan dimulai.
          </p>

          <div aria-live="polite" style={{ marginBottom: "24px" }}>
            <p style={summaryLabel}>Pilihan Anda</p>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: colors.text,
                lineHeight: 1.6,
              }}
            >
              {type || "Jenis belum dipilih"}
            </p>
            <p
              style={{
                fontSize: "13px",
                color: colors.textMuted,
                lineHeight: 1.7,
              }}
            >
              {selected.length > 0
                ? `${selected.length} fitur: ${selected.join(", ")}`
                : "Belum ada fitur yang dipilih"}
            </p>
          </div>

          <a
            href={whatsappLink(type, selected)}
            target="_blank"
            rel="noopener noreferrer"
            className="quote-cta"
          >
            Minta penawaran via WhatsApp →
          </a>
          <p
            style={{
              fontSize: "12px",
              color: colors.textMuted,
              lineHeight: 1.6,
              textAlign: "center",
              marginTop: "10px",
            }}
          >
            Konsultasi gratis sebelum mulai.
          </p>
        </div>
      </div>
    </section>
  );
}
