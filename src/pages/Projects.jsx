import Thumbnail from "../components/Thumbnail";
import TagList from "../components/TagList";
import { projects, projectsPage } from "../data/siteData";
import { lang, t } from "../i18n";
import { pathFor } from "../routes";
import { pageSection, pageTitle, sectionIntro, sectionLabel } from "../theme";

export default function Projects() {
  return (
    <section style={pageSection} data-reveal-stagger>
      <p style={sectionLabel}>{t("Proyek", "Projects")}</p>
      <h1 style={pageTitle}>{projectsPage.title}</h1>
      <p style={sectionIntro}>{projectsPage.description}</p>

      <div className="project-grid" data-reveal-stagger>
        {projects.map((project) => (
          <a
            key={project.slug}
            href={pathFor(lang, "project", project.slug)}
            className="project-card"
          >
            <Thumbnail src={project.image} name={project.name} />
            <div className="project-card-body">
              <p className="project-card-meta">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </p>
              <h2 className="project-card-title">{project.name}</h2>
              <p className="project-card-text">{project.description}</p>
              <TagList tags={project.tags} />
              <span className="project-card-more">
                {t("Lihat detail", "View details")} →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
