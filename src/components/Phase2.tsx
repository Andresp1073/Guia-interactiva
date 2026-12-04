import { Section } from './Section'
import { Reveal } from './Reveal'
import { ArticleBrief } from './ArticleBrief'
import { MiniQuiz } from './MiniQuiz'
import { Checklist } from './Checklist'
import { TechniqueWork } from './TechniqueWork'
import { TechResources } from './TechResources'
import { smartChecklist } from '../data/content'
import { ExpandableDetails } from './ExpandableDetails'

export function Phase2() {
  return (
    <Section
      id="fase-2"
      phase="Fase 2 · Ejecución y monitoreo"
      title="Laboratorio aplicado sobre un artículo real"
      intro="Cuatro técnicas transforman el artículo en productos concretos; el quiz comprueba la comprensión."
      nav={{
        prev: { to: 'fase-1', label: 'Fase 1 · Planificación' },
        next: { to: 'fase-3', label: 'Fase 3 · Autoevaluación y ajuste' },
      }}
    >
      <div className="rounded-2xl border border-tech/20 bg-tech/[0.04] p-4">
        <p className="text-sm leading-relaxed text-slate-700">
          <strong className="text-ink">Idea clave:</strong> Castrillón et al. (2020) reportan
          91,67 % de aciertos con J48 en 121 estudiantes de una universidad. La muestra única
          limita la generalización; lectura crítica, Cornell, paráfrasis y resumen convierten el
          hallazgo en conocimiento verificable.
        </p>
      </div>

      <div className="mt-5 space-y-3">
        <ExpandableDetails summary="Ver artículo y ejemplos de las cuatro técnicas">
          <div className="space-y-5">
            <ArticleBrief />
          <TechResources />
            <TechniqueWork />
          </div>
        </ExpandableDetails>

        <ExpandableDetails summary="Practicar: mini-quiz y checklist SMART">
          <div className="grid items-start gap-6 xl:grid-cols-12">
            <div className="xl:col-span-7">
              <Reveal>
                <MiniQuiz />
              </Reveal>
            </div>
            <div className="xl:col-span-5">
              <Reveal delay={80}>
                <Checklist
                  title="Checklist de seguimiento SMART"
                  subtitle="Marca tu avance."
                  storageKey="fish-smart-checklist-v1"
                  groups={smartChecklist}
                />
              </Reveal>
            </div>
          </div>
        </ExpandableDetails>
      </div>

    </Section>
  )
}
