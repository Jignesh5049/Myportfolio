import { Link } from "react-router-dom";
import {
  AnimatedText,
  HeroStage,
  ProjectSpotlight,
  RevealSection,
} from "../components/Editorial.jsx";
import {
  Arrow,
  Code,
  Globe,
  Mail,
  MapPin,
  PenTool,
  Smartphone,
} from "../components/Icons.jsx";
import { getProjectBySlug, PROJECTS } from "../data/projects.js";
import { smoothScrollTo } from "../utils/scroll.js";
import Contact from "./Contact.jsx";
import FounderSection from "../components/FounderSection.jsx";

const featuredSlugs = [
  "biznest-business-enablement-platform",
  "bookmyzone",
  "supporters-marketplace",
  "restaurant-voice-ordering",
];

const journeySteps = [
  {
    step: "01 · UI/UX Design",
    role: "UI/UX Design Intern",
    place: "Venom Technology · Anand · 2025",
    summary:
      "Created wireframes, component grids, and interactive Figma prototypes for web and mobile products.",
    Icon: PenTool,
  },
  {
    step: "02 · Mobile Engineering",
    role: "Flutter Developer Intern",
    place: "TenUp Software Service · Vadodara · 2026",
    summary:
      "Built cross-platform Flutter screens, state management flows, and responsive UI components in Dart.",
    Icon: Smartphone,
  },
  {
    step: "03 · Product Founder",
    role: "Founder",
    place: "The Velnix & BookMyZone · Anand",
    summary: (
      <>
        Founded <a href="https://www.thevelnix.com/">The Velnix</a> and built{" "}
        <a href="https://www.bookmyzone.in/">BookMyZone</a>, a reservation and
        floor-operations dashboard for venue teams.
      </>
    ),
    Icon: Globe,
  },
];

export default function Home() {
  const featuredProjects = featuredSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter(Boolean);

  return (
    <>
      <section className="wrap home-hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <div className="hero-dateline">
            <Link className="inline-meta founder-jump" to="/#founder">
              <Code size={14} />
              <span>Founder, The Velnix · Developer</span>
            </Link>
            <span aria-hidden="true">—</span>
            <span className="inline-meta">
              <MapPin size={14} />
              <span>Anand, Gujarat</span>
            </span>
          </div>
          <AnimatedText
            as="h1"
            id="home-heading"
            text="Jignesh Prajapati"
            immediate
          />
          <p className="lead">
            I’m the founder of The Velnix. My team and I build web and mobile products for everyday operations, including BookMyZone for gaming and sports venues.
          </p>
          <div className="hero-actions">
            <a
              className="button primary"
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollTo("work");
              }}
            >
              <span>Explore work</span>
              <Arrow direction="down" />
            </a>
            <Link
              className="button secondary"
              to="/#contact"
              onClick={(event) => {
                event.preventDefault();
                smoothScrollTo("contact");
              }}
            >
              <Mail size={15} />
              <span>Get in touch</span>
            </Link>
          </div>
        </div>
        <HeroStage />
      </section>

      <hr className="section-rule" />

      <section id="work" aria-labelledby="work-heading">
        <div className="wrap chapter-head">
          <div>
            <p className="eyebrow">01 / Selected Work</p>
            <AnimatedText as="h2" id="work-heading" text="Flagship Projects" />
          </div>
          <Link className="text-link" to="/projects">
            <span>All {PROJECTS.length} projects</span>
            <Arrow />
          </Link>
        </div>

        <div className="wrap chapter-jumper-wrap">
          <nav className="chapter-jumper" aria-label="Jump to flagship project">
            {featuredProjects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                className="jumper-link"
                onClick={() => smoothScrollTo(`spotlight-${project.slug}`)}
              >
                <span className="jumper-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{project.cardTitle ?? project.title}</span>
                <Arrow direction="down" size={13} />
              </button>
            ))}
          </nav>
        </div>

        {featuredProjects.map((project, index) => (
          <div key={project.slug}>
            <hr className="section-rule" />
            <div className="wrap spotlight-band">
              <ProjectSpotlight
                project={project}
                index={index}
                total={featuredProjects.length}
              />
            </div>
          </div>
        ))}
      </section>

      <hr className="section-rule" />

      <FounderSection />

      <hr className="section-rule" />

      <section
        className="wrap journey-section"
        aria-labelledby="journey-heading"
      >
        <div className="journey-grid">
          <div className="journey-sticky">
            <p className="eyebrow">The Journey</p>
            <AnimatedText
              as="h2"
              id="journey-heading"
              text="From Figma to Flutter"
            />
            <p className="lead">
              How visual design, mobile engineering, and product ownership grew
              across recent roles.
            </p>
            <Link className="text-link" to="/experience">
              <span>Full timeline</span>
              <Arrow />
            </Link>
          </div>

          <div className="journey-cards">
            {journeySteps.map((item) => {
              const Icon = item.Icon;
              return (
                <RevealSection
                  as="article"
                  className="journey-card"
                  key={item.step}
                >
                  <div className="journey-card-head">
                    <span className="inline-meta">
                      <Icon size={15} />
                      <span className="eyebrow">{item.step}</span>
                    </span>
                  </div>
                  <h3>{item.role}</h3>
                  <p className="journey-place">{item.place}</p>
                  <p className="journey-summary">{item.summary}</p>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="section-rule" />

      <Contact />
    </>
  );
}
