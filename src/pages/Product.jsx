import { brand, contact, product } from "../data/siteData";
import { lang, t } from "../i18n";
import { pathFor } from "../routes";
import { mono, pageSection, pageTitle, sectionTitle } from "../theme";

const notifyLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  t(
    `Halo ${brand.name}, tolong kabari saya saat ${product.name} sudah bisa dipakai.`,
    `Hi ${brand.name}, please let me know when ${product.name} is available.`
  )
)}`;

/** Halaman "segera hadir" untuk produk yang belum dirilis. */
export default function Product() {
  return (
    <>
      <div className="product-hero">
        <div className="grid-backdrop" />
        <section
          style={{ ...pageSection, position: "relative" }}
          data-reveal-stagger
        >
          <div className="product-brand">
            <img src={product.logo} alt="" width="44" height="44" />
            <span>{product.name}</span>
          </div>
          <p className="product-status" style={{ fontFamily: mono }}>
            {t("Segera hadir", "Coming soon")}
          </p>
          <h1 style={pageTitle}>{product.title}</h1>
          <p className="project-lead">{product.description}</p>
          <div className="button-row">
            <a
              href={notifyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              {t("Kabari saya saat rilis", "Tell me when it launches")} →
            </a>
            <a href={pathFor(lang, "projects")} className="button button-ghost">
              {t("Lihat proyek kami", "See our projects")}
            </a>
          </div>
        </section>
      </div>

      <section
        style={{ ...pageSection, paddingTop: "72px" }}
        data-reveal-stagger
      >
        <h2 style={{ ...sectionTitle, marginBottom: "2rem" }}>
          {t("Yang sedang kami siapkan", "What we're preparing")}
        </h2>
        <div className="product-features">
          {product.features.map((feature) => (
            <div key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
