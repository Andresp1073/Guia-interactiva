import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Phase1 } from './components/Phase1'
import { Phase2 } from './components/Phase2'
import { Phase3 } from './components/Phase3'
import { AiSection } from './components/AiSection'
import { BackToTop } from './components/BackToTop'

const VIEW_IDS = ['inicio', 'fase-1', 'fase-2', 'fase-3', 'ia'] as const
type ViewId = (typeof VIEW_IDS)[number]

function viewFromHash(): ViewId {
  const id = window.location.hash.replace('#', '')
  return (VIEW_IDS as readonly string[]).includes(id) ? (id as ViewId) : 'inicio'
}

export default function App() {
  const [view, setView] = useState<ViewId>(() => viewFromHash())

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [view])

  return (
    <div className="min-h-screen overflow-x-clip bg-smoke">
      <Navbar activeId={view} />
      <main>
        {view === 'inicio' ? <Hero /> : null}
        {view === 'fase-1' ? <Phase1 /> : null}
        {view === 'fase-2' ? <Phase2 /> : null}
        {view === 'fase-3' ? <Phase3 /> : null}
        {view === 'ia' ? <AiSection /> : null}
      </main>
      <BackToTop />
    </div>
  )
}
