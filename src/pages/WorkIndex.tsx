import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { studioConfig as config, projectGroups } from "@/config/studio.config";
import { projectEvidence } from "@/config/project-evidence.config";
import { projectPath, workMeta } from "@/config/seo.config";
import {
  ContactSection,
  ImageKindLabel,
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
        {projectGroups.map((group) => (
        <section key={group.id} className="studio-work-group" aria-labelledby={`work-${group.id}`}>
          <h2 id={`work-${group.id}`}>
            {group.title}
            <span>{group.projects.length}</span>
          </h2>
          <p className="studio-work-intro">{group.intro}</p>
          <ol className="studio-work-list">
            {group.projects.map((project) => (
              <li key={project.id}>
                <a href={projectPath(project)} className="studio-work-item">
                  <div className="studio-work-thumb">
                    <ProjectVisual project={project} sizes="(max-width: 640px) 96px, 180px" decorative />
                    <ImageKindLabel project={project} />
                  </div>
                  <div className="studio-work-copy">
                    <small>{project.domain}</small>
                    <strong>{project.name}</strong>
                    <span>{project.summary}</span>
                    {projectEvidence[project.id].engagement.client && (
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
        ))}
      </main>
      <ContactSection base="/" />
    </div>
  );
};

export default WorkIndex;
