import { Link } from "../router/Router.jsx";
import { classicProjects } from "../data/portfolioData.js";

export default function WorkPage() {
  return (
    <section className="page">
      <header className="page__head">
        <p className="mono">02 — Work</p>
        <h1>Complete index</h1>
        <p className="page__lede">
          Selected software projects across backend systems, applied AI, and
          frontend development.
        </p>
      </header>

      <ul className="work-list work-list--full">
        {classicProjects.map((project, index) => (
          <li key={project.id} className="work-row">
            <Link to={`/projects/${project.id}`} className="work-row__link">
              <span className="mono work-row__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="work-row__main">
                <span className="work-row__title">{project.title}</span>
                <span className="mono work-row__cat">{project.category}</span>
              </span>
              <span className="mono work-row__stack">
                {project.stack.slice(0, 3).join(" · ")}
              </span>
              <span className="work-row__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
