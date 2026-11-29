import { Link } from "../router/Router.jsx";
import { findProject } from "../data/portfolioData.js";
import ProjectCaseStudy from "../components/ProjectCaseStudy.jsx";
import PatientServiceFlow from "../components/PatientServiceFlow.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

export default function ProjectPage({ slug }) {
  const project = findProject(slug);
  if (!project) return <NotFoundPage />;
  if (project.caseStudy) {
    return (
      <ProjectCaseStudy project={project}
        hero={project.id === "patient-mgmt" ? <PatientServiceFlow /> : undefined} />
    );
  }

  return (
    <article className="page case">
      <header className="page__head">
        <p className="mono">
          {project.category} · {project.id}
        </p>
        <h1 className="case__title">{project.title}</h1>
        <p className="page__lede">{project.description}</p>
      </header>

      <dl className="spec">
        <div>
          <dt className="mono">Stack</dt>
          <dd>{project.stack.join(", ")}</dd>
        </div>
        {(project.live || project.github) && (
          <div>
            <dt className="mono">Links</dt>
            <dd className="spec__links">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer noopener">
                  Live
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer noopener">
                  Repository
                </a>
              )}
            </dd>
          </div>
        )}
      </dl>

      {Array.isArray(project.highlights) && project.highlights.length > 0 ? (
        <section className="case__notes" aria-labelledby="notes">
          <h2 id="notes">Notes</h2>
          <ul>
            {project.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="case__back">
        <Link to="/work" className="link-rule">
          ← All work
        </Link>
      </p>
    </article>
  );
}
