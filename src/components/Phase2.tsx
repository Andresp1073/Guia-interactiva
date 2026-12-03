import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  Library,
  Target,
  TriangleAlert,
} from 'lucide-react'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { LabFlow } from './LabFlow'
import { TechniqueTabs } from './TechniqueTabs'
import { MiniQuiz } from './MiniQuiz'
import { Checklist } from './Checklist'
import { smartChecklist } from '../data/content'

const readingChain = [
  {
    id: 'read',
    step: '01',
    title: 'Lectura crítica',
    detail: 'Identifica tesis, método, evidencia y límites del artículo.',
  },
  {
    id: 'notes',
    step: '02',
    title: 'Apuntes Cornell',
    detail: 'Organiza preguntas, notas y síntesis en dos columnas.',
  },
  {
    id: 'paraphrase',
    step: '03',
    title: 'Paráfrasis',
    detail: 'Reformula las ideas con voz propia y cita la fuente.',
  },
  {
    id: 'summary',
    step: '04',
    title: 'Resumen analítico',
    detail: 'Integra datos verificables, hallazgos y una limitación.',
  },
]

const monitoringMap = [
  {
    id: 'comp',
    title: 'Comprensión',
    detail: 'El quiz confirma aciertos y explica cada respuesta.',
    icon: Check,
    iconClass: 'bg-emerald/10 text-emerald',
  },
  {
    id: 'diff',
    title: 'Dificultades',
    detail: 'Las preguntas falladas se registran y se contrastan con la fuente.',
    icon: TriangleAlert,
    iconClass: 'bg-amber/15 text-amber-700',
  },
  {
    id: 'smart',
    title: 'Objetivos SMART',
    detail: 'El checklist calcula el avance semanal y se guarda en el navegador.',
    icon: Target,
    iconClass: 'bg-royal/10 text-royal',
  },
]

export function Phase2() {
  return (
    <Section
      id="fase-2"
      phase="Fase 2 · Ejecución y monitoreo"
      title="Laboratorio aplicado sobre un artículo real"
      intro="La autorregulación se demuestra ejecutando y monitoreando. Aquí transformamos un artículo científico en cuatro productos concretos de estudio y comprobamos el avance con instrumentos interactivos."
      nav={{
        prev: { to: 'fase-1', label: 'Fase 1 · Planificación' },
        next: { to: 'fase-3', label: 'Fase 3 · Autoevaluación y ajuste' },
      }}
    >
      <Reveal>
        <article className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-lift sm:p-8">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-tech/15 blur-3xl" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-tech/15 text-aqua">
                <BookOpen className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-aqua">
                  Texto base analizado
                </p>
                <h3 className="mt-1.5 max-w-2xl font-display text-xl font-bold leading-snug text-balance sm:text-2xl">
                  “Predicción del rendimiento académico por medio de técnicas de inteligencia
                  artificial”
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Omar D. Castrillón, William Sarache y Santiago Ruiz-Herrera ·{' '}
                  <span className="italic">Formación Universitaria</span>, Vol. 13(1), 93–102, 2020.
                </p>
                <a
                  href="http://dx.doi.org/10.4067/S0718-50062020000100093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1.5 text-xs font-semibold text-aqua transition hover:border-aqua hover:bg-aqua hover:text-ink"
                >
                  Consultar fuente primaria
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-[260px] lg:justify-end">
              {['n = 121', 'J48 en Weka', '91.67% de precisión', 'ANOVA'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[0.65rem] font-semibold text-slate-200"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-8">
        <Reveal>
          <TechniqueTabs />
        </Reveal>
      </div>

      <div className="mt-8">
        <Reveal>
          <LabFlow />
        </Reveal>
      </div>

      <div className="mt-8">
        <Reveal>
          <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="kicker">
                  <ArrowRight className="h-3.5 w-3.5" />
                  Cadena de producción académica
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-ink">
                  Cómo la lectura fundamenta la escritura
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-500">
                Cada producto se apoya en el anterior: sin lectura crítica no hay apuntes útiles; sin
                apuntes no hay paráfrasis fiel; sin paráfrasis no hay resumen con voz propia.
              </p>
            </div>

            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {readingChain.map((item, index) => (
                <li key={item.id} className="relative">
                  <div className="h-full rounded-2xl border border-navy/10 bg-smoke/50 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-tech">
                        Paso {item.step}
                      </span>
                      {index < readingChain.length - 1 ? (
                        <ArrowRight className="hidden h-3.5 w-3.5 text-slate-300 lg:block" />
                      ) : null}
                    </div>
                    <p className="mt-2 font-display text-sm font-bold text-ink">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="kicker">
                <Library className="h-3.5 w-3.5" />
                Mecanismos de monitoreo
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                Comprueba lo que aprendiste
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Un quiz de comprensión y un checklist SMART que se guarda en tu navegador para
              acompañarte durante la semana.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-6 rounded-2xl border border-royal/15 bg-royal/[0.04] p-5">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-royal">
              Antes de responder
            </p>
            <p className="mt-1 font-display text-sm font-bold text-ink">
              Datos clave del artículo para el quiz
            </p>
            <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-slate-600 sm:grid-cols-2">
              {[
                'Precisión del modelo: 91.67%, validada con ANOVA.',
                'Software y algoritmo: Weka + árbol de decisión J48.',
                'Muestra: 121 estudiantes de un universo de 460.',
                'F4d > 4: el rendimiento baja al nivel D.',
                'Los factores humanos pesan más que los materiales.',
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <Reveal>
              <MiniQuiz />
            </Reveal>
          </div>
          <div className="xl:col-span-5">
            <Reveal delay={100}>
              <Checklist
                title="Checklist de seguimiento SMART"
                subtitle="Marca tu avance semanal sobre los tres objetivos. El porcentaje se recalcula en tiempo real."
                storageKey="fish-smart-checklist-v1"
                groups={smartChecklist}
              />
            </Reveal>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {monitoringMap.map((item, index) => (
            <Reveal key={item.id} delay={index * 60}>
              <div className="flex h-full items-start gap-3 rounded-2xl border border-navy/10 bg-white p-4 shadow-sm">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.iconClass}`}
                >
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
