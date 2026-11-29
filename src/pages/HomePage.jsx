import { Link } from "../router/Router.jsx";
import HomeProfile from "../components/HomeProfile.jsx";
import HomeServices from "../components/HomeServices.jsx";
import ContactSection from "../components/ContactSection.jsx";
import ProjectCapture from "../components/ProjectCapture.jsx";
import PatientServiceFlow from "../components/PatientServiceFlow.jsx";
import { POSITIONING, projectPath } from "../router/routes.js";
import {
  additionalClassicProjects,
  featuredProjects,
} from "../data/portfolioData.js";
import "../styles/home.css";

const [elan, patient, groundwork] = featuredProjects;
const asset = (name) => `/projects/${name}.webp`;

const indexCovers = {
  "vaultbank": "vaultbank/thumbnail",
  "fraud-ring-detection": "fraud/flagged-rings",
  "video-streaming": "video-streaming/home",
  "sitecare": "sitecare/landing",
  "saffron-and-sage": "saffron-and-sage/hero",
};

function ProjectIntro({ project, number, type }) {
  const linkLabel = project.caseStudy ? "Read case study" : "Project details";
  return (
    <header className="project-intro">
      <p className="home-label"><span>{number}</span>{project.category}</p>
      <h3>{project.title}</h3>
      <p className="project-type">{type}</p>
      <p className="project-description">{project.description}</p>
      <p className="project-stack">{project.stack.slice(0, 4).join(" / ")}</p>
      <div className="project-links">
        <Link to={projectPath(project)} aria-label={`${linkLabel} for ${project.title}`}>{linkLabel}</Link>
        {project.live && <a href={project.live}>Open {project.title}</a>}
      </div>
    </header>
  );
}

function HomeHero() {
  return (
    <section className="home-hero home-wrap" aria-labelledby="home-name">
      <div className="home-hero__copy">
        <p className="home-label home-role">{POSITIONING}</p>
        <h1 id="home-name">Syed<br />Saifuddin<span>.</span></h1>
        <p className="home-hero__summary">
          I build Java services and AI products, from the systems behind them to the interfaces people use.
        </p>
        <div className="home-actions">
          <Link className="home-button" to="/#work">View selected work</Link>
          <Link className="home-text-link" to="/#contact">Get in touch</Link>
        </div>
      </div>
      <Link to="/explore" className="room-preview" aria-label="Enter the interactive 3D workspace">
        <img src={asset("workspace/room")} width="960" height="717"
          fetchPriority="high" alt="" />
        <span className="room-preview__label">
          <span><small>Interactive portfolio</small> The 3D workspace</span>
          <span className="room-preview__mark" aria-hidden="true">↗</span>
        </span>
      </Link>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="work" className="home-work home-wrap" aria-labelledby="work-title" tabIndex={-1}>
      <header className="home-section-head">
        <h2 id="work-title">Selected work</h2>
        <p>Three projects across voice AI, Java microservices, and document retrieval.</p>
      </header>

      <article className="showcase showcase--elan">
        <ProjectIntro project={elan} number="01" type="AI interview coach" />
        <figure className="elan-figure">
          <div className="elan-figure__stage">
            <div className="elan-figure__main">
              <ProjectCapture {...elan.caseStudy.heroCapture} />
            </div>
            <div className="elan-figure__inset">
              <ProjectCapture {...elan.caseStudy.progress} />
            </div>
          </div>
          <figcaption>Verbal interview and progress analytics</figcaption>
        </figure>
      </article>

      <article className="showcase showcase--patient">
        <ProjectIntro project={patient} number="02" type="Java microservices" />
        <div className="patient-figure"><PatientServiceFlow /></div>
      </article>

      <article className="showcase showcase--groundwork">
        <ProjectIntro project={groundwork} number="03" type="Document Q&A with citations" />
        <figure className="groundwork-figure">
          <div className="groundwork-figure__main">
            <ProjectCapture {...groundwork.caseStudy.heroCapture} />
          </div>
          <ol className="retrieval-flow" aria-label="Groundwork retrieval pipeline">
            <li>Ingest</li><li>Retrieve</li><li>Rerank</li><li>Gate and answer</li>
          </ol>
          <figcaption>Product demo and retrieval pipeline</figcaption>
        </figure>
      </article>
    </section>
  );
}

function MoreWork() {
  return (
    <section className="home-index home-wrap" aria-labelledby="index-title">
      <header className="home-section-head">
        <h2 id="index-title">More projects</h2>
        <Link className="home-text-link" to="/work">Full work index</Link>
      </header>
      <ul className="home-index__list">
        {additionalClassicProjects.map((project) => (
          <li key={project.id}>
            <Link to={projectPath(project)}>
              <span className="home-index__name">{project.title}</span>
              <span className="home-label">{project.category}</span>
              {indexCovers[project.id] && <img src={asset(indexCovers[project.id])}
                alt="" width="160" height="90" loading="lazy" decoding="async" />}
              <span aria-hidden="true" className="home-index__mark">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function WorkspaceChapter() {
  return (
    <section id="workspace" className="home-workspace" aria-labelledby="workspace-title" tabIndex={-1}>
      <div className="home-wrap">
        <header className="home-workspace__head">
          <h2 id="workspace-title">The portfolio is also a room.</h2>
          <div className="home-workspace__intro">
            <p>Open the monitor to browse projects, or pull out a desk drawer to explore the files. You can select objects in the room or use its on-screen controls.</p>
            <div className="home-actions">
              <Link className="home-button" to="/explore">Enter the room</Link>
              <span className="home-label">WebGL required</span>
            </div>
          </div>
        </header>
        <picture className="home-workspace__view">
          <source media="(max-width: 600px)" srcSet={asset("workspace/chapter-mobile")}
            width="480" height="680" />
          <img src={asset("workspace/chapter")} width="1440" height="900"
            alt="The 3D workspace at night, with a glowing monitor, desk lamp, and labeled project drawers."
            loading="lazy" decoding="async" />
        </picture>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="home">
      <HomeHero />
      <FeaturedWork />
      <MoreWork />
      <HomeProfile />
      <HomeServices />
      <WorkspaceChapter />
      <ContactSection />
    </div>
  );
}
