import { useState } from "react";
import { pricing, clients, contact, brand } from "../data/siteData";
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
    `Halo ${brand.name}, saya ingin menjadwalkan diskusi dan minta estimasi proyek.`,
    type && `Jenis: ${type}`,
    features.length > 0 && `Fitur:\n${features.map((f) => `- ${f}`).join("\n")}`,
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

const CheckList = ({ items }) => (
  <ul
    style={{
      listStyle: "none",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    }}
  >
    {items.map((item) => (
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
);

export default function Pricing() {
  const { trust, title, scope, projectTypes, features, included, terms } =
    pricing;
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
        Setiap proyek dikerjakan berdasarkan ruang lingkup kebutuhan bisnis
        Anda. Ceritakan targetnya, lalu kami susun estimasi biaya dan waktu
        secara tertulis.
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
            {clients.logos.map(({ name }) => (
              <span
                key={name}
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
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Pilih kebutuhan → minta penawaran */}
      <div className="quote-panel">
        <div className="quote-options">
          <div>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 500,
                letterSpacing: "-0.02em",
                color: colors.text,
                marginBottom: "8px",
              }}
            >
              {title}
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: colors.textMuted,
                lineHeight: 1.75,
              }}
            >
              {scope}
            </p>
          </div>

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
            <CheckList items={included} />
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
              marginBottom: "16px",
            }}
          >
            Kami menghitung biayanya dari jenis proyek dan fitur yang Anda
            pilih.
          </p>
          <CheckList items={terms} />

          <div aria-live="polite" style={{ margin: "24px 0" }}>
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
            Jadwalkan Diskusi & Estimasi →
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
            Diskusi awal gratis untuk memetakan ruang lingkup kebutuhan dan
            estimasi biaya tertulis.
          </p>
        </div>
      </div>
    </section>
  );
}
