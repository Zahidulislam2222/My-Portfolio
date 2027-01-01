import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useScroll } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Code2,
  Copy,
  FileText,
  Github,
  Globe,
  Handshake,
  Layers3,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Menu,
  Network,
  Package,
  Plus,
  Wrench,
  X,
} from "lucide-react";
import {
  studioConfig as config,
  orderedProjects,
  projectGroups,
  projectResources,
  type StudioProject,
} from "@/config/studio.config";
import {
  documentBasePath,
  projectEvidence,
} from "@/config/project-evidence.config";
import { projectPath, seo } from "@/config/seo.config";
import "./studio.css";
import HeroShowcase from "./HeroShowcase";
import ExpertiseMarquee from "./ExpertiseMarquee";

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotionPreference();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: config.motion.revealDistance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: config.motion.revealDuration }}
    >
      {children}
    </motion.div>
  );
}

// Off the home page, section links point back to "/" and the brand goes home. A page without
// the contact block (404) sends its contact links to the home page too.
export function StudioNavigation({ base = "", contact = "#contact" }: { base?: string; contact?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <>
      <a className="studio-skip" href="#main">
        {config.labels.skip}
      </a>
      <header className="studio-header">
        <div className="studio-shell studio-nav">
          <a
            className="studio-brand"
            href={base ? "/" : "#home"}
          >
            <img className="studio-avatar" src={config.portrait.small} alt="" width={38} height={38} />
            <span>
              {config.identity.name}
              <small>{config.labels.identityRole}</small>
              <span className="sr-only">, {config.labels.home}</span>
            </span>
          </a>
          <nav
            className="studio-desktop-nav"
            aria-label={config.labels.mainNavigation}
          >
            {config.navigation.map((item) => (
              <a href={`${base}${item.href}`} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="studio-nav-actions">
            <a href={contact} className="studio-contact-link">
              {config.labels.talk} <ArrowUpRight size={17} />
            </a>
            <button
              ref={toggle}
              className="studio-menu-toggle"
              aria-label={open ? config.labels.closeMenu : config.labels.menu}
              aria-expanded={open}
              aria-controls="studio-mobile-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav
          id="studio-mobile-nav"
          className="studio-mobile-nav"
          aria-label={config.labels.mobileNavigation}
          hidden={!open}
        >
          {config.navigation.map((item) => (
            <a key={item.href} href={`${base}${item.href}`} onClick={() => setOpen(false)}>
              {item.label}
              <ArrowUpRight size={18} />
            </a>
          ))}
          <a href={contact} onClick={() => setOpen(false)}>
            {config.labels.talk} <ArrowUpRight size={18} />
          </a>
        </nav>
        <motion.div
          className="studio-progress"
          style={{ scaleX: scrollYProgress }}
        />
      </header>
    </>
  );
}

const isSpotlight = (project: StudioProject) =>
  config.spotlight.glow.includes(project.id);

const projectKind = (project: StudioProject) =>
  projectEvidence[project.id].engagement.type;

// Drawn covers say so. Screenshots and product covers show the real software and need no label.
export function ImageKindLabel({ project }: { project: StudioProject }) {
  const labels: Partial<Record<StudioProject["imageKind"], string>> = config.labels.imageLabels;
  const label = project.image && labels[project.imageKind];
  return label ? <span className="studio-image-kind-label" data-kind={project.imageKind}>{label}</span> : null;
}

// 720px variants come from scripts/make_web_images.py; originals stay the large source.
const cardVariant = (image: string) => image.replace(/\.(webp|png)$/, "-720.webp");
const CARD_SIZES = "(max-width: 640px) calc(100vw - 40px), (max-width: 1150px) 50vw, 660px";

export function ProjectVisual({
  project,
  sizes = CARD_SIZES,
  decorative = false,
}: {
  project: StudioProject;
  sizes?: string;
  // Inside a link that already names the project, the image only repeats it.
  decorative?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  if (project.image && imageFailed) {
    return (
      <div className="studio-capture-fallback">
        <Layers3 size={34} />
        <strong>{project.name}</strong>
        <span>{config.labels.imageUnavailable}</span>
      </div>
    );
  }
  if (project.image && !imageFailed)
    return (
      <div className={project.imageKind === "screenshot" ? `studio-project-capture capture-${project.id}` : "studio-project-artwork"}>
        {project.imageKind === "screenshot" && <div className="studio-browser-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <i>{project.name}</i>
        </div>}
        <img
          src={project.image}
          srcSet={`${cardVariant(project.image)} 720w, ${project.image} 1440w`}
          sizes={sizes}
          onError={() => setImageFailed(true)}
          loading="lazy"
          alt={decorative ? "" : project.imageAlt ?? `${project.name} public website screenshot`}
          width="1440"
          height="960"
        />
      </div>
    );
  if (project.visual === "terminal")
    return (
      <div className="studio-art-terminal" aria-hidden="true">
        <div className="art-window-title">
          <Code2 size={16} />
          {config.visual.terminal.title}
          <span>↗</span>
        </div>
        <div className="art-terminal-body">
          <span className="art-terminal-command">$ {config.visual.terminal.command}</span>
          {config.visual.terminal.lines.map((line, i) => (
            <p key={line}>
              <span>0{i + 1}</span>
              <ChevronRight size={13} />
              {line}
            </p>
          ))}
          <span className="art-terminal-cursor">▍</span>
        </div>
        <small>{config.visual.terminal.footer}</small>
      </div>
    );
  if (project.visual === "pipeline")
    return (
      <div className="studio-art-pipeline" aria-hidden="true">
        <span className="art-mini-label">{config.visual.pipeline.title}</span>
        <div className="art-pipeline-path">
          {config.visual.pipeline.stages.map((stage, i) => (
            <div key={stage}>
              <span>
                {i === 0 ? (
                  <Layers3 />
                ) : i === 1 ? (
                  <BrainCircuit />
                ) : i === 2 ? (
                  <Check />
                ) : (
                  <ArrowUpRight />
                )}
              </span>
              <small>{stage}</small>
            </div>
          ))}
        </div>
        <span className="art-pipeline-note">
          {config.visual.pipeline.footer}
        </span>
      </div>
    );
  return (
    <div className="studio-art-network" aria-hidden="true">
      <div className="art-network-grid" />
      <span className="art-mini-label">{config.visual.network.title}</span>
      <div className="art-network-orbit orbit-one" />
      <div className="art-network-orbit orbit-two" />
      <div className="art-network-center">
        <BrainCircuit size={36} />
        <small>{config.visual.network.center}</small>
      </div>
      {config.visual.network.nodes.map((node, i) => (
        <span className={`art-network-node node-${i}`} key={node}>
          <i />
          {node}
        </span>
      ))}
      <small className="art-network-footer">
        {config.visual.network.footer}
      </small>
    </div>
  );
}

// Plain clicks open the in-page dialog; modified clicks and crawlers follow the case-study URL.
const openInPage =
  (project: StudioProject, onProject: (project: StudioProject) => void) =>
  (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onProject(project);
  };

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split("\n\n").map((paragraph) => (
        <p className="studio-dialog-detail" key={paragraph}>{paragraph}</p>
      ))}
    </>
  );
}

function OutsideLink({ href, label, primary = false }: { href: string; label: string; primary?: boolean }) {
  return (
    <a
      className={`studio-button ${primary ? "primary" : "secondary"}`}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <span className="studio-link-label">
        <span>{label}</span>
        <span className="studio-link-host">{new URL(href).hostname}</span>
      </span>
      <ArrowUpRight size={17} />
    </a>
  );
}

// Shared by the in-page dialog (h2 title, h3 sections) and the case-study page (h1 title, h2 sections).
export function ProjectCaseBody({
  project,
  section: Section,
}: {
  project: StudioProject;
  section: "h2" | "h3";
}) {
  const { productUrl, liveUrl, shopUrl, links } = projectResources(project.id);
  const evidence = projectEvidence[project.id];
  return (
    <>
      <p className="studio-dialog-summary">{project.summary}</p>
      {(productUrl || liveUrl || shopUrl) && (
        <div className="studio-dialog-links studio-dialog-top-links">
          {productUrl && <OutsideLink href={productUrl} label={config.labels.productLabel} primary />}
          {liveUrl && (
            <OutsideLink href={liveUrl} label={config.labels.liveLabels[evidence.engagement.type]} primary={!productUrl} />
          )}
          {shopUrl && <OutsideLink href={shopUrl} label={config.labels.shopLabel} />}
        </div>
      )}
      {project.image && (
        <div className="studio-dialog-media">
          <ProjectVisual key={project.id} project={project} />
          <ImageKindLabel project={project} />
        </div>
      )}
      <div className="studio-dialog-proof">
        <span>{config.labels.buildLabel}</span>
        <p>{project.proof}</p>
      </div>
      <div className="studio-dialog-status">
        <span>{config.labels.projectStatus}</span>
        <p>{project.status}</p>
      </div>
      <div className="studio-dialog-engagement">
        <span>{config.labels.engagement}</span>
        <p>
          <strong>{evidence.engagement.type}</strong>
          {evidence.engagement.client && (
            <> · {evidence.engagement.client}</>
          )}
        </p>
        <p>{evidence.engagement.detail}</p>
      </div>
      <Section>{config.labels.problemHeading}</Section>
      <Paragraphs text={project.problem} />
      <Section>{config.labels.projectScope}</Section>
      <Paragraphs text={project.detail} />
      {project.why && (
        <>
          <Section>{config.labels.whyHeading}</Section>
          <Paragraphs text={project.why} />
        </>
      )}
      <div className="studio-tags">
        {project.stack.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="studio-ba-heading">
        <Section>{config.labels.problemsFixed}</Section>
        <p>{config.labels.problemsIntro}</p>
      </div>
      <ol className="studio-dialog-challenges">
        {evidence.challenges.map((item, index) => (
          <li key={item.problem} className="studio-ba-case">
            <span className="studio-ba-index">
              {config.labels.caseLabel}{" "}
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="studio-ba-pair">
              <div className="studio-ba-panel before">
                <span className="studio-ba-label">
                  <CircleAlert size={14} aria-hidden="true" />
                  {config.labels.problem}
                </span>
                <p>{item.problem}</p>
              </div>
              <span className="studio-ba-arrow" aria-hidden="true">
                <ArrowRight size={18} />
              </span>
              <div className="studio-ba-panel after">
                <span className="studio-ba-label">
                  <CircleCheck size={14} aria-hidden="true" />
                  {config.labels.result}
                </span>
                <p>{item.result}</p>
              </div>
            </div>
            <div className="studio-ba-fix">
              <span className="studio-ba-label">
                <Wrench size={14} aria-hidden="true" />
                {config.labels.fix}
              </span>
              <p>{item.fix}</p>
            </div>
          </li>
        ))}
      </ol>
      {project.limit && (
        <div className="studio-dialog-limit">
          <span>{config.labels.limitLabel}</span>
          <p>{project.limit}</p>
        </div>
      )}
      {(evidence.document || links.length > 0) && (
        <div className="studio-dialog-links">
          {evidence.document && (
            <a
              className="studio-button secondary"
              href={`${documentBasePath}${evidence.document.file}`}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={16} />
              {evidence.document.label}
              <ArrowUpRight size={15} />
            </a>
          )}
          {links.map((link) => (
            <a
              className="studio-button secondary"
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} />
              <span>{config.labels.sourceLabel} · {link.label}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      )}
      <p className="studio-dialog-evidence">
        {config.labels.referenceLabel}: {project.evidence}
      </p>
    </>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: StudioProject | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!project || !element) return;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className={`studio-dialog${project && isSpotlight(project) ? " is-spotlight" : ""}`}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <div className="studio-dialog-content">
          <button
            className="studio-dialog-close studio-icon-button"
            onClick={onClose}
            aria-label={config.labels.closeProject}
            autoFocus
          >
            <X />
          </button>
          <span className="studio-eyebrow">{project.domain}</span>
          <h2 id="project-dialog-title">{project.name}</h2>
          <a className="studio-text-link studio-case-link" href={projectPath(project)}>
            {config.labels.fullCaseStudy}
            <ArrowUpRight size={15} />
          </a>
          <ProjectCaseBody project={project} section="h3" />
        </div>
      )}
    </dialog>
  );
}

// Which projects each filter shows. "Selected" is the front group; the rest go by kind of project.
const listed = projectGroups.flatMap((group) => group.projects.map((project) => ({ project, group: group.id })));
const [selectedFilter, productFilter, clientFilter, buildFilter] = config.labels.filters;
const filtered: Record<(typeof config.labels.filters)[number], StudioProject[]> = {
  [selectedFilter]: listed.filter(({ group }) => group === "front").map(({ project }) => project),
  [productFilter]: listed.filter(({ project }) => projectKind(project) === "My product").map(({ project }) => project),
  [clientFilter]: listed.filter(({ project }) => projectKind(project) === "Client project").map(({ project }) => project),
  // Smaller builds stay in the full list and on the Work page.
  [buildFilter]: listed.filter(({ project, group }) => projectKind(project) === "Independent build" && group !== "archive").map(({ project }) => project),
};

function WorkSection({
  onProject,
}: {
  onProject: (project: StudioProject) => void;
}) {
  const [filter, setFilter] = useState<(typeof config.labels.filters)[number]>(
    config.labels.filters[0],
  );
  const [indexOpen, setIndexOpen] = useState(false);
  const cards = filtered[filter];
  return (
    <section id="projects" className="studio-section studio-shell">
      <Reveal className="studio-section-heading">
        <div>
          <span className="studio-eyebrow">{config.labels.workEyebrow}</span>
          <h2>{config.labels.workTitle}</h2>
        </div>
        <p>{config.labels.workIntro}</p>
      </Reveal>
      <div className="studio-work-toolbar">
        <div
          className="studio-filters"
          role="group"
          aria-label={config.labels.filterProjects}
        >
          {config.labels.filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={filter === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="studio-result-count" aria-live="polite">
          {String(cards.length).padStart(2, "0")}{" "}
          {config.labels.projectsCount}
        </span>
      </div>
      <div className="studio-project-grid">
        {cards.map((project, i) => (
          <Reveal
            key={project.id}
            className={`studio-project-card${isSpotlight(project) ? " is-spotlight" : ""}`}
          >
            {/* The link is the title; its ::after stretches over the whole card, so its name stays short. */}
            <div className="studio-project-open">
              <div className="studio-project-media">
                <ProjectVisual project={project} />
                <span className="studio-project-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {isSpotlight(project) && (
                  <span className="studio-spotlight-badge">
                    {config.labels.spotlightLabel}
                  </span>
                )}
                <span className="studio-project-arrow">
                  <ArrowUpRight size={24} />
                </span>
                {!project.image && (
                  <span className="studio-illustration-label">
                    {config.labels.illustration}
                  </span>
                )}
                <ImageKindLabel project={project} />
              </div>
              <div className="studio-project-meta">
                <span>{project.domain}</span>
                <span>{projectKind(project)}</span>
              </div>
              <h3>
                <a href={projectPath(project)} onClick={openInPage(project, onProject)}>
                  {project.name}
                </a>
              </h3>
              <p>{project.summary}</p>
              {projectEvidence[project.id].engagement.client && (
                <p className="studio-project-client">
                  <span>{config.labels.clientLabel}</span>
                  {projectEvidence[project.id].engagement.client}
                </p>
              )}
              <div className="studio-project-evidence">
                <span className="studio-eyebrow">
                  {config.labels.buildLabel}
                </span>
                <p>{project.proof}</p>
                <span className="studio-eyebrow">
                  {config.labels.deliveryLabel}
                </span>
                <strong>{project.status}</strong>
              </div>
              <div className="studio-tags">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
        {/* Fills the free half of an odd last row and leads to the Work page. */}
        {cards.length % 2 === 1 && (
          <Reveal className="studio-project-more">
            <a href={seo.work.path}>
              <span className="studio-eyebrow">
                {orderedProjects.length} {config.labels.moreEyebrow}
              </span>
              <strong>{config.labels.moreTitle}</strong>
              <span>{config.labels.moreText}</span>
              <span className="studio-text-link">
                {config.labels.allWork}
                <ArrowUpRight size={18} />
              </span>
            </a>
          </Reveal>
        )}
      </div>
      <div className="studio-index-toggle">
        <button
          className="studio-text-link"
          onClick={() => setIndexOpen(!indexOpen)}
          aria-expanded={indexOpen}
          aria-controls="studio-project-index"
        >
          {indexOpen ? config.labels.lessProjects : config.labels.allProjects}
          <span>({orderedProjects.length})</span>
          {indexOpen ? <X size={18} /> : <Plus size={18} />}
        </button>
      </div>
      <div
        id="studio-project-index"
        className="studio-project-index"
        hidden={!indexOpen}
      >
        <div className="studio-index-heading">
          <span>{config.labels.index}</span>
          <span>
            {orderedProjects.length} {config.labels.allCount}
          </span>
        </div>
        {orderedProjects.map((project, i) => (
          <a key={project.id} href={projectPath(project)} onClick={openInPage(project, onProject)}>
            <span className="studio-index-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <strong>{project.name}</strong>
              <small>{project.status}</small>
            </span>
            <span className="studio-index-category">{projectKind(project)}</span>
            <ArrowUpRight size={21} />
          </a>
        ))}
      </div>
    </section>
  );
}

function ExpertiseSection() {
  const icons = { layers: Layers3, network: Network, wrench: Wrench };
  return (
    <section id="skills" className="studio-section studio-expertise">
      <div className="studio-shell">
        <Reveal className="studio-section-heading">
          <div>
            <span className="studio-eyebrow">
              {config.labels.expertiseEyebrow}
            </span>
            <h2>{config.labels.expertiseTitle}</h2>
          </div>
          <span className="studio-section-glyph" aria-hidden="true">
            ✳
          </span>
        </Reveal>
        <div className="studio-expertise-grid">
          {config.expertise.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal className="studio-expertise-item" key={item.title}>
                <div className="studio-expertise-icon">
                  <Icon size={28} />
                  <span>0{i + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul>
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Plus size={12} />
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const [active, setActive] = useState(0);
  const step = config.process[active];
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  return (
    <section id="process" className="studio-section studio-shell">
      <Reveal className="studio-section-heading">
        <div>
          <span className="studio-eyebrow">{config.labels.processEyebrow}</span>
          <h2>{config.labels.processTitle}</h2>
        </div>
        <p>{config.labels.processIntro}</p>
      </Reveal>
      <Reveal className="studio-process">
        <div
          className="studio-process-tabs"
          role="tablist"
          aria-label={config.labels.processAria}
        >
          {config.process.map((item, i) => (
            <button
              key={item.title}
              ref={(element) => {
                tabs.current[i] = element;
              }}
              id={`process-tab-${i}`}
              role="tab"
              aria-controls="process-panel"
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => {
                let next = i;
                if (event.key === "ArrowRight" || event.key === "ArrowDown")
                  next = (i + 1) % config.process.length;
                else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
                  next =
                    (i - 1 + config.process.length) % config.process.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = config.process.length - 1;
                else return;
                event.preventDefault();
                setActive(next);
                tabs.current[next]?.focus();
              }}
            >
              <span>0{i + 1}</span>
              {item.title}
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
        <div
          id="process-panel"
          className="studio-process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${active}`}
        >
          <div className="studio-process-description">
            <span className="studio-eyebrow">
              0{active + 1} / {step.title.toUpperCase()}
            </span>
            <h3>{step.subtitle}</h3>
            <p>{step.description}</p>
            <div className="studio-process-output">
              <Check size={17} />
              {step.output}
            </div>
          </div>
          <div
            className="studio-process-code"
            aria-label={config.labels.workflowAria}
          >
            <div>
              <Code2 size={16} />
              <span>{config.labels.workflowFile}</span>
              <span>{config.labels.shortIllustration}</span>
            </div>
            <pre>
              {step.lines.map((line, i) => (
                <span key={line}>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  <code>{line}</code>
                  {"\n"}
                </span>
              ))}
            </pre>
            <span className="studio-code-comment">// {step.output}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ClientReviews() {
  return (
    <section id="testimonials" className="studio-section studio-reviews">
      <div className="studio-shell">
        <Reveal className="studio-reviews-heading">
          <div>
            <span className="studio-eyebrow">
              {config.labels.reviewEyebrow}
            </span>
            <h2>{config.labels.reviewTitle}</h2>
          </div>
          <div>
            <p>{config.labels.reviewIntro}</p>
            <a
              className="studio-text-link"
              href={config.reviewUrl}
              target="_blank"
              rel="noreferrer"
            >
              {config.labels.reviewProfile}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <div className="studio-review-grid">
          {config.reviews.map((review, i) => (
            <Reveal className="studio-review-card" key={review.role}>
              <div className="studio-review-top">
                <span aria-hidden="true">“</span>
                <span>{review.date}</span>
              </div>
              <blockquote>{review.excerpt}</blockquote>
              <div className="studio-review-author">
                <span>{review.upwork ? config.labels.reviewAuthor : config.labels.reviewAuthorDirect}</span>
                <h3>{review.role}</h3>
                {review.tags?.length > 0 && (
                  <ul className="studio-review-tags">
                    {review.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                )}
              </div>
              <details>
                <summary>
                  {config.labels.reviewFull}
                  <Plus size={15} aria-hidden="true" />
                </summary>
                <p>{review.content}</p>
              </details>
              <span className="studio-review-index" aria-hidden="true">
                0{i + 1}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="studio-section studio-about">
      <div className="studio-shell studio-about-grid">
        <Reveal className="studio-about-art">
          <div className="studio-about-gridlines" />
          <div className="studio-background-story">
            <span className="studio-eyebrow">
              {config.labels.backgroundLabel}
            </span>
            <Network size={54} strokeWidth={1} aria-hidden="true" />
            <h3>{config.labels.backgroundTitle}</h3>
            <p>{config.labels.backgroundText}</p>
          </div>
          <span className="studio-about-signature">{config.identity.name}</span>
          <span className="studio-about-coordinate" aria-hidden="true">
            {config.labels.aboutCoordinate}
          </span>
        </Reveal>
        <Reveal className="studio-about-copy">
          <span className="studio-eyebrow">{config.labels.aboutEyebrow}</span>
          <h2>{config.labels.aboutTitle}</h2>
          <p>{config.labels.aboutBody}</p>
          <p>{config.labels.aboutSecond}</p>
          <details className="studio-commitments">
            <summary>
              {config.labels.principlesLabel}
              <Plus size={16} aria-hidden="true" />
            </summary>
            <dl>
              {config.commitments.map((item) => (
                <div key={item.key}>
                  <dt>{item.key}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details className="studio-commitments studio-site-note">
            <summary>
              {config.labels.siteLabel}
              <Plus size={16} aria-hidden="true" />
            </summary>
            <p>{config.labels.siteText}</p>
          </details>
          <div className="studio-about-links">
            <a
              className="studio-text-link"
              href={config.socials.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {config.labels.linkedin}
              <ArrowUpRight size={17} />
            </a>
            <a
              className="studio-text-link"
              href={config.socials.github}
              target="_blank"
              rel="noreferrer"
            >
              {config.labels.github}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection({ base = "" }: { base?: string }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const channelIcons = {
    email: Mail,
    linkedin: Linkedin,
    upwork: ArrowUpRight,
    phone: Phone,
    whatsapp: MessageCircle,
    github: Github,
  };
  const agencyIcons = { website: Globe, software: Package, agencies: Handshake };
  return (
    <footer id="contact" className="studio-contact">
      <div className="studio-shell">
        <Reveal>
          <div className="studio-contact-top">
            <span className="studio-eyebrow">
              {config.labels.contactEyebrow}
            </span>
            <span className="studio-availability">
              <i />
              {config.hero.availability}
            </span>
          </div>
          <div className="studio-contact-grid">
            <h2>{config.labels.contactTitle}</h2>
            <div>
              <p>{config.labels.contactBody}</p>
              <a href={config.socials.email} className="studio-button primary">
                {config.labels.contactAction}
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
          <nav
            className="studio-contact-channels"
            aria-label={config.labels.contactChannelsLabel}
          >
            {config.contactChannels.map((channel) => {
              const Icon = channelIcons[channel.id];
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                >
                  <span className="studio-channel-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="studio-channel-copy">
                    <strong>{channel.label}</strong>
                    <span>{channel.value}</span>
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              );
            })}
          </nav>
          <div className="studio-email-row studio-contact-copy-row">
            <button
              className="studio-text-link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(config.identity.email);
                  setCopyStatus("copied");
                } catch {
                  setCopyStatus("failed");
                }
              }}
            >
              {copyStatus === "copied" ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}
              <span aria-live="polite">
                {copyStatus === "copied"
                  ? config.labels.copied
                  : copyStatus === "failed"
                    ? config.labels.copyFailed
                    : config.labels.copy}
              </span>
            </button>
          </div>
          <div className="studio-social">
            <div className="studio-social-head">
              <span className="studio-eyebrow">
                {config.labels.agencyEyebrow}
              </span>
              <p>{config.labels.agencyIntro}</p>
            </div>
            <ul
              className="studio-social-list"
              aria-label={config.labels.agencyLabel}
            >
              {config.agency.links.map((link) => {
                const Icon = agencyIcons[link.id];
                return (
                  <li key={link.id}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <span className="studio-social-icon">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="studio-social-copy">
                        <strong>{link.label}</strong>
                        <span>{link.handle}</span>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
        <div className="studio-footer-bottom">
          <a className="studio-footer-brand" href={base ? "/" : "#home"}>
            {config.identity.name}
            {/* The prerendered year can trail the visitor's clock across New Year. */}
            <span suppressHydrationWarning>© {new Date().getFullYear()}</span>
          </a>
          <p className="studio-footer-note">
            <span>{config.labels.footerNote}</span> {config.labels.visitNote}
          </p>
          <a href="#top">
            {config.labels.backTop}
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function EngineeringStudio() {
  const [selected, setSelected] = useState<StudioProject | null>(null);
  return (
    <div className="engineering-studio" id="top">
      <StudioNavigation />
      <main id="main" tabIndex={-1}>
        <HeroShowcase onProject={setSelected} />
        <ExpertiseMarquee />
        <ClientReviews />
        <WorkSection onProject={setSelected} />
        <ExpertiseSection />
        <ProcessSection />
        <AboutSection />
      </main>
      <ContactSection />
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
