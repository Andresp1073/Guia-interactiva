import {
  Award,
  BookMarked,
  CheckCircle2,
  Clock3,
  Gauge,
  RefreshCw,
  Sigma,
  TriangleAlert,
} from 'lucide-react'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { Checklist } from './Checklist'
import { adjustmentChecklist } from '../data/content'

const achievements = [
  'Superación de la lectura pasiva: ahora se lee con un propósito y con productos verificables.',
  'Extracción de métricas técnicas aplicables al Proyecto Integrador (precisión, muestra, variables).',
]

const persistentDifficulties = [
  'Comprensión matemática de los clasificadores bayesianos.',
  'Análisis e interpretación de la prueba ANOVA.',
]

const techniqueEffectiveness = [
  {
    id: 'eff-1',
    name: 'Lectura crítica',
    level: 'Alta',
    levelClass: 'bg-emerald/10 text-emerald',
    evidence:
      'Permitió identificar tesis, método, muestra y límites; evitó subrayar sin propósito.',
    action: 'Mantener: dos artículos por semana con ficha de análisis.',
  },
  {
    id: 'eff-2',
    name: 'Apuntes Cornell',
    level: 'Alta',
    levelClass: 'bg-emerald/10 text-emerald',
    evidence:
      'Separó preguntas, notas y síntesis; facilitó el repaso y la conexión con el proyecto.',
    action: 'Digitalizar en Miro o Slides para estudio colaborativo.',
  },
  {
    id: 'eff-3',
    name: 'Paráfrasis',
    level: 'Alta',
    levelClass: 'bg-emerald/10 text-emerald',
    evidence: 'Obligó a reformular con voz propia y a citar; redujo la copia literal.',
    action: 'Revisar con Google Docs y comentarios del equipo.',
  },
  {
    id: 'eff-4',
    name: 'Resumen analítico',
    level: 'Media',
    levelClass: 'bg-amber/15 text-amber-700',
    evidence: 'Integró hallazgos y la limitación; aún cuesta condensar sin perder matices.',
    action: 'Aplicar checklist y revisión por pares antes de entregar.',
  },
]

const adjustments = [
  {
    id: 'adj-1',
    number: '01',
    title: 'Glosario colaborativo de estadística y ML',
    icon: BookMarked,
    iconClass: 'bg-royal/10 text-royal',
    description:
      'Construir un glosario en equipo con definiciones propias de media, varianza, precisión, clasificador bayesiano y ANOVA, cada una con un ejemplo aplicado al artículo de Castrillón et al. (2020).',
    meta: 'Reduce la brecha conceptual',
  },
  {
    id: 'adj-2',
    number: '02',
    title: 'Reasignar 45 min del martes',
    icon: Clock3,
    iconClass: 'bg-amber/15 text-amber-600',
    description:
      'Reservar los primeros 45 minutos del bloque del martes a nivelación estadística guiada, antes de programar. Así el código se apoya en comprensión y no en ensayo y error.',
    meta: 'Ajusta la gestión del tiempo',
  },
]

export function Phase3() {
  return (
    <Section
      id="fase-3"
      phase="Fase 3 · Autoevaluación y ajuste"
      title="Evaluar para ajustar, no para castigar"
      intro="La autoevaluación cierra el ciclo de autorregulación: reconoce lo logrado, nombra con precisión lo que aún cuesta y convierte esas dificultades en acciones concretas dentro del plan."
      nav={{
        prev: { to: 'fase-2', label: 'Fase 2 · Ejecución y monitoreo' },
        next: { to: 'ia', label: 'Uso crítico y responsable de la IA' },
      }}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-3xl border border-emerald/25 bg-white p-6 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-emerald">
                  Balance positivo
                </p>
                <h3 className="font-display text-lg font-bold text-ink">Logros alcanzados</h3>
              </div>
            </div>
            <ul className="mt-5 space-y-3.5">
              {achievements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-emerald/[0.06] px-4 py-3 text-xs leading-relaxed text-teal-800">
              El cambio clave: pasar de subrayar a producir apuntes, paráfrasis y resúmenes con
              criterio propio.
            </div>
          </article>
        </Reveal>

        <Reveal delay={90}>
          <article className="h-full rounded-3xl border border-amber/30 bg-white p-6 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber/10 text-amber-600">
                <TriangleAlert className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-amber-600">
                  Brechas que persisten
                </p>
                <h3 className="font-display text-lg font-bold text-ink">Dificultades</h3>
              </div>
            </div>
            <ul className="mt-5 space-y-3.5">
              {persistentDifficulties.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                  <Sigma className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-amber/[0.08] px-4 py-3 text-xs leading-relaxed text-amber-800">
              No se ocultan: se convierten en el insumo directo del plan de ajustes.
            </div>
          </article>
        </Reveal>
      </div>

      <div className="mt-14">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="kicker">
                <Gauge className="h-3.5 w-3.5" />
                Reflexión basada en evidencia
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                Efectividad de las técnicas implementadas
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              No basta con aplicar una técnica: hay que valorar si produjo comprensión y qué ajustar.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {techniqueEffectiveness.map((item, index) => (
            <Reveal key={item.id} delay={index * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-ink">{item.name}</h4>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-wide ${item.levelClass}`}
                  >
                    {item.level}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">{item.evidence}</p>
                <p className="mt-auto border-t border-navy/5 pt-3 text-[0.7rem] font-semibold leading-relaxed text-tech">
                  {item.action}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="kicker">
                <RefreshCw className="h-3.5 w-3.5" />
                Plan de ajustes
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                Dos acciones que cambian el siguiente ciclo
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Ajustar es modificar el plan con evidencia, sin abandonar las metas.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {adjustments.map((adjustment, index) => (
            <Reveal key={adjustment.id} delay={index * 90}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-navy/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <span className="pointer-events-none absolute -right-2 -top-6 font-display text-7xl font-extrabold text-navy/[0.04]">
                  {adjustment.number}
                </span>
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${adjustment.iconClass}`}
                  >
                    <adjustment.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-navy/5 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wide text-navy">
                    Acción {adjustment.number}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold leading-snug text-ink">
                  {adjustment.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{adjustment.description}</p>
                <p className="mt-4 flex items-center gap-1.5 border-t border-navy/5 pt-3 text-[0.7rem] font-semibold text-tech">
                  <RefreshCw className="h-3.5 w-3.5" />
                  {adjustment.meta}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Checklist
            title="Compromisos de ajuste"
            subtitle="Marca las acciones que ya pusiste en marcha. Se guardan automáticamente."
            storageKey="fish-adjustment-checklist-v1"
            groups={adjustmentChecklist}
          />
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5">
          <div className="rounded-3xl border border-navy/10 bg-gradient-to-br from-navy to-ink p-6 text-white shadow-lift">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tech/15 text-aqua">
              <RefreshCw className="h-5 w-5" />
            </span>
            <h4 className="mt-4 font-display text-xl font-bold leading-snug">
              El ciclo no termina: se reinicia con mejores decisiones
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Evaluar el proceso permite volver a planificar con información real. La autorregulación
              es un bucle que se perfecciona semana a semana.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[0.65rem] font-semibold">
              {['Planificar', 'Ejecutar', 'Monitorear', 'Ajustar'].map((phase, index) => (
                <span key={phase} className="flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1">
                    {phase}
                  </span>
                  {index < 3 ? <span className="text-tech">→</span> : null}
                </span>
              ))}
            </div>
            <a
              href="#fase-1"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition hover:bg-aqua"
            >
              Volver a planificar
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
