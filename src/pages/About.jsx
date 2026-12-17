import { Link } from "react-router-dom";
import {
  AnimatedText,
  PageIntro,
  Portrait,
  RevealSection,
} from "../components/Editorial.jsx";
import {
  Code,
  Database,
  Mail,
  PenTool,
  Smartphone,
} from "../components/Icons.jsx";
import { SKILL_GROUPS } from "../data/profile.js";

const groupIcons = {
  Frontend: Code,
  Design: PenTool,
  "Mobile Development": Smartphone,
  "Data & Backend": Database,
};

export default function About() {
  return (
    <>
      <PageIntro
        label="Profile / Overview"
        title="About me"
        description="Developer and UI/UX designer building mobile apps, web dashboards, and design systems from Anand, Gujarat."
      />

      <hr className="section-rule" />

      <section className="wrap about-grid" aria-label="Introduction">
        <Portrait />
        <div className="about-copy">
          <AnimatedText
            as="h2"
            text="Bridging visual craft and engineering execution"
          />
          <p>
            I work across the full product loop — from mapping user flows and
            component systems in Figma to shipping responsive screens in
            Flutter, React Native, and React.
          </p>
          <p>
            Outside of internships at Venom Technology and TenUp Software
            Service, I lead product engineering at{" "}
            <a href="https://www.thevelnix.com/">The Velnix</a>, where we built{" "}
            <a href="https://www.bookmyzone.in/">BookMyZone</a> to simplify
            reservations and floor operations for venue staff.
          </p>
          <Link className="button primary" to="/#contact">
            <Mail size={15} />
            <span>Get in touch</span>
          </Link>
        </div>
      </section>

      <hr className="section-rule" />

      <section className="wrap split-section" aria-labelledby="toolkit-title">
        <div className="split-sticky">
          <p className="eyebrow">Toolkit</p>
          <AnimatedText as="h2" id="toolkit-title" text="What I work with" />
        </div>

        <div className="skill-cards">
          {SKILL_GROUPS.map(({ title, items }) => {
            const Icon = groupIcons[title] || Code;
            return (
              <RevealSection as="article" className="skill-card" key={title}>
                <div className="skill-card-head">
                  <Icon size={16} />
                  <h3>{title}</h3>
                </div>
                <p className="stack-line">{items.join(" · ")}</p>
              </RevealSection>
            );
          })}
        </div>
      </section>
    </>
  );
}
