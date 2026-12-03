import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Flame } from 'lucide-react'
import { IMAGES } from '../data/images'
import { BUSINESS } from '../data/business'

export const fmt = (amount) => `${BUSINESS.currency}${Number(amount || 0).toLocaleString('en-IN')}`

export const BTN =
  'inline-flex min-h-12 items-center justify-center gap-2 px-7 font-display text-lg uppercase tracking-wider transition duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer select-none'

/**
 * Food image renderer backed by central IMAGES mapping.
 * Uses eager loading for above-the-fold `priority` images and lazy loading elsewhere.
 */
export function Food({ imageKey, src: directSrc, alt: directAlt, className = '', priority = false }) {
  const mapped = imageKey ? IMAGES[imageKey] : null
  const src = mapped?.src || directSrc || ''
  const alt = mapped?.alt || directAlt || 'RED WINGS fried chicken'

  const [status, setStatus] = useState(src ? 'loading' : 'error')

  useEffect(() => {
    setStatus(src ? 'loading' : 'error')
  }, [src])

  if (status === 'error' || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid place-items-center bg-gradient-to-br from-red to-ink p-4 text-center font-display text-lg uppercase tracking-wide text-white ${className}`}
      >
        <div className="flex flex-col items-center gap-2">
          <Flame className="text-gold" size={26} />
          <span>{alt}</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-charcoal ${className}`}>
      {status === 'loading' && (
        <div aria-hidden className="absolute inset-0 animate-pulse bg-white/5" />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`size-full object-cover transition-opacity duration-300 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.45, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

export function Logo({ className = '', showTagline = false }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="grid size-10 shrink-0 place-items-center border-2 border-gold bg-red text-gold shadow-md" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
          <path d="M21 4c-4.5.5-8.5 2.5-11.4 5.7C7.7 7.6 5.5 6.3 3 6c1.5 2.6 2.1 5.1 1.7 7.5-.3 1.9.3 3.9 1.8 5.1 2.2 1.8 5.6 1.6 8-.6 3.5-3.2 5.9-8.1 6.5-14z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-3xl uppercase tracking-wide text-white">
          RED<span className="text-red">WINGS</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 font-display text-[10px] uppercase tracking-[0.28em] text-gold">
            IT&apos;S FRIED
          </span>
        )}
      </span>
    </span>
  )
}

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-4 right-4 z-40 grid size-10 cursor-pointer place-items-center border-2 border-gold bg-red text-white shadow-2xl transition hover:bg-gold hover:text-ink sm:bottom-5 sm:right-5 sm:size-12"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
