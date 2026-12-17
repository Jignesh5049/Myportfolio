import { useSearchParams } from "react-router-dom";
import { PageIntro, ProjectTile } from "../components/Editorial.jsx";
import { CategoryIcon } from "../components/Icons.jsx";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/projects.js";

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const filter = params.get("category");
  const current = PROJECT_CATEGORIES.includes(filter) ? filter : "All";
  const shown =
    current === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === current);

  const counts = Object.fromEntries(
    PROJECT_CATEGORIES.map((type) => [
      type,
      type === "All"
        ? PROJECTS.length
        : PROJECTS.filter((project) => project.category === type).length,
    ])
  );

  return (
    <>
      <PageIntro
        label="Portfolio / Archive"
        title="Work"
        description="Mobile apps, full-stack web platforms, UI/UX concepts, and data analysis projects."
      />

      <hr className="section-rule" />

      <section aria-label="Filter projects">
        <div className="wrap archive-bar">
          <div
            className="filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((type) => (
              <button
                type="button"
                key={type}
                aria-pressed={current === type}
                onClick={() =>
                  setParams(type === "All" ? {} : { category: type }, {
                    preventScrollReset: true,
                  })
                }
              >
                <CategoryIcon category={type} size={14} />
                <span>{type}</span>
                <span className="filter-count">{counts[type]}</span>
              </button>
            ))}
          </div>
          <p className="eyebrow archive-count" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>
        </div>
      </section>

      <hr className="section-rule" />

      <section className="wrap archive-section" aria-label="Portfolio projects">
        <div className="archive-grid">
          {shown.map((project) => (
            <ProjectTile key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
