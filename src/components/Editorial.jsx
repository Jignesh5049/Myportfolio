import { Link } from "react-router-dom";
import { PROJECT_IMAGES } from "../data/projects.js";
import portrait from "../assets/me.jpg";

export function Arrow({ direction = "diagonal" }) {
  const path = {
    diagonal: "M3.5 12.5l9-9m-7 0h7v7",
    down: "M8 2.5v11m-4.5-4.5L8 13.5 12.5 9",
    left: "M13.5 8h-11m4.5-4.5L2.5 8 7 12.5",
  }[direction];
  return <svg className="arrow-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" focusable="false"><path d={path} /></svg>;
}

export function Portrait({ priority = false }) {
  return (
    <figure className="portrait">
      <div className="portrait-mat">
        <img src={portrait} alt="Portrait of Jignesh Prajapati" width="832" height="1248" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}/>
      </div>
      <figcaption><span>Jignesh Prajapati</span><span>Anand, IN</span></figcaption>
    </figure>
  );
}

export function PageIntro({ label, title, description }) {
  return <section className="page-intro wrap">
    <p className="eyebrow">{label}</p>
    <h1>{title}</h1>
    {description && <p className="lead">{description}</p>}
  </section>;
}

export function ProjectTile({ project, number, featured = false }) {
  const images = PROJECT_IMAGES[project.imagesKey] ?? [];
  const mobile = project.hasMobileScreenshots;
  return (
    <article className="project-tile">
      <Link to={`/projects/${project.slug}`} className="tile-link">
        <div className={`project-art ${mobile ? "art-mobile" : "art-desktop"} ${!images.length ? "art-type" : ""}`}>
          {images.length ? <>
            <img src={mobile && featured && images.length > 1 ? images[1] : images[0]} alt="" loading="lazy" decoding="async" />
            {mobile && featured && images.length > 2 && <img className="art-secondary" src={images[2]} alt="" loading="lazy" decoding="async" />}
          </> : <span aria-hidden="true">{project.category === "Data & Analytics" ? "Data / Analysis" : project.category}</span>}
        </div>
        <div className="project-caption">
          <p className="eyebrow">{String(number).padStart(2, "0")} / {project.category} <span className="caption-year">{project.timeline}</span></p>
          <h3>{project.cardTitle ?? project.title}</h3>
          <p>{project.shortDesc}</p>
          <span className="tile-arrow"><Arrow /></span>
        </div>
      </Link>
    </article>
  );
}
