import { AnimatedText, PageIntro, RevealSection } from "../components/Editorial.jsx";
import {
  Award,
  Briefcase,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "../components/Icons.jsx";
import { EDUCATION, EXPERIENCE } from "../data/profile.js";

export default function Experience() {
  return (
    <>
      <PageIntro
        label="Profile / Timeline"
        title="Experience"
        description="Hands-on work across mobile development and interface design, alongside a degree in Information Technology."
      />

      <hr className="section-rule" />

      <section className="wrap split-section" aria-labelledby="roles-title">
        <div className="split-sticky">
          <span className="section-icon-label">
            <Briefcase size={15} />
            <span className="eyebrow">Work</span>
          </span>
          <AnimatedText as="h2" id="roles-title" text="Roles" />
        </div>

        <ol className="timeline-cards">
          {EXPERIENCE.map((job) => (
            <RevealSection as="li" key={job.id} className="timeline-card">
              <div className="timeline-meta">
                <span>
                  <Calendar size={14} />
                  <span>{job.timeline}</span>
                </span>
                <span>
                  <MapPin size={14} />
                  <span>{job.location}</span>
                </span>
              </div>
              <AnimatedText as="h3" text={job.position} />
              <a
                className="text-link company-link"
                href={job.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{job.company}</span>
                <ExternalLink size={14} />
              </a>
              <ul className="editorial-list">
                {job.responsibilities.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </RevealSection>
          ))}
        </ol>
      </section>

      <hr className="section-rule" />

      <section
        className="wrap split-section"
        aria-labelledby="education-title"
      >
        <div className="split-sticky">
          <span className="section-icon-label">
            <GraduationCap size={15} />
            <span className="eyebrow">Education</span>
          </span>
          <AnimatedText as="h2" id="education-title" text="Studies" />
        </div>

        <ol className="timeline-cards">
          {EDUCATION.map((school) => (
            <RevealSection as="li" key={school.id} className="timeline-card">
              <div className="timeline-meta">
                <span>
                  <Calendar size={14} />
                  <span>{school.timeline}</span>
                </span>
              </div>
              <AnimatedText as="h3" text={school.degree} />
              <p className="timeline-org">{school.institution}</p>
              {school.university && (
                <p className="timeline-org">{school.university}</p>
              )}
              {school.stats?.length > 0 && (
                <p className="timeline-stats">
                  <Award size={14} />
                  <span>{school.stats.join(" · ")}</span>
                </p>
              )}
            </RevealSection>
          ))}
        </ol>
      </section>
    </>
  );
}
