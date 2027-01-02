import TagList from "../components/TagList";
import { brand, contact, projects } from "../data/siteData";
import { lang, t } from "../i18n";
import { pathFor } from "../routes";
import { pageSection, pageTitle, sectionLabel } from "../theme";

const whatsappLink = (projectName) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    t(
      `Halo ${brand.name}, saya baru membaca detail proyek ${projectName}. Saya ingin membuat proyek serupa.`,
      `Hi ${brand.name}, I just read about the ${projectName} project. I'd like to build a similar one.`
    )
  )}`;

export default function ProjectDetail({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const back = (
    <a href={pathFor(lang, "projects")} className="back-link">
      ← {t("Semua proyek", "All projects")}
    </a>
  );

  if (!project) {
    return (
      <section style={pageSection}>
        {back}
        <h1 style={pageTitle}>
          {t("Proyek tidak ditemukan", "Project not found")}
        </h1>
      </section>
    );
  }

  const { caseStudy } = project;
  const next = projects[(index + 1) % projects.length];
  const links = [
    { href: project.live, label: t("Buka proyek", "Open project") },
    { href: project.github, label: "GitHub" },
  ].filter((link) => link.href);
  const meta = [
    [t("Klien", "Client"), caseStudy.client ?? project.client],
    [t("Durasi", "Duration"), caseStudy.duration],
    [t("Lingkup", "Scope"), caseStudy.scope],
  ].filter(([, value]) => value);

  return (
    <article style={pageSection}>
      <header data-reveal-stagger>
        {back}
        <p style={sectionLabel}>
          {project.category} · {project.year}
        </p>
        <h1 style={pageTitle}>{project.name}</h1>
        <p className="project-lead">{project.description}</p>
        {links.length > 0 && (
          <div className="button-row">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-ghost"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      {project.image && (
        <div className="project-cover" data-reveal>
          <img
            src={project.image}
            alt={t(
              `Tampilan ${project.name}`,
              `Screenshot of ${project.name}`
            )}
          />
        </div>
      )}

      <dl className="case-meta" data-reveal>
        {meta.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="project-body" data-reveal-stagger>
        <section>
          <h2 style={sectionLabel}>{t("Tantangan", "Challenge")}</h2>
          <p>{caseStudy.challenge}</p>
        </section>

        <section>
          <h2 style={sectionLabel}>{t("Solusi", "Solution")}</h2>
          <ul>
            {caseStudy.solution.map((point) => (
              <li key={point}>
                <span aria-hidden="true">→</span>
                {point}
              </li>
            ))}
          </ul>
        </section>

        {caseStudy.results?.length > 0 && (
          <section>
            <h2 style={sectionLabel}>{t("Hasil", "Results")}</h2>
            <div className="case-results">
              {caseStudy.results.map((result) => (
                <div key={result.label}>
                  <strong>{result.value}</strong>
                  <span>{result.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 style={sectionLabel}>{t("Teknologi", "Technology")}</h2>
          <TagList tags={project.tags} />
        </section>
      </div>

      <div className="project-footer" data-reveal>
        <a
          href={whatsappLink(project.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="button"
        >
          {t("Buat proyek serupa", "Build a similar project")} →
        </a>
        <a href={pathFor(lang, "project", next.slug)} className="project-next">
          <span>{t("Proyek berikutnya", "Next project")}</span>
          {next.name} →
        </a>
      </div>
    </article>
  );
}
