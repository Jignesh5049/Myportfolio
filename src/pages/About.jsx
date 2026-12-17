import { Link } from "react-router-dom";
import { Arrow, PageIntro, Portrait } from "../components/Editorial.jsx";
import { SKILL_GROUPS } from "../data/profile.js";

export default function About() {
  return <>
    <PageIntro label="Profile / Anand, Gujarat" title="About me." description="I’m Jignesh Prajapati, a developer with a background in design." />
    <section className="wrap about-grid" aria-label="Introduction">
      <Portrait />
      <div className="about-copy">
        <h2>I like building tools around how people actually work.</h2>
        <p>I got my start in Figma, working through layouts, components and the paths people take through an interface. At TenUp I brought that same attention to Flutter, building screens and working on cross-platform app features.</p>
        <p>I’m the founder of <a href="https://www.thevelnix.com/">The Velnix</a>. One product we’ve built is <a href="https://www.bookmyzone.in/">BookMyZone</a>, a dashboard for staff who manage reservations and floor operations at gaming and sports venues.</p>
        <Link className="text-link" to="/#contact">Get in touch <Arrow /></Link>
      </div>
    </section>
    <section className="wrap section-block">
      <div className="section-heading"><div><p className="eyebrow">Toolkit</p><h2>What I work with</h2></div></div>
      <dl className="skill-grid">{SKILL_GROUPS.map(({ title, items }) => <div key={title}><dt>{title}</dt><dd>{items.join(" · ")}</dd></div>)}</dl>
    </section>
  </>;
}
