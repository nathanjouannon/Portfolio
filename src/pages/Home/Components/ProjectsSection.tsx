import { Link } from 'react-router-dom'
import { projects } from '../../projects/projectData'
import '../style/projectsSection.css'

export default function ProjectsSection() {
  return (
    <section className="home-section-projects" aria-labelledby="home-projects">
      <h1 id="home-projects">Projets</h1>

      <ul className="home-projects-list">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Link className="home-projects-row" to={`/projet/${project.slug}`}>
              <span className="home-projects-num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="home-projects-text">
                <span className="home-projects-name">{project.name}</span>
                <span className="home-projects-desc">{project.description}</span>
              </span>
              <span className="home-projects-icon" aria-hidden="true">
                {project.icon}
              </span>
              <span className="home-projects-more">
                Plus de détail
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14 M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/projets" className="home-projects-cta">
        Voir la page des projets
      </Link>
    </section>
  )
}
