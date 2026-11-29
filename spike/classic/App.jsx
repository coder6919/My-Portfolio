/**
 * Spike classic shell.
 *
 * Deliberately small: this proves routing, prerendering, metadata, hydration
 * and bundle isolation. It is NOT the Phase 3 implementation of the site.
 */

import { useEffect, useState } from "react";
import { profileData, projectsData } from "../../src/data/portfolioData.js";
import { matchRoute, NAME, POSITIONING, SITE } from "../routes.mjs";

const NAV = [
  ["Work", "/work"],
  ["Contact", "/contact"],
  ["The room", "/explore"],
];

function usePath(initialPath) {
  const [path, setPath] = useState(initialPath);

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    window.addEventListener("spike:navigate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("spike:navigate", sync);
    };
  }, []);

  return path;
}

export function Link({ to, children, ...rest }) {
  return (
    <a
      href={to}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        window.history.pushState({}, "", to);
        window.dispatchEvent(new Event("spike:navigate"));
        window.scrollTo(0, 0);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

function Masthead() {
  return (
    <header className="masthead">
      <Link to="/" className="brand">
        <span className="brand-name">{NAME}</span>
        <span className="brand-role">{POSITIONING}</span>
      </Link>
      <nav aria-label="Primary">
        <ul className="nav">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <Link to={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Page({ children }) {
  return (
    <div className="shell">
      <p className="spike-note">
        Phase 2 spike · prerendered HTML · not the final design
      </p>
      <Masthead />
      <main id="main">{children}</main>
      <footer className="foot">
        <span>
          {NAME} — {POSITIONING}
        </span>
        <span className="mono">
          <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
        </span>
      </footer>
    </div>
  );
}

function Home() {
  const featured = projectsData.slice(0, 3);
  return (
    <Page>
      <section className="hero">
        <p className="eyebrow">01 — Index</p>
        <h1>
          {NAME}
          <br />
          <span className="hero-sub">Java services, backend systems, applied AI.</span>
        </h1>
        <p className="lede">
          I build systems that have to hold up outside a notebook: services with
          clear boundaries, retrieval pipelines that cite their sources, and
          evaluations that say what the system actually does.
        </p>
        <div className="cta-row">
          <Link to="/work" className="cta">
            Selected work <span aria-hidden="true">→</span>
          </Link>
          <Link to="/contact" className="cta cta--quiet">
            Contact
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="featured">
        <div className="section-head">
          <h2 id="featured">Selected work</h2>
          <span className="mono">03 of {projectsData.length}</span>
        </div>
        <ul className="project-list">
          {featured.map((project, i) => (
            <li key={project.id} className="project-row">
              <Link to={`/projects/${project.id}`} className="project-link">
                <span className="mono project-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="project-main">
                  <span className="project-title">{project.title}</span>
                  <span className="project-cat">{project.category}</span>
                </span>
                <span className="project-stack mono">
                  {project.stack.slice(0, 3).join(" · ")}
                </span>
                <span className="project-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}

function Work() {
  return (
    <Page>
      <section className="hero hero--short">
        <p className="eyebrow">02 — Work</p>
        <h1>Complete index</h1>
        <p className="lede">
          Everything I can show publicly. Each entry links to a page with the
          problem, the decisions, and what I would do differently.
        </p>
      </section>

      <section className="section">
        <ul className="project-list">
          {projectsData.map((project, i) => (
            <li key={project.id} className="project-row">
              <Link to={`/projects/${project.id}`} className="project-link">
                <span className="mono project-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="project-main">
                  <span className="project-title">{project.title}</span>
                  <span className="project-cat">{project.category}</span>
                </span>
                <span className="project-stack mono">
                  {project.stack.slice(0, 3).join(" · ")}
                </span>
                <span className="project-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}

function ProjectPage({ slug }) {
  const project = projectsData.find((p) => p.id === slug);
  if (!project) return <NotFound />;

  return (
    <Page>
      <article className="case">
        <p className="eyebrow">
          {project.category} · {project.id}
        </p>
        <h1 className="case-title">{project.title}</h1>
        <p className="lede">{project.description}</p>

        <dl className="spec">
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          <div>
            <dt>Links</dt>
            <dd>
              {project.live ? (
                <a href={project.live} rel="noreferrer noopener" target="_blank">
                  Live
                </a>
              ) : null}
              {project.live && project.github ? " · " : null}
              {project.github ? (
                <a href={project.github} rel="noreferrer noopener" target="_blank">
                  Repository
                </a>
              ) : null}
            </dd>
          </div>
        </dl>

        {Array.isArray(project.highlights) && project.highlights.length ? (
          <section className="section" aria-labelledby="notes">
            <h2 id="notes">Notes</h2>
            <ul className="notes">
              {project.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="back">
          <Link to="/work">← All work</Link>
        </p>
      </article>
    </Page>
  );
}

function Contact() {
  return (
    <Page>
      <section className="hero hero--short">
        <p className="eyebrow">03 — Contact</p>
        <h1>Have a system to build?</h1>
        <p className="lede">
          Email is the reliable channel. I read everything and reply to work that
          is a fit.
        </p>
        <ul className="contact-list">
          <li>
            <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
          </li>
          <li>
            <a href={profileData.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profileData.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
        </ul>
      </section>
    </Page>
  );
}

function NotFound() {
  return (
    <Page>
      <section className="hero hero--short">
        <p className="eyebrow">404</p>
        <h1>This page does not exist.</h1>
        <p className="lede">
          The link may be old, or the project may have moved.
        </p>
        <p className="back">
          <Link to="/">← Back to the index</Link>
        </p>
      </section>
    </Page>
  );
}

function ExploreShell() {
  return (
    <div className="explore-shell">
      <div className="explore-stage" id="workspace-root">
        <div className="explore-skeleton">
          <p className="eyebrow">06 — The workspace</p>
          <h1>The portfolio is also a room.</h1>
          <p className="lede" id="boot-status">
            Loading the 3D workspace. If WebGL is unavailable, the classic index
            has everything.
          </p>
        </div>
      </div>
      <Link to="/" className="explore-back">
        ← Index
      </Link>
    </div>
  );
}

export default function App({ initialPath }) {
  const path = usePath(initialPath);
  const { route, params } = matchRoute(path);

  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);

  // Client-side navigation must keep the document head in sync with the
  // prerendered head it replaced.
  useEffect(() => {
    document.title = route.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", route.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", route.title);

    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    if (ogDescription) {
      ogDescription.setAttribute("content", route.description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && route.path) {
      canonical.setAttribute("href", `${SITE}${route.path}`);
    }
  }, [route]);

  switch (route.kind) {
    case "home":
      return <Home />;
    case "work":
      return <Work />;
    case "project":
      return <ProjectPage slug={params.slug} />;
    case "contact":
      return <Contact />;
    case "explore":
      return <ExploreShell />;
    default:
      return <NotFound />;
  }
}
