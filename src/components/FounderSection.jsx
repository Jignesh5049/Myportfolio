import { Link } from "react-router-dom";
import { AnimatedText, RevealSection } from "./Editorial.jsx";
import { Arrow, ExternalLink, Globe } from "./Icons.jsx";
import { FOUNDER } from "../data/profile.js";

export default function FounderSection() {
  return (
    <section className="wrap founder-section" id="founder" aria-labelledby="founder-title">
      <RevealSection as="div" className="founder-grid">
        <div>
          <span className="section-icon-label">
            <Globe size={15} />
            <span className="eyebrow">Founder / Current role</span>
          </span>
          <AnimatedText as="h2" id="founder-title" text="Building The Velnix" />
          <p className="lead">{FOUNDER.summary}</p>
          <p className="stack-line">{FOUNDER.founded} · {FOUNDER.location}</p>
          <div className="inline-links">
            <a className="button primary" href={FOUNDER.companyUrl}>Visit The Velnix <ExternalLink size={15} /></a>
            <Link className="text-link" to="/experience">Career timeline <Arrow /></Link>
          </div>
        </div>
        <div className="founder-notes">
          <div><p className="eyebrow">What we do</p><p>{FOUNDER.services}</p></div>
          <div><p className="eyebrow">Founding team</p><p>Jignesh Prajapati, Founder. {FOUNDER.cofounders.join(", ")} are co-founders.</p></div>
          <div><p className="eyebrow">In-house product</p><h3>BookMyZone</h3><p>{FOUNDER.product}</p><Link className="text-link" to="/projects/bookmyzone">Read the product case study <Arrow /></Link></div>
        </div>
      </RevealSection>
    </section>
  );
}
