import { Link } from "../router/Router.jsx";
import { projectPath } from "../router/routes.js";
import {
  certifications,
  educationData,
  expertiseGroups,
  findProject,
  professionalExperience,
} from "../data/portfolioData.js";
import "../styles/home-profile.css";

export default function HomeProfile() {
  return (
    <>
      <section id="about" className="home-about home-wrap" aria-labelledby="about-title" tabIndex={-1}>
        <header className="home-about__heading">
          <p className="home-label">About</p>
          <h2 id="about-title">From the API to the interface.</h2>
        </header>
        <img className="home-about__portrait" src="/profile/portrait.webp" width="880" height="1100"
          alt="Black-and-white studio portrait of Syed Saifuddin" loading="lazy" decoding="async" />
        <div className="home-about__bio">
          <p>I’m a software engineer based in Nagpur, India. I build Java services and applied AI products, and I work on the interfaces people use to interact with them.</p>
          <p>Recent projects include a voice interview coach, a document Q&amp;A system with citations, and a patient management backend built with Spring Boot.</p>
        </div>
        <div className="home-about__education">
          <h3 className="home-label">Education</h3>
          <p className="home-about__degree">{educationData.degree}, {educationData.major}</p>
          <p>{educationData.institution}, Nagpur</p>
          <p className="home-label">{educationData.period}</p>
        </div>
      </section>

      <section id="experience" className="home-experience home-wrap"
        aria-labelledby="experience-title" tabIndex={-1}>
        <h2 id="experience-title">Experience</h2>
        <ol className="home-experience__timeline">
          {professionalExperience.map(({ company, role, date, location, points, projectId }) => {
            const project = projectId ? findProject(projectId) : null;
            return (
              <li key={company} className="home-experience__entry">
                <div className="home-experience__period">
                  <p className="home-label">{date}</p>
                  {location && <p>{location}</p>}
                </div>
                <div className="home-experience__details">
                  <h3>{company}</h3>
                  <p className="home-experience__role">{role}</p>
                  <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
                  {project && (
                    <Link className="home-text-link" to={projectPath(project)}>Read the {project.title} case study</Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="home-knowledge home-wrap">
        <section id="expertise" aria-labelledby="expertise-title" tabIndex={-1}>
          <h2 id="expertise-title">Technical expertise</h2>
          <dl className="home-knowledge__skills">
            {expertiseGroups.map(({ title, skills }) => (
              <div key={title}><dt>{title}</dt><dd>{skills.join(" · ")}</dd></div>
            ))}
          </dl>
        </section>
        <section id="certifications" aria-labelledby="certifications-title" tabIndex={-1}>
          <h2 id="certifications-title">Certifications</h2>
          <ul className="home-knowledge__credentials">
            {certifications.map((title) => <li key={title}>{title}</li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
