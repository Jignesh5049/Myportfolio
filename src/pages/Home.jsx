import { Link } from "react-router-dom";
import { Arrow, Portrait, ProjectTile } from "../components/Editorial.jsx";
import { getProjectBySlug } from "../data/projects.js";
import Contact from "./Contact.jsx";

const featured = [
  "biznest-business-enablement-platform",
  "biznest-mobile-business-app",
  "vintage-rides-hub",
];

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span aria-hidden="true"></span> Mobile developer &amp; interface designer</p>
          <h1>Jignesh<br/><em>Prajapati.</em></h1>
          <p className="lead">I build mobile apps and web tools that make everyday work easier. My work spans Flutter development, full-stack web apps and interface design.</p>
          <div className="hero-actions">
            <a className="button primary" href="#work">See selected work <Arrow direction="down" /></a>
            <Link className="text-link" to="/about">More about me <Arrow /></Link>
          </div>
        </div>
        <Portrait priority />
      </section>
      <section className="wrap section-block" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">01 / Portfolio</p><h2>Selected work</h2></div>
          <Link className="text-link" to="/projects">All projects <Arrow /></Link>
        </div>
        <div className="featured-grid">
          {featured.map((slug, i) => <ProjectTile key={slug} project={getProjectBySlug(slug)} number={i + 1} featured />)}
        </div>
      </section>
      <section className="wrap section-block home-context">
        <div><p className="eyebrow">02 / In practice</p><h2>From interface<br/>to implementation.</h2></div>
        <div><p>I started with UI/UX design at Venom Technology and moved into mobile engineering at TenUp. Today I use both sides of that experience to build software people can pick up and use.</p><Link className="text-link" to="/experience">See my experience <Arrow /></Link></div>
      </section>
      <Contact />
    </>
  );
}
