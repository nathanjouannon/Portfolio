import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './style/competenceLayout.css'
import {
  AutonomieIllustration,
  CommunicationIllustration,
  ConceptionIllustration,
  FlexibiliteIllustration,
  IntegrationSteps,
  OrganisationIllustration,
  PilotageIllustration,
  RelationIllustration,
} from './commponents/CompetenceIllustrations'

type Skill = { to: string; label: string; note: number; illustration?: ReactNode }

const humanSkills: Skill[] = [
  { to: '/competences/organisation', label: 'Organisation', note: 9, illustration: <OrganisationIllustration /> },
  { to: '/competences/communication', label: 'Communication', note: 9, illustration: <CommunicationIllustration /> },
  { to: '/competences/autonomie', label: 'Autonomie', note: 10, illustration: <AutonomieIllustration /> },
  { to: '/competences/flexibilite', label: 'Flexibilité', note: 8, illustration: <FlexibiliteIllustration /> },
]

const mobileSkill: Skill = {
  to: '/competences/developpement-mobile-react-native',
  label: 'Développement mobile en React Native',
  note: 9,
}

const pipelineSkill: Skill = {
  to: '/competences/integration-industrialisation-deploiement-logicielle',
  label: 'Intégration, industrialisation et déploiement de logiciels',
  note: 10,
}

const techSkills: Skill[] = [
  {
    to: '/competences/conception-architecture-logicielle',
    label: 'Conception d’architecture logicielle',
    note: 8,
    illustration: <ConceptionIllustration />,
  },
  {
    to: '/competences/pilotage-projet-ingenierie-logicielle',
    label: 'Pilotage de projet d’ingénierie logicielle',
    note: 6,
    illustration: <PilotageIllustration />,
  },
  {
    to: '/competences/gestion-relation-client-ingenierie-logicielle',
    label: 'Gestion de la relation client en ingénierie logicielle',
    note: 7,
    illustration: <RelationIllustration />,
  },
]

function Gauge({ note }: { note: number }) {
  return (
    <div className="ci-gauge" role="img" aria-label={`Niveau de maîtrise : ${note} sur 10`}>
      <span className="ci-bar" aria-hidden="true">
        <i style={{ width: `${note * 10}%` }} />
      </span>
      <span className="ci-note">{note}/10</span>
    </div>
  )
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li className="ci-skill">
      <Link to={skill.to} className="ci-link">
        {skill.illustration}
        <div className="ci-lab">
          <h3>{skill.label}</h3>
          <Gauge note={skill.note} />
        </div>
      </Link>
    </li>
  )
}

export default function CompetencesLayout() {
  return (
    <section className="competences-page" aria-labelledby="competences-title">
      <div className="competences-shell">
        <h1 id="competences-title" className="competences-title">
          Compétences
        </h1>

        <h2 id="human-skills-title">Compétences humaines</h2>
        <ul className="ci-human" aria-labelledby="human-skills-title">
          {humanSkills.map((s) => (
            <SkillCard key={s.to} skill={s} />
          ))}
        </ul>

        <h2 id="technical-skills-title">Compétences techniques / métier</h2>
        <ul className="ci-tech" aria-labelledby="technical-skills-title">
          <li className="ci-mob">
            <Link to={mobileSkill.to} className="ci-screen">
              <span className="ci-notch" aria-hidden="true" />
              <div className="ci-fill" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={i === 0 ? 'ci-line ci-line-dim' : 'ci-line'} />
                ))}
              </div>
              <h3>{mobileSkill.label}</h3>
              <Gauge note={mobileSkill.note} />
            </Link>
          </li>

          <li className="ci-pipe">
            <Link to={pipelineSkill.to} className="ci-link">
              <IntegrationSteps />
              <div className="ci-lab">
                <h3>{pipelineSkill.label}</h3>
                <Gauge note={pipelineSkill.note} />
              </div>
            </Link>
          </li>

          {techSkills.map((s) => (
            <SkillCard key={s.to} skill={s} />
          ))}
        </ul>
      </div>
    </section>
  )
}
