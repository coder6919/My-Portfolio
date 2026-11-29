import { Link } from "../router/Router.jsx";
import { projectPath } from "../router/routes.js";
import { findProject, serviceOffers } from "../data/portfolioData.js";
import "../styles/services-contact.css";

export default function HomeServices() {
  return (
    <section id="services" className="home-services home-wrap" aria-labelledby="services-title" tabIndex={-1}>
      <header className="home-section-head">
        <h2 id="services-title">Services</h2>
        <p>Freelance development for new builds and existing applications.</p>
      </header>
      <ul className="home-services__offers">
        {serviceOffers.map(({ title, description, deliverables, projectId }) => {
          const project = findProject(projectId);
          return (
            <li className="home-services__offer" key={projectId}>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ul className="home-services__deliverables">
                {deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {project && (
                <Link className="home-text-link" to={projectPath(project)}>See {project.title}</Link>
              )}
            </li>
          );
        })}
      </ul>
      <Link className="home-text-link home-services__contact" to="/#contact">Discuss a project</Link>
    </section>
  );
}
