import { Section } from './Section'
import { Reveal } from './Reveal'
import { ArticleBrief } from './ArticleBrief'
import { MiniQuiz } from './MiniQuiz'
import { Checklist } from './Checklist'
import { TechniqueWork } from './TechniqueWork'
import { TechResources } from './TechResources'
import { smartChecklist } from '../data/content'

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
      <Reveal>
        <ArticleBrief />
      </Reveal>

      <Reveal delay={60}>
        <div className="mt-5">
          <TechResources />
        </div>
      </Reveal>

      <TechniqueWork />

      <div className="mt-10 grid items-start gap-6 xl:grid-cols-12">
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

    </Section>
  )
}
