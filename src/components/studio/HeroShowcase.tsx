import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers3,
  Package,
} from "lucide-react";
import CardCarousel from "./CardCarousel";
import HeroCopyCarousel from "./HeroCopyCarousel";
import { useMotionValue } from "framer-motion";
import { heroShowcase as hero } from "@/config/hero.config";
import {
  studioConfig as config,
  studioProjects,
  type StudioProject,
} from "@/config/studio.config";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import "./hero-showcase.css";

export default function HeroShowcase({
  onProject,
}: {
  onProject: (project: StudioProject) => void;
}) {
  const [active, setActive] = useState(0);
  const [selectionVersion, setSelectionVersion] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const reduced = useReducedMotionPreference();
  const rotation = useMotionValue(0);
  const heroRegion = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const mode = hero.modes[active];
  const project = studioProjects.find((item) => item.id === mode.projectId)!;
  const turnPaused = reduced || !inView || !pageVisible || focused || hovered;
  const cycling = !turnPaused;
  useEffect(() => {
    const visible = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", visible);
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (heroRegion.current) observer?.observe(heroRegion.current);
    return () => { document.removeEventListener("visibilitychange", visible); observer?.disconnect(); };
  }, []);
  const select = (index: number) => {
    setActive(index);
    setSelectionVersion((version) => version + 1);
  };
  return (
    <section id="home" className="showcase-hero studio-shell">
      <div className="showcase-introline">
        <span className="showcase-identity">
          <span className="showcase-portrait">
            <img src={config.portrait.small} srcSet={`${config.portrait.small} 1x, ${config.portrait.large} 2x`}
              alt={config.identity.name} width={72} height={72} />
          </span>
          <span className="showcase-identity-text">
            <span>{hero.identity}</span>
            <a href={config.agency.href}>
              {config.agency.label}
              <ArrowUpRight size={13} />
            </a>
          </span>
        </span>
        <span className="studio-availability">
          <i />
          {config.hero.availability}
        </span>
      </div>
      <div className="showcase-layout" ref={heroRegion}
        onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}>
        <div className="showcase-copy">
          <HeroCopyCarousel active={active} rotation={rotation} />
          <div className="studio-hero-actions">
            <a className="studio-button primary" href={config.agency.contactUrl}>
              {config.hero.primary}
              <ArrowUpRight size={18} />
            </a>
            <a className="studio-text-link" href="#projects">
              {config.hero.secondary}
              <ArrowDown size={15} />
            </a>
          </div>
          <a className="showcase-proof" href="#testimonials">
            <span className="studio-eyebrow">{config.labels.heroProof}</span>
            {/* The Upwork review flagged heroProof, chosen by flag so adding reviews never swaps it. */}
            <q>{(config.reviews.find((review) => review.heroProof) ?? config.reviews[0]).excerpt}</q>
            <span>
              {config.labels.reviewMore}
              <ArrowRight size={14} />
            </span>
          </a>
        </div>
        <div className="showcase-workspace" role="group" aria-roledescription="carousel" aria-label={hero.tabLabel}
          style={{ "--card-accent": mode.accent } as CSSProperties}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}>
          <div className="showcase-workspace-top">
            <span>{hero.workspace}</span>
            <span aria-hidden="true">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(hero.modes.length).padStart(2, "0")}
            </span>
          </div>
          <div
            className="showcase-tabs"
            role="tablist"
            aria-label={hero.tabLabel}
          >
            {hero.modes.map((item, i) => (
              <button
                key={item.id}
                ref={(element) => {
                  tabs.current[i] = element;
                }}
                id={`hero-tab-${item.id}`}
                role="tab"
                aria-selected={active === i}
                aria-controls="hero-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(event) => {
                  let next = i;
                  if (event.key === "ArrowRight")
                    next = (i + 1) % hero.modes.length;
                  else if (event.key === "ArrowLeft")
                    next = (i - 1 + hero.modes.length) % hero.modes.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = hero.modes.length - 1;
                  else return;
                  event.preventDefault();
                  select(next);
                  tabs.current[next]?.focus();
                }}
              >
                {i === 0 ? (
                  <Package size={16} />
                ) : i === 1 ? (
                  <Layers3 size={16} />
                ) : (
                  <Cpu size={16} />
                )}{" "}
                {item.label}
              </button>
            ))}
          </div>
          <div
            id="hero-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${mode.id}`}
            aria-live={cycling ? "off" : "polite"}
            tabIndex={0}
          >
            <CardCarousel active={active} selectionVersion={selectionVersion} paused={turnPaused} reduced={reduced} onActiveChange={setActive} rotation={rotation} />
            <div className="showcase-project-copy">
              <span className="studio-eyebrow">{project.name}</span>
              <h2>{mode.title}</h2>
              <p>{mode.decision}</p>
              <button
                className="studio-text-link"
                onClick={() => onProject(project)}
              >
                {hero.open}
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
          <span className="showcase-hint">{hero.hint}</span>
        </div>
      </div>
    </section>
  );
}
