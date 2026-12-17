import { Link, useParams } from "react-router-dom";
import { Arrow, PageIntro } from "../components/Editorial.jsx";
import { getProjectBySlug, PROJECTS, PROJECT_IMAGES } from "../data/projects.js";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <NotFound />;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const images = PROJECT_IMAGES[project.imagesKey] ?? [];
  return <>
    <div className="wrap back-row"><Link className="text-link" to="/projects"><Arrow direction="left" /> All work</Link></div>
    <PageIntro label={`Case study / ${project.category}`} title={project.title} description={project.shortDesc} />
    <div className="wrap detail-body">
      <dl className="project-facts">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Year</dt><dd>{project.timeline}</dd></div>
        <div><dt>Tools</dt><dd>{project.tech.join(", ")}</dd></div>
      </dl>
      <div className="detail-summary">
        <h2>What went into it</h2>
        <div><ul className="editorial-list">{project.highlights.map((line) => <li key={line}>{line}</li>)}</ul>
          <div className="inline-links">
            {project.liveUrl && <a className="text-link" href={project.liveUrl}>Live project <Arrow /></a>}
            {project.githubUrl && !project.githubUrl.endsWith("/Jignesh5049") && <a className="text-link" href={project.githubUrl}>GitHub repository <Arrow /></a>}
          </div>
        </div>
      </div>
      {images.length > 0 && <section className="detail-gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title">Project screens</h2>
        <div className={project.hasMobileScreenshots ? "gallery-grid gallery-mobile" : "gallery-grid"}>
          {images.map((src, index) => <figure key={src}>
            <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.cardTitle ?? project.title} screenshot ${index + 1} in a new tab`}>
              <img src={src} loading="lazy" decoding="async" alt={`${project.cardTitle ?? project.title}, screenshot ${index + 1}`} />
            </a>
            <figcaption className="eyebrow">Screen {String(index + 1).padStart(2, "0")} <Arrow /></figcaption>
          </figure>)}
        </div>
      </section>}
      <Link className="next-project" to={`/projects/${next.slug}`}><span className="eyebrow">Next project</span><span>{next.cardTitle ?? next.title} <Arrow /></span></Link>
    </div>
  </>;
}

function NotFound() {
  return <><PageIntro label="Case study" title="Project not found." description="This case study isn’t in the current archive." /><div className="wrap back-row"><Link className="text-link" to="/projects">Browse all projects <Arrow /></Link></div></>;
}
