import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { PhaseNav } from './PhaseNav'

type SectionNav = {
  prev?: { to: string; label: string }
  next?: { to: string; label: string }
}

type SectionProps = {
  id: string
  phase: string
  title: string
  intro: string
  nav?: SectionNav
  children: ReactNode
  className?: string
}

export function Section({ id, phase, title, intro, nav, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-16 sm:py-20 ${className}`}>
      <div className="container-page">
        <Reveal>
          <header className="max-w-3xl">
            <span className="kicker">
              <span className="h-1.5 w-1.5 rounded-full bg-tech" />
              {phase}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{intro}</p>
          </header>
        </Reveal>

        {nav ? <PhaseNav prev={nav.prev} next={nav.next} className="mt-8" /> : null}

        <div className="mt-10 sm:mt-12">{children}</div>

        {nav ? <PhaseNav prev={nav.prev} next={nav.next} className="mt-14" /> : null}
      </div>
    </section>
  )
}
