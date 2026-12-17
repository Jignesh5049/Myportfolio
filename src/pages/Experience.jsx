import { Arrow, PageIntro } from "../components/Editorial.jsx";
import { EDUCATION, EXPERIENCE } from "../data/profile.js";

export default function Experience() {
  return <>
    <PageIntro label="Profile / Timeline" title="Experience." description="Work across mobile development and interface design, alongside a degree in Information Technology." />
    <div className="wrap experience-content">
      <section aria-labelledby="roles-title">
        <div className="section-heading"><div><p className="eyebrow">01 / Work</p><h2 id="roles-title">Roles</h2></div></div>
        <ol className="timeline">
          {EXPERIENCE.map((job) => <li key={job.id}>
            <div className="timeline-time"><span>{job.timeline}</span><span>{job.location}</span></div>
            <div><h3>{job.position}</h3><a className="text-link" href={job.companyUrl}>{job.company} <Arrow /></a>
              <ul className="editorial-list">{job.responsibilities.map((line) => <li key={line}>{line}</li>)}</ul>
            </div>
          </li>)}
        </ol>
      </section>
      <section className="section-block" aria-labelledby="education-title">
        <div className="section-heading"><div><p className="eyebrow">02 / Education</p><h2 id="education-title">Studies</h2></div></div>
        <ol className="timeline">{EDUCATION.map((school) => <li key={school.id}>
          <div className="timeline-time"><span>{school.timeline}</span></div>
          <div><h3>{school.degree}</h3><p>{school.institution}</p>{school.university && <p>{school.university}</p>}</div>
        </li>)}</ol>
      </section>
    </div>
  </>;
}
