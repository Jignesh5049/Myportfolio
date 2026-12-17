import { useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, ProjectTile } from "../components/Editorial.jsx";
import { getProjectBySlug, PROJECT_IMAGES } from "../data/projects.js";
import Contact from "./Contact.jsx";
import portrait from "../assets/me.jpg";

const stations = [
  { slug: "biznest-business-enablement-platform", name: "BizNest", note: "Business operations", frame: "desktop", screen: 1 },
  { slug: "biznest-mobile-business-app", name: "BizNest Mobile", note: "Mobile workspace", frame: "mobile", screen: 1 },
  { slug: "vintage-rides-hub", name: "Vintage Rides Hub", note: "Automotive marketplace", frame: "desktop", screen: 1 },
];

function Workbench() {
  const [active, setActive] = useState(0);
  const station = stations[active];
  const project = getProjectBySlug(station.slug);
  const screens = PROJECT_IMAGES[project.imagesKey];
  const serial = String(active + 1).padStart(2, "0");
  return (
    <section className="workbench" aria-label="Interactive featured project viewer">
      <div className="bench-bar">
        <span><i aria-hidden="true" /> Project viewer</span>
        <span>FILE {serial} / 0{stations.length}</span>
      </div>
      <div className={`bench-display bench-${station.frame}`} id="bench-display">
        <svg className="bench-drawing" viewBox="0 0 600 430" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
          <circle cx="300" cy="217" r="181" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
          <circle cx="300" cy="217" r="158" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="217" r="113" stroke="currentColor" strokeWidth="1" />
          <path d="M0 217h600M300 0v430M57 55h36m-18-18v36M507 373h36m-18-18v36M57 373h36m-18-18v36M507 55h36m-18-18v36" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="bench-coordinate" aria-hidden="true">FIG.{serial}</span>
        <span className="bench-tag" aria-hidden="true">{station.frame === "mobile" ? "MOBILE / UI" : "WEB / UI"}</span>
        <div className="bench-device" key={station.slug}>
          <img src={screens[station.screen]} alt={`${station.name} interface preview`} fetchPriority={active === 0 ? "high" : "auto"} />
        </div>
      </div>
      <div className="bench-caption">
        <div aria-live="polite" aria-atomic="true"><span>{station.note}</span><strong>{station.name}</strong></div>
        <Link to={`/projects/${station.slug}`} className="bench-open" aria-label={`Read the ${station.name} case study`}><span>Case study</span> <Arrow /></Link>
      </div>
      <div className="bench-switches" role="group" aria-label="Choose a featured project">
        {stations.map((item, index) => <button type="button" key={item.slug} aria-label={`Show ${item.name}`} aria-controls="bench-display" aria-pressed={index === active} onClick={() => setActive(index)}><span aria-hidden="true">0{index + 1}</span>{item.name}</button>)}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="wrap cover" aria-labelledby="cover-title">
        <div className="cover-copy">
          <div className="cover-top"><span>Independent portfolio</span><span>Anand, IN</span></div>
          <div className="cover-body">
            <p className="cover-role">Jignesh Prajapati <span aria-hidden="true">/</span> Developer + Designer</p>
            <h1 id="cover-title">Built to<br/>be used<span>.</span></h1>
            <p>I build mobile apps and dashboards that take the friction out of everyday work.</p>
            <a className="cover-cta" href="#work">Explore my work <Arrow direction="down" /></a>
          </div>
          <div className="cover-bottom"><span>Flutter · Web · UI/UX</span><span>01—03</span></div>
        </div>
        <Workbench />
      </section>
      <div className="wrap identity-strip">
        <div><img src={portrait} alt="" width="832" height="1248" /><span><strong>Jignesh Prajapati</strong><small>Developer and designer · Gujarat, India</small></span></div>
        <Link className="text-link" to="/about">About me <Arrow /></Link>
      </div>
      <section className="wrap section-block work-index" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">01 / Project index</p><h2>Selected work<span>.</span></h2></div>
          <Link className="text-link" to="/projects">All projects <Arrow /></Link>
        </div>
        <div className="featured-grid">
          {stations.map(({ slug }, i) => <ProjectTile key={slug} project={getProjectBySlug(slug)} number={i + 1} featured />)}
        </div>
      </section>
      <section className="wrap section-block home-context">
        <div><p className="eyebrow">02 / Experience</p><h2>Design trained.<br/>Developer by trade<span>.</span></h2></div>
        <div><p>I started with UI/UX design at Venom Technology, then built Flutter features at TenUp. I also founded The Velnix, where we built BookMyZone to help venue staff manage bookings and floor operations.</p><Link className="text-link" to="/experience">See my experience <Arrow /></Link></div>
      </section>
      <Contact />
    </>
  );
}
