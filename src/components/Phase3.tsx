import { Activity, Award, CheckCircle2, Sigma, TriangleAlert } from 'lucide-react'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { Checklist } from './Checklist'
import { ExpandableDetails } from './ExpandableDetails'
import { adjustmentChecklist, techniqueReflections } from '../data/content'

const achievements = [
  'Lectura con propósito: apuntes, paráfrasis y resúmenes.',
  'Métricas del artículo integradas al Proyecto Integrador.',
  'Mayor autonomía para elegir la técnica adecuada.',
]

const persistentDifficulties = [
  'Comprensión de los clasificadores bayesianos.',
  'Interpretación de la prueba ANOVA en 0,00.',
  'Sintetizar hallazgos sin perder matices.',
]

export function Phase3() {
  return (
    <Section
      id="fase-3"
      phase="Fase 3 · Autoevaluación y ajuste"
      title="Evaluar para ajustar, no para castigar"
      intro="Reconocer logros y brechas produce tres acciones concretas."
      nav={{
        prev: { to: 'fase-2', label: 'Fase 2 · Ejecución y monitoreo' },
        next: { to: 'ia', label: 'IA y referencias' },
      }}
    >
      <p className="rounded-2xl border border-tech/20 bg-tech/[0.04] p-4 text-sm leading-relaxed text-slate-700">
        Compara los resultados con tus metas, identifica qué dificultad persiste y elige una acción
        concreta para el próximo ciclo de estudio.
      </p>

      <ExpandableDetails summary="Ampliar: logros, dificultades, reflexión y plan de ajuste">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-3xl border border-emerald/25 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-emerald">
                  Balance positivo
                </p>
                <h3 className="font-display text-lg font-bold text-ink">Logros alcanzados</h3>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5">
              {achievements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={80}>
          <article className="h-full rounded-3xl border border-amber/30 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber/10 text-amber-600">
                <TriangleAlert className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-amber-600">
                  Brechas que persisten
                </p>
                <h3 className="font-display text-lg font-bold text-ink">Dificultades</h3>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5">
              {persistentDifficulties.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                  <Sigma className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>

      <div className="mt-10">
        <Reveal>
          <div className="flex items-start gap-2">
            <Activity className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                Reflexión sobre la efectividad
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Qué funcionó, qué evidencia lo muestra y qué se ajusta para la próxima semana.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {techniqueReflections.map((reflection, index) => (
            <Reveal key={reflection.id} delay={index * 50}>
              <article className="h-full rounded-2xl border border-navy/10 bg-white p-4 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-ink">{reflection.technique}</h4>
                  <span className="rounded-full bg-emerald/10 px-2 py-0.5 text-[0.58rem] font-bold text-teal-700">
                    {reflection.verdict}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  <span className="font-semibold text-ink">Evidencia:</span> {reflection.evidence}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  <span className="font-semibold text-ink">Ajuste:</span> {reflection.adjustment}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <Reveal>
          <Checklist
            title="Plan de ajuste · 3 acciones"
            subtitle="Marca lo iniciado."
            storageKey="fish-adjustment-checklist-v1"
            groups={adjustmentChecklist}
          />
        </Reveal>
      </div>
      </ExpandableDetails>
    </Section>
  )
}
