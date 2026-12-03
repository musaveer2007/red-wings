import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Menu as MenuIcon, X } from 'lucide-react'
import { BTN, Logo } from './ui'

const LINKS = [
  ['Home', '#home'],
  ['Menu', '#menu'],
  ['Gallery', '#gallery'],
  ['About', '#about'],
  ['Location', '#location'],
]

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid || open
          ? 'border-b-2 border-red bg-ink/95 shadow-2xl backdrop-blur-md'
          : 'bg-ink/80 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-20"
      >
        <a href="#home" aria-label="RED WINGS home" onClick={() => setOpen(false)} className="shrink-0">
          <Logo showTagline />
        </a>

        <ul className="hidden items-center gap-5 md:flex lg:gap-8">
          {LINKS.map(([label, href]) => (
            <li key={label} className="shrink-0">
              <a
                href={href}
                className="whitespace-nowrap font-display text-base uppercase tracking-wider text-white transition hover:text-gold lg:text-lg"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#location"
            className={`${BTN} hidden min-h-11 whitespace-nowrap px-4 text-sm md:inline-flex lg:px-5 lg:text-base ${
              solid
                ? 'bg-red text-white hover:bg-gold hover:text-ink'
                : 'bg-gold text-ink shadow-md hover:bg-white'
            }`}
          >
            <MapPin size={18} /> Find Truck
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-12 cursor-pointer place-items-center text-white md:hidden"
          >
            {open ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink md:hidden"
          >
            <ul className="space-y-1 px-5 pb-6 pt-3">
              {LINKS.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-2xl uppercase tracking-wider text-white transition hover:text-gold"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#location"
                  onClick={() => setOpen(false)}
                  className={`${BTN} w-full bg-red text-white hover:bg-gold hover:text-ink`}
                >
                  <MapPin size={18} /> Find Our Truck
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
