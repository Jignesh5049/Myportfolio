import { useSearchParams } from "react-router-dom";
import { PageIntro, ProjectTile } from "../components/Editorial.jsx";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/projects.js";

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const filter = params.get("category");
  const current = PROJECT_CATEGORIES.includes(filter) ? filter : "All";
  const shown = current === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === current);
  return <>
    <PageIntro label="Portfolio / Project archive" title="Work." description="Mobile apps, web platforms, interface prototypes and data projects, with a closer look at the decisions behind each." />
    <section className="wrap archive" aria-label="Portfolio projects">
      <div className="filters" role="group" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((type) => <button type="button" key={type} aria-pressed={current === type} onClick={() => setParams(type === "All" ? {} : { category: type }, { preventScrollReset: true })}>{type}</button>)}
      </div>
      <p className="eyebrow archive-count" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      <div className="archive-grid">
        {shown.map((project) => <ProjectTile key={project.slug} project={project} number={PROJECTS.indexOf(project) + 1} />)}
      </div>
    </section>
  </>;
}
