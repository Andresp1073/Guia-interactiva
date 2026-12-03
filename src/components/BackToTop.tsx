import { useEffect, useState } from 'react'
import { House } from 'lucide-react'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#mapa"
      aria-label="Subir al menú principal"
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-white shadow-lift transition-all duration-300 hover:bg-royal sm:bottom-7 sm:right-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <House className="h-4 w-4" />
      <span className="text-xs font-bold">Subir al Menú</span>
    </a>
  )
}
