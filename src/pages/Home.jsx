import { Link } from "react-router-dom";
import { Arrow, ProjectTile } from "../components/Editorial.jsx";
import InventoryDemo from "../components/InventoryDemo.jsx";
import { getProjectBySlug } from "../data/projects.js";
import Contact from "./Contact.jsx";

const featured = [
  "biznest-business-enablement-platform",
  "biznest-mobile-business-app",
  "vintage-rides-hub",
];

export default function Home() {
  return <>
    <section className="wrap arcade-hero" aria-labelledby="arcade-heading">
      <div className="arcade-intro">
        <div className="arcade-byline"><span className="arcade-spark" aria-hidden="true">✳</span> Jignesh Prajapati <span className="arcade-slash">/</span> Gujarat, India</div>
        <h1 id="arcade-heading">Don’t just look.<br/><em>Try it.</em></h1>
        <p>I’m Jignesh. I build mobile apps and web tools for the people who use them every day. Here’s a small piece of one you can actually run.</p>
        <div className="arcade-actions">
          <Link className="button primary" to="/#demo">Play the demo <Arrow direction="down" /></Link>
          <a className="text-link" href="#work">See my work <Arrow /></a>
        </div>
      </div>
      <InventoryDemo />
    </section>
    <section className="wrap section-block arcade-work" id="work">
      <div className="section-heading">
        <div><p className="eyebrow">The portfolio</p><h2>What I’ve built.</h2></div>
        <Link className="text-link" to="/projects">All projects <Arrow /></Link>
      </div>
      <div className="featured-grid">
        {featured.map((slug, index) => <ProjectTile key={slug} project={getProjectBySlug(slug)} number={index + 1} featured />)}
      </div>
    </section>
    <section className="wrap section-block home-context">
      <div><p className="eyebrow">Behind the work</p><h2>From Figma to Flutter.</h2></div>
      <div><p>I started in UI/UX design at Venom Technology and worked on Flutter features at TenUp. I also founded The Velnix, where we built BookMyZone for gaming and sports venue staff.</p><Link className="text-link" to="/experience">See my experience <Arrow /></Link></div>
    </section>
    <Contact />
  </>;
}
