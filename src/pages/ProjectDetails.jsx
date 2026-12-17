import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatedText, LazyImage, PageIntro } from "../components/Editorial.jsx";
import {
  Arrow,
  Briefcase,
  Calendar,
  Close,
  ExternalLink,
  GitHub,
  Wrench,
} from "../components/Icons.jsx";
import { getProjectBySlug, PROJECTS, PROJECT_IMAGES } from "../data/projects.js";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState(null);

  const images = project ? PROJECT_IMAGES[project.imagesKey] ?? [] : [];
  const activeScreen =
    lightbox && lightbox.slug === slug ? lightbox.index : null;

  useEffect(() => {
    if (activeScreen === null || !images.length) return undefined;

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setLightbox(null);
      } else if (event.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { slug, index: (prev.index + 1) % images.length } : null
        );
      } else if (event.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? { slug, index: (prev.index - 1 + images.length) % images.length }
            : null
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeScreen, images.length, slug]);

  if (!project) return <NotFound />;

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const labelTitle = project.cardTitle ?? project.title;

  return (
    <>
      <div className="wrap back-row">
        <Link className="text-link" to="/projects">
          <Arrow direction="left" />
          <span>All work</span>
        </Link>
      </div>

      <PageIntro
        label={`Case study / ${project.category}`}
        title={project.title}
        description={project.shortDesc}
      />

      <hr className="section-rule" />

      <section className="wrap facts-band" aria-label="Project metadata">
        <dl className="project-facts">
          <div>
            <dt>
              <Briefcase size={14} />
              <span>Role</span>
            </dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>
              <Calendar size={14} />
              <span>Year</span>
            </dt>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <dt>
              <Wrench size={14} />
              <span>Tools</span>
            </dt>
            <dd>{project.tech.join(", ")}</dd>
          </div>
        </dl>
      </section>

      <hr className="section-rule" />

      <section className="wrap detail-summary" aria-labelledby="highlights-title">
        <div className="detail-sticky">
          <p className="eyebrow">Overview</p>
          <AnimatedText as="h2" id="highlights-title" text="What went into it" />
        </div>
        <div>
          <ul className="editorial-list">
            {project.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {(project.liveUrl || project.githubUrl || project.caseStudyUrl) && (
            <div className="inline-links">
              {project.liveUrl && (
                <a
                  className="button primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live project</span>
                  <ExternalLink size={15} />
                </a>
              )}
              {project.caseStudyUrl && (
                <a className="button secondary" href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                  <span>Studio case study</span>
                  <ExternalLink size={15} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  className="button secondary"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHub size={15} />
                  <span>GitHub repository</span>
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {images.length > 0 && (
        <>
          <hr className="section-rule" />
          <section className="wrap detail-gallery" aria-labelledby="gallery-title">
            <div className="gallery-header">
              <p className="eyebrow">Screens</p>
              <AnimatedText as="h2" id="gallery-title" text="Project screens" />
            </div>
            <div
              className={
                project.hasMobileScreenshots
                  ? "gallery-grid gallery-mobile"
                  : "gallery-grid"
              }
            >
              {images.map((src, index) => (
                <figure key={src} className="gallery-item">
                  <button
                    type="button"
                    className={`gallery-frame ${
                      project.hasMobileScreenshots
                        ? "frame-mobile"
                        : "frame-desktop"
                    }`}
                    onClick={() => setLightbox({ slug, index })}
                    aria-label={`Inspect ${labelTitle} screenshot ${index + 1} in lightbox`}
                  >
                    {!project.hasMobileScreenshots && (
                      <div className="mockup-chrome" aria-hidden="true">
                        <span className="mockup-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="mockup-label">
                          Screen {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                    <div className="gallery-media">
                      <LazyImage
                        src={src}
                        width={project.hasMobileScreenshots ? 390 : 1280}
                        height={project.hasMobileScreenshots ? 844 : 800}
                        priority={index === 0}
                        alt={`${labelTitle}, screenshot ${index + 1}`}
                      />
                    </div>
                  </button>
                </figure>
              ))}
            </div>
          </section>
        </>
      )}

      <hr className="section-rule" />

      <div className="wrap next-wrap">
        <Link className="next-project" to={`/projects/${next.slug}`}>
          <span className="eyebrow">Next project</span>
          <span>
            {next.cardTitle ?? next.title} <Arrow />
          </span>
        </Link>
      </div>

      {activeScreen !== null && images[activeScreen] && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${labelTitle} screenshot ${activeScreen + 1} of ${images.length}`}
          onClick={() => setLightbox(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-bar">
              <span className="eyebrow">
                {labelTitle} · Screen {String(activeScreen + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <div className="lightbox-controls">
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lightbox-btn"
                      onClick={() =>
                        setLightbox({
                          slug,
                          index:
                            (activeScreen - 1 + images.length) % images.length,
                        })
                      }
                      aria-label="Previous screenshot"
                    >
                      <Arrow direction="left" size={16} />
                    </button>
                    <button
                      type="button"
                      className="lightbox-btn"
                      onClick={() =>
                        setLightbox({
                          slug,
                          index: (activeScreen + 1) % images.length,
                        })
                      }
                      aria-label="Next screenshot"
                    >
                      <Arrow direction="right" size={16} />
                    </button>
                  </>
                )}
                <a
                  className="lightbox-btn"
                  href={images[activeScreen]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open original image in new tab"
                  title="Open original image in new tab"
                >
                  <ExternalLink size={15} />
                </a>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setLightbox(null)}
                  aria-label="Close lightbox"
                  autoFocus
                >
                  <Close size={17} />
                </button>
              </div>
            </div>
            <div className="lightbox-stage">
              <img
                src={images[activeScreen]}
                alt={`${labelTitle}, screenshot ${activeScreen + 1}`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function NotFound() {
  return (
    <>
      <PageIntro
        label="Case study"
        title="Project not found"
        description="This case study isn’t in the current archive."
      />
      <div className="wrap back-row">
        <Link className="text-link" to="/projects">
          <span>Browse all projects</span>
          <Arrow />
        </Link>
      </div>
    </>
  );
}
