import { clients } from "../data/siteData";
import { t } from "../i18n";
import {
  colors,
  mono,
  section,
  sectionLabel,
  sectionTitle,
  sectionIntro,
} from "../theme";

/**
 * Slider tak berujung: isi diulang `repeat` kali dalam satu grup supaya
 * selalu lebih lebar dari layar, lalu grup itu digandakan. Track digeser
 * tepat 50% (satu grup), jadi loop-nya mulus tanpa lompatan.
 */
function Marquee({ items, renderItem, direction, duration, repeat = 1 }) {
  const group = Array.from({ length: repeat }, () => items).flat();

  return (
    <div className="marquee">
      <div
        className={`marquee-track marquee-${direction}`}
        style={{ "--marquee-duration": `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="marquee-group"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {group.map((item, i) => renderItem(item, `${copy}-${i}`))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { logos, testimonials } = clients;
  const hasTestimonials = testimonials.length > 0;
  const logoScale = (src) => logos.find((l) => l.src === src)?.scale ?? 1;

  return (
    <section id="clients" style={section} data-reveal-stagger>
      <p style={sectionLabel}>04 / {t("Klien", "Clients")}</p>
      <h2 style={sectionTitle}>
        {hasTestimonials
          ? t("Apa kata mereka", "What they say")
          : t("Dipercaya oleh", "Trusted by")}
      </h2>
      <p style={sectionIntro}>
        {t(
          "Bisnis dan organisasi yang sudah mempercayakan produk digitalnya kepada kami.",
          "Businesses and organizations that have trusted us with their digital products."
        )}
      </p>

      {/* Dipercaya oleh — bergerak ke kanan */}
      <div style={{ marginBottom: hasTestimonials ? "2.5rem" : 0 }}>
        {hasTestimonials && (
          <p
            style={{
              fontFamily: mono,
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: colors.textDim,
              marginBottom: "1rem",
            }}
          >
            {t("Dipercaya oleh", "Trusted by")}
          </p>
        )}
        <Marquee
          items={logos}
          direction="right"
          duration={30}
          repeat={3}
          renderItem={(logo, key) => (
            <div key={key} className="logo-tile" title={logo.name}>
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                style={{ transform: `scale(${logo.scale ?? 1})` }}
              />
            </div>
          )}
        />
      </div>

      {/* Testimoni — bergerak ke kiri */}
      {hasTestimonials && (
        <Marquee
          items={testimonials}
          direction="left"
          duration={45}
          repeat={2}
          renderItem={(item, key) => (
            <figure key={key} className="testimonial-card">
              <span
                aria-hidden="true"
                style={{
                  fontSize: "40px",
                  lineHeight: 0.6,
                  color: colors.accent,
                  fontFamily: "Georgia, serif",
                  height: "18px",
                }}
              >
                “
              </span>
              <blockquote
                style={{
                  fontSize: "14px",
                  color: colors.textMuted,
                  lineHeight: 1.75,
                  flex: 1,
                }}
              >
                {item.quote}
              </blockquote>
              <figcaption
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  paddingTop: "16px",
                  borderTop: `1px solid ${colors.border}`,
                }}
              >
                <span className="testimonial-avatar">
                  <img
                    src={item.logo}
                    alt=""
                    loading="lazy"
                    style={{ transform: `scale(${logoScale(item.logo)})` }}
                  />
                </span>
                <span style={{ minWidth: 0 }}>
                  <span
                    className="testimonial-name"
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    {item.name || item.company}
                  </span>
                  {item.name && (
                    <span
                      style={{
                        display: "block",
                        fontFamily: mono,
                        fontSize: "11px",
                        color: colors.textDim,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {[item.role, item.company].filter(Boolean).join(", ")}
                    </span>
                  )}
                </span>
              </figcaption>
            </figure>
          )}
        />
      )}
    </section>
  );
}
