import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import portrait from "../assets/me.jpg";
import { PROJECT_IMAGES } from "../data/projects.js";
import {
  Arrow,
  Calendar,
  CategoryIcon,
  ExternalLink,
  Globe,
  Layers,
  PenTool,
  Smartphone,
} from "./Icons.jsx";

function useScrollReveal(ref, immediate) {
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return undefined;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, immediate]);

  return visible;
}

export function RevealSection({
  as = "div",
  className = "",
  immediate = false,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const visible = useScrollReveal(ref, immediate);
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`reveal-block ${className}`.trim()}
      data-visible={visible ? "true" : "false"}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function AnimatedText({
  as = "h2",
  text = "",
  className = "",
  immediate = false,
  id,
}) {
  const ref = useRef(null);
  const visible = useScrollReveal(ref, immediate);
  const Tag = as;
  const words = String(text).trim().split(/\s+/).filter(Boolean);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`animated-text ${className}`.trim()}
      data-visible={visible ? "true" : "false"}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="word-mask">
            <span className="word-inner" style={{ "--word-i": index }}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

export function LazyImage({
  src,
  alt = "",
  width,
  height,
  priority = false,
  className = "",
}) {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const loaded = loadedSrc === src;

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth <= 0) return undefined;
    const frame = requestAnimationFrame(() => setLoadedSrc(src));
    return () => cancelAnimationFrame(frame);
  }, [src]);

  return (
    <div
      className={`lazy-media ${className}`.trim()}
      data-loaded={loaded ? "true" : "false"}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setLoadedSrc(src)}
      />
      <span className="lazy-curtain" aria-hidden="true" />
    </div>
  );
}

export function Portrait({ priority = false }) {
  return (
    <figure className="portrait">
      <div className="portrait-mat">
        <div className="portrait-frame">
          <LazyImage
            src={portrait}
            alt="Portrait of Jignesh Prajapati"
            width={800}
            height={960}
            priority={priority}
          />
        </div>
      </div>
      <figcaption className="portrait-caption">
        <Layers size={14} />
        <span>Flutter · React Native · Full-Stack Web</span>
      </figcaption>
    </figure>
  );
}

const heroDisciplines = [
  {
    id: "mobile",
    label: "Mobile",
    Icon: Smartphone,
    mode: "mobile",
    stack: "Figma · Mobile UI · Prototyping",
    ctaLabel: "Explore Mobile Apps",
    category: "Mobile Apps",
    title: "Frutify mobile design concept",
    screens: [PROJECT_IMAGES.f[0], PROJECT_IMAGES.f[2]],
  },
  {
    id: "web",
    label: "Web",
    Icon: Globe,
    mode: "desktop",
    stack: "React · Python · Flask",
    ctaLabel: "Explore Web Projects",
    category: "Web Development",
    title: "Vintage Rides Hub web interface",
    screens: [PROJECT_IMAGES.vrh[1]],
  },
  {
    id: "uiux",
    label: "UI/UX",
    Icon: PenTool,
    mode: "desktop",
    stack: "Figma · Component Systems · Web UI",
    ctaLabel: "Explore UI/UX Work",
    category: "UI/UX",
    title: "FlightAware Figma concept",
    screens: [PROJECT_IMAGES.fa[0]],
  },
];

export function HeroStage() {
  const [activeId, setActiveId] = useState("mobile");
  const current =
    heroDisciplines.find((item) => item.id === activeId) ?? heroDisciplines[0];

  return (
    <div className="hero-stage" aria-label="Featured discipline previews">
      <div className="hero-stage-bar">
        <span className="mockup-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div
          className="hero-stage-tabs"
          role="group"
          aria-label="Switch portfolio discipline preview"
        >
          {heroDisciplines.map((item) => {
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                className="hero-stage-tab"
                aria-pressed={item.id === current.id}
                onClick={() => setActiveId(item.id)}
              >
                <Icon size={13} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`hero-stage-viewport ${
          current.mode === "mobile" ? "stage-mobile" : "stage-desktop"
        }`}
      >
        {heroDisciplines.map((item) => {
          const isActive = item.id === current.id;
          return (
            <div
              key={item.id}
              className="hero-stage-panel"
              data-active={isActive ? "true" : "false"}
              aria-hidden={!isActive}
            >
              {item.mode === "mobile" ? (
                <div className="mockup-phones">
                  <div className="mockup-phone-frame">
                    <LazyImage
                      src={item.screens[0]}
                      alt={`${item.title} primary view`}
                      width={390}
                      height={844}
                      priority={isActive}
                    />
                  </div>
                  <div className="mockup-phone-frame phone-secondary">
                    <LazyImage
                      src={item.screens[1]}
                      alt={`${item.title} secondary view`}
                      width={390}
                      height={844}
                      priority={isActive}
                    />
                  </div>
                </div>
              ) : (
                <div className="mockup-browser-frame">
                  <LazyImage
                    src={item.screens[0]}
                    alt={item.title}
                    width={1280}
                    height={800}
                    priority={isActive}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="hero-stage-foot">
        <span className="stack-line">{current.stack}</span>
        <Link
          className="text-link"
          to={`/projects?category=${encodeURIComponent(current.category)}`}
        >
          <span>{current.ctaLabel}</span>
          <Arrow size={14} />
        </Link>
      </div>
    </div>
  );
}

export function PageIntro({ label, title, description }) {
  return (
    <section className="page-intro wrap">
      <p className="eyebrow">{label}</p>
      <AnimatedText as="h1" text={title} immediate />
      {description && <p className="lead">{description}</p>}
    </section>
  );
}

const analyticsSeries = [
  { label: "64 GB", metric: "₹11,500 avg", detail: "Entry storage tier", y: 106, h: 46 },
  { label: "128 GB", metric: "₹18,900 avg", detail: "Midrange baseline", y: 84, h: 68 },
  { label: "256 GB", metric: "₹31,400 avg", detail: "High-capacity bump", y: 64, h: 88 },
  { label: "6 GB RAM", metric: "₹14,200 avg", detail: "Standard memory", y: 92, h: 60 },
  { label: "8 GB RAM", metric: "₹22,600 avg", detail: "Performance tier", y: 72, h: 80 },
  { label: "5G Ready", metric: "₹27,800 avg", detail: "Modem correlation", y: 52, h: 100 },
  { label: "Flagship", metric: "₹44,800 avg", detail: "Top brand segment", y: 40, h: 112 },
];

function AnalyticsPlaceholder() {
  const [activeBar, setActiveBar] = useState(5);
  const current = analyticsSeries[activeBar];

  return (
    <div className="analytics-placeholder">
      <div className="analytics-readout">
        <span className="analytics-series-name">{current.label}</span>
        <span className="analytics-series-val">{current.metric}</span>
        <span className="analytics-series-note">{current.detail}</span>
      </div>
      <svg
        className="analytics-chart"
        viewBox="0 0 420 176"
        width="420"
        height="176"
        fill="none"
        aria-label="Illustrative smartphone price chart. Sample values only."
      >
        <path
          d="M28 20v132h364"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M28 52h364M28 84h364M28 116h364"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeDasharray="4 4"
        />
        {analyticsSeries.map((bar, index) => {
          const x = 48 + index * 46;
          const isActive = index === activeBar;
          return (
            <g
              key={bar.label}
              className="analytics-bar-group"
              onMouseEnter={() => setActiveBar(index)}
            >
              <rect
                x={x}
                y={bar.y}
                width="28"
                height={bar.h}
                rx="4"
                className={isActive ? "analytics-bar active" : "analytics-bar"}
              />
            </g>
          );
        })}
        <path
          d="M62 110L108 86L154 66L200 94L246 74L292 52L338 38"
          stroke="var(--accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pointerEvents="none"
        />
        {analyticsSeries.map((bar, index) => {
          const cx = 62 + index * 46;
          const cy = [110, 86, 66, 94, 74, 52, 38][index];
          return (
            <circle
              key={`${bar.label}-dot`}
              cx={cx}
              cy={cy}
              r={index === activeBar ? 5 : 3.2}
              fill="var(--accent)"
              pointerEvents="none"
            />
          );
        })}
      </svg>
    </div>
  );
}

export function MockupStage({
  project,
  featured = false,
  interactive = false,
}) {
  const images = PROJECT_IMAGES[project.imagesKey] ?? [];
  const mobile = Boolean(project.hasMobileScreenshots);
  const initialIndex =
    project.coverIndex && project.coverIndex < images.length
      ? project.coverIndex
      : 0;
  const [screenIndex, setScreenIndex] = useState(initialIndex);
  const primarySrc = images[screenIndex] ?? images[0];
  const secondaryIndex = (screenIndex + 1) % images.length;
  const chromeLabel = mobile
    ? "Mobile App Preview"
    : project.coverMark
      ? "Project Overview"
      : project.category === "Data & Analytics"
      ? "Illustrative chart · sample data"
      : "Interface Preview";

  return (
    <div
      className={`mockup-stage ${
        !images.length
          ? "stage-analytics"
          : mobile
            ? "stage-mobile"
            : "stage-desktop"
      }`}
    >
      <div className="mockup-chrome">
        <span className="mockup-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {interactive && images.length > 1 ? (
          <div
            className="mockup-tabs"
            role="group"
            aria-label={`Switch ${project.cardTitle ?? project.title} preview screen`}
          >
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                className="mockup-tab"
                aria-pressed={screenIndex === idx}
                onClick={() => setScreenIndex(idx)}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        ) : (
          <span className="mockup-label">{chromeLabel}</span>
        )}
      </div>
      <div className="mockup-viewport">
        {images.length > 0 ? (
          mobile ? (
            <div className="mockup-phones">
              <div className="mockup-phone-frame">
                <LazyImage
                  src={primarySrc}
                  alt={`${project.cardTitle ?? project.title} screen ${screenIndex + 1}`}
                  width={390}
                  height={844}
                  priority={featured}
                />
              </div>
              {featured && images.length > 1 && (
                <div className="mockup-phone-frame phone-secondary">
                  <LazyImage
                    src={images[secondaryIndex]}
                    alt={`${project.cardTitle ?? project.title} screen ${secondaryIndex + 1}`}
                    width={390}
                    height={844}
                    priority={featured}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="mockup-browser-frame">
              <LazyImage
                src={primarySrc}
                alt={`${project.cardTitle ?? project.title} interface screen ${screenIndex + 1}`}
                width={1280}
                height={800}
                priority={featured}
              />
            </div>
          )
        ) : (
          project.coverMark ? (
            <div className="project-cover" aria-hidden="true">
              <CategoryIcon category={project.category} size={25} />
              <strong>{project.coverMark}</strong>
              <span>{project.coverDetail}</span>
            </div>
          ) : <AnalyticsPlaceholder />
        )}
      </div>
    </div>
  );
}

export function ProjectTile({ project }) {
  const title = project.cardTitle ?? project.title;
  return (
    <RevealSection as="article" className="project-tile">
      <Link to={`/projects/${project.slug}`} className="tile-link">
        <MockupStage project={project} />
        <div className="project-caption">
          <div className="caption-meta">
            <CategoryIcon category={project.category} size={14} />
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <Calendar size={13} />
            <span>{project.timeline}</span>
          </div>
          <AnimatedText as="h3" text={title} />
          <p className="tile-desc">{project.shortDesc}</p>
          <p className="stack-line">{project.tech.slice(0, 3).join(" · ")}</p>
          <span className="tile-arrow" aria-hidden="true">
            <Arrow />
          </span>
        </div>
      </Link>
    </RevealSection>
  );
}

export function ProjectSpotlight({ project, index, total }) {
  const step = String(index + 1).padStart(2, "0");
  const totalCount = String(total).padStart(2, "0");
  const title = project.cardTitle ?? project.title;

  return (
    <RevealSection
      as="article"
      className="spotlight-row"
      id={`spotlight-${project.slug}`}
      immediate={index === 0}
    >
      <div className="spotlight-sticky">
        <div className="spotlight-meta">
          <span className="step-index">
            {step} / {totalCount}
          </span>
          <span aria-hidden="true">·</span>
          <CategoryIcon category={project.category} size={14} />
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.timeline}</span>
        </div>
        <AnimatedText as="h3" text={title} immediate={index === 0} />
        <p className="spotlight-desc">{project.shortDesc}</p>
        <p className="stack-line">{project.tech.slice(0, 4).join(" · ")}</p>
        <div className="spotlight-actions">
          <Link className="button primary" to={`/projects/${project.slug}`}>
            <span>Read case study</span>
            <Arrow />
          </Link>
          {project.liveUrl && (
            <a
              className="button secondary"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Live site</span>
              <ExternalLink />
            </a>
          )}
        </div>
      </div>

      <div className="spotlight-visual">
        <MockupStage project={project} featured interactive />
      </div>
    </RevealSection>
  );
}
