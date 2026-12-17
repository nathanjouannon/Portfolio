import { Link } from 'react-router-dom'
import './style/projectLayout.css'

export default function ProjectLayout() {
  return (
    <section className="project-page" aria-labelledby="project-title">
      <div className="project-shell">
        <h1 id="project-title" className="project-title">
          Projets
        </h1>

        <div className="project-stage">
          <Link className="project-obj project-phone" to="/projet/application-hbond">
            <div className="project-screen">
              <span className="project-notch" aria-hidden="true" />
              <svg
                className="project-heart"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20l-7-7c-3-4 3-10 7-5 4-5 10 1 7 5z" />
              </svg>
              <h2 className="project-phone-title">Application hbond</h2>
              <p>
                Application mobile React Native (iOS et Android) de hbond, dédiée aux
                professionnels du sport.
              </p>
              <span className="project-home-bar" aria-hidden="true" />
            </div>
          </Link>

          <Link className="project-obj project-admin" to="/projet/admin-hbond">
            <div className="project-admin-bar" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="project-admin-body">
              <div className="project-admin-menu" aria-hidden="true">
                <span>Validation des comptes</span>
                <span>Remises</span>
                <span>Communication</span>
                <span>Stats</span>
              </div>
              <div className="project-admin-main">
                <h2>Admin hbond</h2>
                <p>
                  Application web d'administration pour les équipes internes de hbond : validation
                  des comptes, remises, communication, stats…
                </p>
              </div>
            </div>
          </Link>

          <div className="project-duo">
            <Link className="project-obj" to="/projet/mpmt">
              <svg
                className="project-figure"
                viewBox="0 0 340 128"
                role="img"
                aria-label="Graphe reliant front-end, back-end et CI/CD"
              >
                <path
                  d="M120 22H220L170 104Z"
                  fill="none"
                  stroke="var(--bleu-500)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <g fill="var(--bleu-50)" stroke="var(--bleu-900)" strokeWidth="4">
                  <circle cx="120" cy="22" r="13" />
                  <circle cx="220" cy="22" r="13" />
                  <circle cx="170" cy="104" r="13" />
                </g>
                <g
                  fontFamily="var(--font-body)"
                  fontSize="13"
                  fontWeight="600"
                  fill="var(--bleu-900)"
                >
                  <text x="98" y="27" textAnchor="end">
                    Front-end
                  </text>
                  <text x="242" y="27">
                    Back-end
                  </text>
                  <text x="192" y="109">
                    CI/CD
                  </text>
                </g>
              </svg>
              <h2 className="project-duo-title">MPMT</h2>
              <p>
                Plateforme de gestion de projet collaboratif pour les équipes de développement,
                conçue en full stack jusqu'à la CI/CD.
              </p>
            </Link>

            <Link className="project-obj" to="/projet/o-fit">
              <svg
                className="project-figure"
                viewBox="0 0 340 128"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 68H62l14-12 14 12h22l14-56 20 96 18-52 12 12h40q18-22 36 0h88"
                  fill="none"
                  stroke="var(--bleu-700)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="project-ofit-legend" aria-hidden="true">
                <span>Jeunes adultes</span>
                <span>Seniors</span>
              </div>
              <h2 className="project-duo-title">O'Fit</h2>
              <p>
                Pilotage de projet d'une application de santé connectée destinée à un public
                varié, des jeunes adultes aux seniors.
              </p>
            </Link>
          </div>

          <Link className="project-obj project-ticket" to="/projet/shopwise">
            <div className="project-paper">
              <h2>ShopWise</h2>
              <p className="project-center">
                Plateforme SaaS web et mobile pour les commerces de proximité : stocks, ventes,
                gestion des rendez-vous et recommandations.
              </p>
              <ul className="project-lines">
                <li>Stocks</li>
                <li>Ventes</li>
                <li>Rendez-vous</li>
                <li>Recommandations</li>
              </ul>
              <p className="project-center project-ticket-foot">Web et mobile</p>
              <div className="project-barcode" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
