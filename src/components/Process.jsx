import { process } from "../data/siteData";
import { t } from "../i18n";
import {
  colors,
  mono,
  section,
  sectionLabel,
  sectionTitle,
  sectionIntro,
} from "../theme";

export default function Process() {
  return (
    <section id="process" style={section} data-reveal-stagger>
      <p style={sectionLabel}>04 / {t("Proses", "Process")}</p>
      <h2 style={sectionTitle}>{t("Cara kami bekerja", "How we work")}</h2>
      <p style={sectionIntro}>
        {t(
          "Kami memakai empat tahap yang sama di setiap proyek, jadi Anda tahu pekerjaannya sudah sampai mana.",
          "We follow the same four stages on every project, so you always know how far along the work is."
        )}
      </p>

      <div
        className="process-grid"
        style={{
          gap: "1px",
          border: `1px solid ${colors.border}`,
          borderRadius: "14px",
          overflow: "hidden",
          background: colors.border,
        }}
      >
        {process.map((item) => (
          <div
            key={item.step}
            className="process-card"
            style={{ padding: "1.6rem" }}
          >
            <span
              className="process-step"
              style={{
                fontFamily: mono,
                fontSize: "22px",
                fontWeight: 400,
                marginBottom: "14px",
              }}
            >
              {item.step}
            </span>
            <h3
              className="process-title"
              style={{
                fontSize: "14px",
                fontWeight: 500,
                marginBottom: "8px",
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: colors.textMuted,
                lineHeight: 1.7,
              }}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
