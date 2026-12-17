import type { ReactNode } from 'react'

/* Illustrations du bloc central de la page Compétences.
   Les couleurs passent par les classes .ci-* (voir competenceLayout.css)
   qui s'appuient sur les tokens de src/index.css. */

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Svg({ viewBox, height, children }: { viewBox: string; height: number; children: ReactNode }) {
  return (
    <svg width="100%" height={height} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  )
}

export function OrganisationIllustration() {
  const ys = [4, 27, 50, 73, 96]
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      {[42, 108].map((x) =>
        ys.map((y) => {
          const empty = x === 108 && y === 96
          return (
            <g key={`${x}-${y}`}>
              <rect
                x={x}
                y={y}
                width="17"
                height="17"
                rx="4"
                strokeWidth="2"
                className={empty ? 'ci-f-w ci-s-l' : 'ci-f-p ci-s-p'}
              />
              {!empty && (
                <path
                  d={`M${x + 4} ${y + 9}l3 3 6-7`}
                  fill="none"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ci-s-w"
                />
              )}
              <path
                d={`M${x + 24} ${y + 9}h24`}
                strokeWidth="3"
                strokeLinecap="round"
                className="ci-s-l"
              />
            </g>
          )
        }),
      )}
    </Svg>
  )
}

export function CommunicationIllustration() {
  const xs = [52, 76, 100, 124, 148]
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      <path
        d="M50 6h100a18 18 0 0 1 18 18v52a18 18 0 0 1-18 18H82l-26 20 4-20H50a18 18 0 0 1-18-18V24A18 18 0 0 1 50 6z"
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        className="ci-s-d"
      />
      {[36, 64].flatMap((cy) =>
        xs.map((cx) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="8"
            className={cx === 148 && cy === 64 ? 'ci-f-l' : 'ci-f-p'}
          />
        )),
      )}
    </Svg>
  )
}

export function AutonomieIllustration() {
  const rays = range(10).map((i) => {
    const a = (i * 36 - 90) * (Math.PI / 180)
    const p = (r: number) => `${(100 + r * Math.cos(a)).toFixed(1)} ${(58 + r * Math.sin(a)).toFixed(1)}`
    return `M${p(43)}L${p(55)}`
  })
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      <circle cx="100" cy="58" r="34" fill="none" strokeWidth="3" className="ci-s-d" />
      <path d="M118 40l-11 25-25 11 11-25z" className="ci-f-d" />
      <circle cx="100" cy="58" r="4" className="ci-f-w" />
      {rays.map((d) => (
        <path key={d} d={d} strokeWidth="6" strokeLinecap="round" className="ci-s-p" />
      ))}
    </Svg>
  )
}

export function FlexibiliteIllustration() {
  const path = 'M100 58C76 18 22 22 22 58S76 98 100 58S178 18 178 58S124 98 100 58'
  const dashes = (n: number) => `${Array(n).fill('8.6 1.4').join(' ')} 8.6 200`
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      <path d={path} pathLength="100" fill="none" strokeWidth="10" strokeDasharray={dashes(10)} className="ci-s-l" />
      <path d={path} pathLength="100" fill="none" strokeWidth="10" strokeDasharray={dashes(8)} className="ci-s-p" />
    </Svg>
  )
}

export function ConceptionIllustration() {
  const rows: { y: number; xs: number[] }[] = [
    { y: 90, xs: [26, 64, 102, 140] },
    { y: 62, xs: [45, 83, 121] },
    { y: 34, xs: [64] },
  ]
  const outline = [
    { x: 102, y: 34 },
    { x: 83, y: 6 },
  ]
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      {rows.flatMap((r) =>
        r.xs.map((x) => (
          <rect key={`${x}-${r.y}`} x={x} y={r.y} width="34" height="24" rx="4" strokeWidth="2" className="ci-f-p ci-s-p" />
        )),
      )}
      {outline.map((o) => (
        <rect key={`${o.x}-${o.y}`} x={o.x} y={o.y} width="34" height="24" rx="4" strokeWidth="2" className="ci-f-w ci-s-m" />
      ))}
    </Svg>
  )
}

export function PilotageIllustration() {
  const segs = range(10).map((i) => {
    const gap = 2.8
    const a0 = Math.PI + (i * Math.PI) / 10 + gap / 78
    const a1 = Math.PI + ((i + 1) * Math.PI) / 10 - gap / 78
    const pt = (a: number) => `${(100 + 78 * Math.cos(a)).toFixed(1)} ${(102 + 78 * Math.sin(a)).toFixed(1)}`
    return { d: `M${pt(a0)}A78 78 0 0 1 ${pt(a1)}`, on: i < 6 }
  })
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      {segs.map((s) => (
        <path key={s.d} d={s.d} fill="none" strokeWidth="18" className={s.on ? 'ci-s-p' : 'ci-s-l'} />
      ))}
      <path d="M100 102L117.3 48.7" strokeWidth="5" strokeLinecap="round" className="ci-s-d" />
      <circle cx="100" cy="102" r="9" className="ci-f-d" />
    </Svg>
  )
}

export function RelationIllustration() {
  return (
    <Svg viewBox="0 0 200 116" height={116}>
      {[0, 140].map((dx) => (
        <g key={dx} fill="none" strokeWidth="3" strokeLinecap="round" className="ci-s-d">
          <circle cx={30 + dx} cy="42" r="14" />
          <path d={`M${8 + dx} 92c2-38 42-38 44 0`} />
        </g>
      ))}
      {range(10).map((i) => (
        <rect key={i} x={62 + i * 7.8} y="54" width="5" height="24" rx="2.5" className={i < 7 ? 'ci-f-p' : 'ci-f-l'} />
      ))}
    </Svg>
  )
}

export function IntegrationSteps() {
  return (
    <svg width="100%" height="60" viewBox="0 0 720 60" aria-hidden="true">
      <path d="M20 30H700" strokeWidth="4" className="ci-s-m" />
      {range(10).map((i) => {
        const cx = 20 + i * 75.5
        return (
          <g key={i}>
            <circle cx={cx} cy="30" r="17" className="ci-f-w" />
            <path
              d={`M${cx - 7} 30l5 5 9-10`}
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ci-s-d"
            />
          </g>
        )
      })}
    </svg>
  )
}
