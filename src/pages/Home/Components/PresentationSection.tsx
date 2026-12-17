import '../style/presensationSection.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, RefObject } from 'react'

type PresentationSectionProps = {
  titleRef: RefObject<HTMLHeadingElement | null>
}

const STEPS = [
  {
    label: 'Valeurs',
    title: 'Mes valeurs',
    headline: 'Respect et écoute, d’égal à égal.',
    paragraphs: [
      'Je suis convaincu que la réussite d’un projet complexe, quel que soit le domaine, est en grande partie permise par la cohésion des équipes et le respect que les uns ont envers les autres. C’est pourquoi je considère le respect et l’écoute des autres comme une valeur essentielle. Je considère qu’il est primordial de se positionner en tout temps dans une position d’égal à égal avec toutes les personnes qui forment une équipe. Ainsi tous les avis et toutes les idées sont écoutés et personne n’est mis de côté. Je suis convaincu qu’en respectant ces valeurs qui sont les miennes la production est garantie.',
      'Mon perfectionnisme me pousse à livrer un travail de qualité, optimisé et pérenne. La rigueur et la persévérance sont deux qualités que j’ai acquises, comme les autres, tout au long de mon parcours de sportif de haut niveau. La concurrence qu’on trouve dans le sport de haut niveau force l’exigence et ne laisse d’autre choix que d’être résilient. Cette résilience est une compétence qui s’applique bien aux projets logiciels.',
    ],
  },
  {
    label: 'Qualités',
    title: 'Mes principales qualités humaines',
    headline: 'Autonomie et sens de l’organisation.',
    paragraphs: [
      'Mon passé de sportif professionnel m’a permis d’acquérir une bonne capacité d’adaptation et une autonomie dans de nombreuses situations. Mon expérience en alternance, au sein d’une start-up comme Hbond comptant moins de 5 personnes, m’a permis d’évoluer grâce à des échanges directs avec la direction technique et stratégique. Cette proximité avec le CEO l’a aidé à affiner mon sens de l’écoute active, me permettant de traduire des besoins métier en spécifications techniques claires.',
      'Dans ce contexte de start-up, j’ai su faire preuve d’une grande autonomie. Le nombre réduit de personnes dans l’équipe de développement m’a permis de prendre des initiatives et d’assurer une gestion proactive des priorités. Ce sens de l’organisation est le prolongement naturel de mon double projet :',
      'le fait de mener à la fois un projet de sport de haut niveau et un cursus de Mastère Expert en ingénierie logicielle exige une discipline et une hiérarchisation des tâches. Sans cette qualité il ne serait pas possible de mener les deux projets de front. C’est cette qualité de gestion du temps et des tâches que j’investis aujourd’hui dans le pilotage de projets techniques.',
    ],
  },
  {
    label: 'Intérêts',
    title: 'Mes principaux centres d’intérêt',
    headline: 'La montagne, la compétition, l’innovation.',
    paragraphs: [
      'Mes centres d’intérêts sont très tournés vers le sport. J’ai depuis le plus jeune âge évolué dans un environnement sportif et montagnard. Originaire des Hautes-Alpes, j’ai dès l’âge de 2 ans chaussé mes premiers skis. Ce n’était que le début d’une grande histoire d’amour avec le sport.',
      'Aujourd’hui, je pratique quotidiennement tout un ensemble de sports tels que le vélo, le trail et le ski. La pratique de ces différents sports et mon inscription dans un club de ski m’ont donné goût à la compétition. Dans un premier temps en ski alpin, puis plus tard et encore aujourd’hui en ski de fond. Je pratique cette discipline à haut niveau depuis maintenant plus de 10 ans, dont les 3 dernières années en tant que semi-professionnel.',
      'L’innovation, qu’elle soit dans le domaine technologique et informatique ou qu’elle soit dans le domaine des équipements sportifs, suscite un fort intérêt de ma part. Je suis particulièrement intéressé par les projets où l’ingénierie se met au service de l’efficacité pure et de l’optimisation des performances, particulièrement lorsque ces avancées s’appuient sur des principes physiques concrets. Par exemple, nous pouvons voir dernièrement des évolutions majeures sur les largeurs de pneumatiques utilisés dans les pelotons professionnels en cyclisme. Ces évolutions résultent directement d’études de rendement menées par les équipes professionnelles. Ce croisement entre innovation technologique et matérielle mêlé à la physique et la mécanique est l’un de mes principaux centres d’intérêts.',
    ],
  },
  {
    label: 'Projet',
    title: 'Mon projet professionnel',
    headline: 'Grandes équipes d’abord, entreprendre ensuite.',
    paragraphs: [
      'Suite à mon expérience au sein d’équipes réduites comme j’ai eu l’occasion de réaliser dans la start-up Hbond, j’envisage mon parcours professionnel selon deux axes. Tous deux portés par une volonté de montée en compétence et d’accumuler les expériences.',
      'À court terme, je souhaite intégrer des équipes d’ingénierie logicielle plus grandes dans des entreprises plus évoluées. En effet, après mon expérience en alternance dans une start-up, je suis convaincu que l’immersion au sein d’une plus grande organisation me permettra d’acquérir une expérience sur des problématiques de passage à l’échelle, des architectures plus complexes et des méthodologies de travail adaptées à la collaboration à grande échelle.',
      'Par ailleurs, mon attrait pour l’entrepreneuriat me fait envisager, si l’opportunité se présente, de co-fonder une entreprise tech. Si un projet me plaît beaucoup et s’aligne avec mes ambitions, j’apporterais mon expertise technique et opérationnelle, en collaboration avec des partenaires experts dans leurs domaines respectifs.',
    ],
  },
]

const STICKY_TOP = 110

export default function PresentationSection({ titleRef }: PresentationSectionProps) {
  const [index, setIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const stickyRef = useRef<HTMLElement | null>(null)
  const step = STEPS[index]

  // Distance de scroll disponible tant que la section est « collée »
  const getScrollRange = () => {
    const track = trackRef.current
    const sticky = stickyRef.current
    if (!track || !sticky) return 0
    return Math.max(1, track.offsetHeight - sticky.offsetHeight)
  }

  // Le défilement de la page pilote l'onglet actif
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const track = trackRef.current
      if (!track) return
      const scrolled = STICKY_TOP - track.getBoundingClientRect().top
      const ratio = Math.min(Math.max(scrolled / getScrollRange(), 0), 0.9999)
      setIndex(Math.floor(ratio * STEPS.length))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // Clic sur un onglet / bouton : on défile jusqu'à l'étape correspondante
  const go = useCallback((n: number) => {
    const target = (n + STEPS.length) % STEPS.length
    const track = trackRef.current
    if (!track) return
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const top = trackTop - STICKY_TOP + ((target + 0.5) / STEPS.length) * getScrollRange()
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  return (
    <div className="presentation-track" ref={trackRef}>
      <section className="home-section-présentation" ref={stickyRef}>
        <h1 id="home-presentation" ref={titleRef}>
          Présentation
        </h1>
        <nav
          className="presentation-tabs"
          aria-label="Rubriques de la présentation"
          style={{ '--active-index': index } as CSSProperties}
        >
          <span className="presentation-tab-indicator" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className="presentation-tab"
              aria-pressed={i === index}
              aria-label={s.title}
              onClick={() => go(i)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="presentation-card">
          <div className="presentation-panel" key={index}>
            <div className="presentation-side">
              <h2>{step.title}</h2>
            </div>
            <div className="presentation-text">
              {step.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
