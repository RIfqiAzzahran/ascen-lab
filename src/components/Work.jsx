import { useState } from "react";
import Thumbnail from "./Thumbnail";
import CaseStudy from "./CaseStudy";
import { work } from "../data/siteData";
import { t } from "../i18n";
import {
  colors,
  mono,
  section,
  sectionLabel,
  sectionTitle,
  sectionIntro,
} from "../theme";

export default function Work() {
  const [caseProject, setCaseProject] = useState(null);

  return (
    <>
      <section id="work" style={section} data-reveal-stagger>
        <p style={sectionLabel}>03 / {t("Karya", "Work")}</p>
        <h2 style={sectionTitle}>{t("Proyek terpilih", "Selected projects")}</h2>
        <p style={sectionIntro}>
          {t(
            "Beberapa proyek yang sudah kami kerjakan dari desain sampai produksi.",
            "Some of the projects we have taken from design to production."
          )}
        </p>

        <div
          data-reveal-stagger
          style={{
            border: `1px solid ${colors.border}`,
            borderRadius: "14px",
            overflow: "hidden",
            background: colors.surface,
          }}
        >
          {work.map((project, i) => (
            <article
              key={project.name}
              className="work-item"
              data-reveal
              style={{
                padding: "1.75rem",
                borderTop: i > 0 ? `1px solid ${colors.border}` : "none",
              }}
            >
              <div className="work-row">
                <Thumbnail src={project.image} name={project.name} />

                <div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: "12px",
                      marginBottom: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <h3
                        className="work-title"
                        style={{
                          fontSize: "17px",
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {project.name}
                      </h3>
                      <span
                        style={{
                          fontFamily: mono,
                          fontSize: "11px",
                          color: colors.accent,
                          letterSpacing: "0.08em",
                        }}
                      >
                        {project.category}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: "11px",
                        color: colors.textDim,
                      }}
                    >
                      {project.year}
                    </span>
                  </div>

                  {project.client && (
                    <p
                      style={{
                        fontSize: "12px",
                        color: colors.textDim,
                        marginBottom: "8px",
                      }}
                    >
                      {t("Klien", "Client")}: {project.client}
                    </p>
                  )}

                  <p
                    style={{
                      fontSize: "13px",
                      color: colors.textMuted,
                      lineHeight: 1.75,
                      maxWidth: "560px",
                      marginBottom: "16px",
                    }}
                  >
                    {project.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}
                    >
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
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
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{ display: "flex", alignItems: "center", gap: "16px" }}
                    >
                      {project.caseStudy && (
                        <button
                          onClick={() => setCaseProject(project)}
                          className="case-trigger"
                        >
                          {t("Lihat studi kasus", "View case study")} →
                        </button>
                      )}
                      {[
                        { href: project.github, label: "GitHub" },
                        { href: project.live, label: "Live" },
                      ]
                        .filter((link) => link.href && link.href !== "#")
                        .map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="work-link"
                            style={{ fontSize: "12px", textDecoration: "none" }}
                          >
                            {link.label} ↗
                          </a>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Di luar section: anak langsung section ikut animasi reveal-stagger,
          yang akan terulang (dan membuat dialog transparan) setiap dibuka. */}
      <CaseStudy project={caseProject} onClose={() => setCaseProject(null)} />
    </>
  );
}
