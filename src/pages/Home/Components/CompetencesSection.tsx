import { Link } from 'react-router-dom'
import { competenceGroups } from '../../competences/competenceData'
import '../style/competencesSection.css'

export default function CompetencesSection() {
  return (
    <section className="home-section-competences" aria-labelledby="home-competences">
      <h1 id="home-competences">Compétences</h1>

      <div className="home-competences-groups">
        {[...competenceGroups]
          .sort(
            (a, b) => Number(b.id.startsWith('technical')) - Number(a.id.startsWith('technical')),
          )
          .map((group) => (
            <div
              key={group.id}
              className={
                group.id.startsWith('technical')
                  ? 'home-competences-card home-competences-card-dark'
                  : 'home-competences-card'
              }
            >
              <h2>{group.title}</h2>
              <ul>
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="home-competence-item-link">
                      <span className="home-competence-main">
                        <span className="home-competence-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none">
                            {item.icon}
                          </svg>
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span
                        className="home-competence-gauge"
                        role="img"
                        aria-label={`Niveau de maîtrise : ${item.note} sur 10`}
                      >
                        <span className="home-competence-gauge-value">{item.note}/10</span>
                        <span className="home-competence-gauge-track" aria-hidden="true">
                          {Array.from({ length: 10 }, (_, i) => (
                            <span
                              key={i}
                              className={
                                i < item.note
                                  ? 'home-competence-seg home-competence-seg-on'
                                  : 'home-competence-seg'
                              }
                            />
                          ))}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>

      <Link to="/competences" className="home-competences-cta">
        Voir la page des compétences
      </Link>
    </section>
  )
}
