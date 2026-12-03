import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { JourneyHub } from './components/JourneyHub'
import { Phase1 } from './components/Phase1'
import { Phase2 } from './components/Phase2'
import { Phase3 } from './components/Phase3'
import { AiSection } from './components/AiSection'
import { Closing } from './components/Closing'
import { BackToTop } from './components/BackToTop'
import { useLocalStorage } from './hooks/useLocalStorage'

const VIEW_IDS = ['inicio', 'mapa', 'fase-1', 'fase-2', 'fase-3', 'ia', 'cierre'] as const
type ViewId = (typeof VIEW_IDS)[number]
const HUB_VIEWS: ViewId[] = ['inicio', 'fase-1', 'fase-2', 'fase-3', 'ia', 'cierre']

function viewFromHash(): ViewId {
  const id = window.location.hash.replace('#', '')
  return (VIEW_IDS as readonly string[]).includes(id) ? (id as ViewId) : 'inicio'
}

export default function App() {
  const [view, setView] = useState<ViewId>(() => viewFromHash())
  const [visited, setVisited] = useLocalStorage<string[]>('fish-journey-progress-v1', [])

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    if (HUB_VIEWS.includes(view)) {
      setVisited((prev) => (prev.includes(view) ? prev : [...prev, view]))
    }
  }, [view, setVisited])

  const hub = {
    activeId: view,
    visited,
    onReset: () => setVisited([]),
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-smoke">
      <Navbar activeId={view} />
      <main>
        {view === 'inicio' ? (
          <>
            <Hero />
            <JourneyHub {...hub} />
          </>
        ) : null}
        {view === 'mapa' ? <JourneyHub {...hub} /> : null}
        {view === 'fase-1' ? <Phase1 /> : null}
        {view === 'fase-2' ? <Phase2 /> : null}
        {view === 'fase-3' ? <Phase3 /> : null}
        {view === 'ia' ? <AiSection /> : null}
        {view === 'cierre' ? <Closing /> : null}
      </main>
      <BackToTop />
    </div>
  )
}
