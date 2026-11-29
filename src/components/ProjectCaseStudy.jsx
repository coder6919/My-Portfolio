import ProjectCapture from "./ProjectCapture.jsx";
import { Link } from "../router/Router.jsx";
import { projectPath } from "../router/routes.js";
import "../styles/case-study.css";

function StudySection({ entry, children }) {
  return (
    <section id={entry.id} className="study-section"
      aria-labelledby={`${entry.id}-title`} tabIndex={-1}>
      <h2 id={`${entry.id}-title`}>{entry.title}</h2>
      {children}
    </section>
  );
}

export default function ProjectCaseStudy({ project, hero }) {
  const study = project.caseStudy;
  const contents = [
    { id: "workflow", title: study.workflowTitle ?? "Practice workflow" },
    { id: "architecture", title: study.architecture.title },
    { id: "decisions", title: "Engineering decisions" },
    { id: "outcome", title: study.outcomeTitle ?? "What shipped" },
  ];
  const projectUrl = project.live ?? project.github;
  const projectLink = project.live ? `Open ${project.title}` : "View repository";
  const frameClass = [
    "study-hero__frame",
    study.heroTone && `study-hero__frame--${study.heroTone}`,
    study.heroDetails && "study-hero__frame--split",
  ].filter(Boolean).join(" ");

  return (
    <article className={hero || study.compactTitle ? "study study--compact-title" : "study"}
      aria-labelledby="study-name">
      <Link className="study-back" to="/work">All work</Link>
      <header className="study-header">
        <div>
          <p className="study-label">{project.category}</p>
          <h1 id="study-name">{project.title}</h1>
          {study.headline && <p className="study-headline">{study.headline}</p>}
        </div>
        <div className="study-summary">
          <p>{project.description}</p>
          <dl>
            <div><dt className="study-label">Role</dt><dd>{study.role}</dd></div>
          </dl>
          <div className="study-actions">
            {projectUrl && <a className="study-live" href={projectUrl}>{projectLink}</a>}
            {project.live && project.github && <a className="study-back" href={project.github}>View repository</a>}
          </div>
        </div>
      </header>

      {hero ?? <figure className="study-hero">
        <div className={frameClass}>
          <ProjectCapture {...study.heroCapture} priority />
          {study.heroDetails && (
            <dl className="study-hero__details">
              {study.heroDetails.map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          )}
        </div>
        <figcaption>{study.heroCapture.caption}</figcaption>
      </figure>}

      <div className="study-columns">
        <nav className="study-index" aria-label="Case-study sections">
          <p className="study-label">On this page</p>
          <ul>
            {contents.map(({ id, title }) => (
              <li key={id}><Link to={`${projectPath(project)}#${id}`}>{title}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="study-body">
          <StudySection entry={contents[0]}>
            <p>{study.problem}</p>
            <ol className="study-workflow">
              {study.workflow.map(({ title, detail }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </StudySection>

          <StudySection entry={contents[1]}>
            <p>{study.architecture.intro}</p>
            <figure className="study-pipeline">
              <figcaption>{study.architecture.label}</figcaption>
              <ol>
                {study.pipeline.map(({ title, detail }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </li>
                ))}
              </ol>
            </figure>
            <p>{study.architecture.detail}</p>
          </StudySection>

          <StudySection entry={contents[2]}>
            <dl className="study-decisions">
              {study.decisions.map(({ title, detail }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </StudySection>

          <StudySection entry={contents[3]}>
            <p>{study.result}</p>
            {study.evaluation && (
              <>
                <dl className="study-scores">
                  {study.evaluation.scores.map(({ label, value }) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                <p>{study.evaluation.note}</p>
              </>
            )}
            {study.progress && (
              <figure className="study-progress" style={{ maxWidth: study.progress.width }}>
                <ProjectCapture {...study.progress} />
                <figcaption>{study.progress.caption}</figcaption>
              </figure>
            )}
          </StudySection>
        </div>
      </div>

      <footer className="study-footer">
        <Link className="study-back" to="/work">All work</Link>
        {projectUrl && <a className="study-live" href={projectUrl}>{projectLink}</a>}
      </footer>
    </article>
  );
}
