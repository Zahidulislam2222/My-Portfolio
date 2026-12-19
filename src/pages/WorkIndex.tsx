import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { studioConfig as config, orderedProjects } from "@/config/studio.config";
import { projectEvidence } from "@/config/project-evidence.config";
import { projectPath, workMeta } from "@/config/seo.config";
import {
  ContactSection,
  ProjectVisual,
  StudioNavigation,
} from "@/components/studio/EngineeringStudio";
import "@/components/studio/studio.css";
import { Breadcrumbs } from "./CaseStudy";

const WorkIndex = () => {
  useEffect(() => {
    document.title = workMeta().title;
  }, []);
  return (
    <div className="engineering-studio" id="top">
      <StudioNavigation base="/" />
      <main id="main" tabIndex={-1} className="studio-shell studio-case-main">
        <Breadcrumbs
          items={[
            { name: config.labels.breadcrumbHome, href: "/" },
            { name: config.labels.breadcrumbWork },
          ]}
        />
        <header className="studio-section-heading studio-work-heading">
          <div>
            <span className="studio-eyebrow">{config.labels.workPageEyebrow}</span>
            <h1>{config.labels.workPageTitle}</h1>
          </div>
          <p>{config.labels.workPageIntro}</p>
        </header>
        <section className="studio-work-group" aria-labelledby="work-list-title">
          <h2 id="work-list-title">
            {config.labels.filters[0]}
            <span>{orderedProjects.length}</span>
          </h2>
          <ol className="studio-work-list">
            {orderedProjects.map((project) => (
              <li key={project.id}>
                <a href={projectPath(project)} className="studio-work-item">
                  <div className="studio-work-thumb">
                    <ProjectVisual project={project} sizes="(max-width: 640px) 96px, 180px" decorative />
                    {project.image && project.imageKind !== "screenshot" && (
                      <span className="studio-image-kind-label">{config.labels.imageLabels[project.imageKind]}</span>
                    )}
                  </div>
                  <div className="studio-work-copy">
                    <small>{project.domain}</small>
                    <strong>{project.name}</strong>
                    <span>{project.summary}</span>
                    {projectEvidence[project.id]?.engagement.client && (
                      <span className="studio-project-client">
                        <span>{config.labels.clientLabel}</span>
                        {projectEvidence[project.id].engagement.client}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <ContactSection base="/" />
    </div>
  );
};

export default WorkIndex;
