import type { ReactNode } from 'react'
import {
  ArrowDown,
  BookOpenCheck,
  CheckCircle2,
  FileText,
  HelpCircle,
  NotebookPen,
  PenLine,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from './Reveal'
import {
  analyticalSummaryWork,
  cornellWork,
  criticalReadingWork,
  paraphraseWork,
  type TechniqueStep,
} from '../data/content'

type WorkTheme = {
  border: string
  bg: string
  iconBg: string
  iconText: string
  label: string
}

const lecturaTheme: WorkTheme = {
  border: 'border-amber/30',
  bg: 'bg-amber/[0.05]',
  iconBg: 'bg-amber/15',
  iconText: 'text-amber-600',
  label: 'text-amber-700',
}

const cornellTheme: WorkTheme = {
  border: 'border-royal/25',
  bg: 'bg-royal/[0.04]',
  iconBg: 'bg-royal/10',
  iconText: 'text-royal',
  label: 'text-royal',
}

const paraphraseTheme: WorkTheme = {
  border: 'border-tech/30',
  bg: 'bg-tech/[0.04]',
  iconBg: 'bg-tech/15',
  iconText: 'text-teal-700',
  label: 'text-teal-700',
}

const summaryTheme: WorkTheme = {
  border: 'border-emerald/25',
  bg: 'bg-emerald/[0.04]',
  iconBg: 'bg-emerald/10',
  iconText: 'text-teal-700',
  label: 'text-teal-700',
}

type WorkCardProps = {
  work: TechniqueStep
  icon: LucideIcon
  theme: WorkTheme
  children: ReactNode
}

function WorkCard({ work, icon: Icon, theme, children }: WorkCardProps) {
  return (
    <article
      aria-labelledby={`work-${work.id}-title`}
      className={`rounded-3xl border p-5 shadow-soft sm:p-6 ${theme.border} ${theme.bg}`}
    >
      <header className="flex items-center gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${theme.iconBg} ${theme.iconText}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate-400">
            Técnica {work.step}
          </p>
          <h4
            id={`work-${work.id}-title`}
            className="mt-0.5 font-display text-lg font-bold text-ink sm:text-xl"
          >
            {work.title}
          </h4>
        </div>
      </header>

      <div className="mt-5">{children}</div>
    </article>
  )
}

function FeedsNext() {
  return (
    <div className="flex items-center justify-center gap-3 py-3">
      <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-navy/20" />
      <p className="inline-flex items-center gap-1.5 rounded-full border border-tech/25 bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-tech shadow-soft">
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        alimenta a
      </p>
      <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-navy/20" />
    </div>
  )
}

export function TechniqueWork() {
  return (
    <div className="mt-8">
      <Reveal>
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-tech">
            Cuatro técnicas, un mismo texto
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink">
            De la lectura a la escritura
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            La lectura crítica define la tesis, la evidencia y la postura; esos insumos pasan a los
            apuntes Cornell, a la paráfrasis y al resumen analítico. Nada se escribe desde cero.
          </p>
        </div>
      </Reveal>

      <div className="mt-5">
        <Reveal>
          <WorkCard work={criticalReadingWork} icon={BookOpenCheck} theme={lecturaTheme}>
            <dl className="space-y-2">
              {criticalReadingWork.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 rounded-2xl border border-white/80 bg-white/85 p-3 sm:grid-cols-[8.5rem_1fr] sm:gap-3"
                >
                  <dt
                    className={`text-[0.68rem] font-bold uppercase tracking-[0.12em] ${lecturaTheme.label}`}
                  >
                    {row.label}
                  </dt>
                  <dd className="text-xs leading-relaxed text-slate-600 sm:text-sm">{row.text}</dd>
                </div>
              ))}
            </dl>
          </WorkCard>
        </Reveal>

        <Reveal delay={50}>
          <FeedsNext />
        </Reveal>

        <Reveal delay={70}>
          <WorkCard work={cornellWork} icon={NotebookPen} theme={cornellTheme}>
            <div className="overflow-hidden rounded-2xl border border-royal/15 bg-white">
              <div className="grid md:grid-cols-[0.85fr_1.4fr]">
                <section
                  aria-labelledby="cornell-questions"
                  className="border-b border-royal/10 bg-royal/[0.03] p-4 md:border-b-0 md:border-r"
                >
                  <h5
                    id="cornell-questions"
                    className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-royal"
                  >
                    {cornellWork.labels.questions}
                  </h5>
                  <ul className="mt-2.5 space-y-2">
                    {cornellWork.questions.map((question) => (
                      <li
                        key={question}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                      >
                        <HelpCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal"
                          aria-hidden="true"
                        />
                        {question}
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="cornell-notes" className="p-4">
                  <h5
                    id="cornell-notes"
                    className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-royal"
                  >
                    {cornellWork.labels.notes}
                  </h5>
                  <ul className="mt-2.5 space-y-2">
                    {cornellWork.notes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                        />
                        {note}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section
                aria-labelledby="cornell-summary"
                className="border-t border-royal/10 bg-amber/[0.06] p-4"
              >
                <h5
                  id="cornell-summary"
                  className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-amber-700"
                >
                  {cornellWork.labels.summary}
                </h5>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {cornellWork.summary}
                </p>
              </section>
            </div>
          </WorkCard>
        </Reveal>

        <Reveal delay={50}>
          <FeedsNext />
        </Reveal>

        <Reveal delay={90}>
          <WorkCard work={paraphraseWork} icon={PenLine} theme={paraphraseTheme}>
            <div className="grid gap-3 lg:grid-cols-2">
              <section
                aria-label={paraphraseWork.originalLabel}
                className="rounded-2xl border border-tech/15 bg-white p-4"
              >
                <h5 className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-teal-700">
                  {paraphraseWork.originalLabel}
                </h5>
                <blockquote className="mt-2 border-l-2 border-tech/60 pl-3 text-sm italic leading-relaxed text-slate-700">
                  {paraphraseWork.originalQuote}
                </blockquote>
                <div className="mt-3 border-t border-tech/10 pt-2">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-slate-400">
                    {paraphraseWork.sourceLabel}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {paraphraseWork.source}
                  </p>
                </div>
              </section>

              <section
                aria-label={paraphraseWork.paraphraseLabel}
                className="rounded-2xl border border-tech/15 bg-white p-4"
              >
                <h5 className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-teal-700">
                  {paraphraseWork.paraphraseLabel}
                </h5>
                <p className="mt-2 inline-flex rounded-full bg-tech/10 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-teal-700">
                  {paraphraseWork.paraphraseByLabel}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {paraphraseWork.paraphrase}
                </p>
              </section>
            </div>

            <section
              aria-label={paraphraseWork.changesLabel}
              className="mt-3 rounded-2xl border border-tech/15 bg-white p-4"
            >
              <h5 className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-teal-700">
                {paraphraseWork.changesLabel}
              </h5>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {paraphraseWork.changes.map((change) => (
                  <li
                    key={change}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-tech"
                      aria-hidden="true"
                    />
                    {change}
                  </li>
                ))}
              </ul>
            </section>
          </WorkCard>
        </Reveal>

        <Reveal delay={50}>
          <FeedsNext />
        </Reveal>

        <Reveal delay={110}>
          <WorkCard work={analyticalSummaryWork} icon={FileText} theme={summaryTheme}>
            <div className="rounded-2xl border border-emerald/15 bg-white p-4">
              <p className="text-sm leading-relaxed text-slate-600">
                {analyticalSummaryWork.paragraph}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-teal-700">
                {analyticalSummaryWork.originLabel}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label={analyticalSummaryWork.originLabel}>
                {analyticalSummaryWork.chips.map((chip, index) => {
                  const chipClasses = [
                    'border-amber/25 bg-amber/[0.07] text-amber-700',
                    'border-royal/20 bg-royal/[0.05] text-royal',
                    'border-emerald/20 bg-emerald/[0.07] text-teal-700',
                  ][index]
                  return (
                    <li
                      key={chip}
                      className={`rounded-full border px-3 py-1 text-[0.68rem] font-semibold ${chipClasses}`}
                    >
                      {chip}
                    </li>
                  )
                })}
              </ul>
            </div>
          </WorkCard>
        </Reveal>
      </div>
    </div>
  )
}
