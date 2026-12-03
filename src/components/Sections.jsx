import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Flame,
  MapPin,
  Clock,
  Phone,
  Instagram,
  ArrowRight,
  Navigation,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from 'lucide-react'
import { BUSINESS } from '../data/business'
import {
  MENU_CATEGORIES,
  getCrowdFavourites,
  getGalleryItems,
} from '../data/menu'
import { BTN, Food, Logo, Reveal, fmt } from './ui'

const SectionHeading = ({ eyebrow, title, subtitle, light = true }) => (
  <div>
    {eyebrow && (
      <p className="font-display text-xs uppercase tracking-[0.18em] text-gold min-[360px]:text-sm sm:text-lg sm:tracking-[0.22em]">
        {eyebrow}
      </p>
    )}
    <h2
      className={`mt-1 font-display text-3xl uppercase leading-[0.94] min-[360px]:text-4xl sm:text-5xl md:text-6xl ${
        light ? 'text-white' : 'text-ink'
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-3 max-w-2xl text-sm sm:text-base md:text-lg ${light ? 'text-white/75' : 'text-ink/80'}`}>
        {subtitle}
      </p>
    )}
  </div>
)

/* SECTION 1 — HERO */
export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink pb-14 pt-20 text-white sm:pt-28 md:pb-24 md:pt-32"
    >
      {/* Dramatic black & red street-food angled backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] bg-red lg:block"
        style={{ clipPath: 'polygon(16% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-20 size-80 rounded-full bg-red/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 border border-gold/50 bg-red px-3.5 py-1.5 font-display text-xs uppercase tracking-[0.2em] text-white sm:px-4 sm:text-sm sm:tracking-[0.22em]"
          >
            <Flame size={15} className="text-gold" /> RED WINGS • IT&apos;S FRIED
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-4 font-display text-[2.65rem] uppercase leading-[0.95] tracking-tight min-[360px]:text-5xl sm:mt-5 sm:text-6xl md:text-7xl lg:text-[4.8rem]"
          >
            IT&apos;S FRIED. <br />
            <span className="text-red">IT&apos;S FRESH.</span> <br />
            IT&apos;S <span className="text-gold">RED WINGS.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="mt-4 max-w-lg text-base text-white/90 sm:mt-5 sm:text-xl">
              Big crunch. Bold flavours. Unforgettable street food.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-3.5">
              <a
                href="#menu"
                className={`${BTN} bg-red px-5 text-base text-white hover:bg-white hover:text-ink sm:px-7 sm:text-lg`}
              >
                Explore Our Menu <ArrowRight size={19} />
              </a>
              <a
                href="#location"
                className={`${BTN} bg-gold px-5 text-base text-ink hover:bg-white sm:px-7 sm:text-lg`}
              >
                <MapPin size={18} /> Find Our Truck
              </a>
            </div>

            <div className="mt-8 grid max-w-md grid-cols-3 gap-2.5 border-t border-white/15 pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
              <div>
                <p className="font-display text-2xl text-gold sm:text-3xl">8</p>
                <p className="text-[11px] uppercase tracking-wider text-white/70 sm:text-xs">Menu Categories</p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold sm:text-3xl">₹70+</p>
                <p className="text-[11px] uppercase tracking-wider text-white/70 sm:text-xs">Counter Prices</p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold sm:text-3xl">HOT</p>
                <p className="text-[11px] uppercase tracking-wider text-white/70 sm:text-xs">Walk-Up Fresh</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Focal Crispy Fried Chicken Photography */}
        <div className="relative mx-auto w-full max-w-xl lg:col-span-6">
          {/* Mobile & Tablet crimson accent framing matching desktop red-and-black aesthetic */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-4 bottom-2 top-6 bg-red lg:hidden"
            style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0% 100%)' }}
          />
          <div className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[500px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-4 overflow-hidden border-4 border-gold bg-charcoal shadow-2xl sm:inset-6"
            >
              <Food imageKey="heroChicken" priority className="size-full" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5.4, ease: 'easeInOut' }}
              className="absolute -bottom-2 left-0 w-[37%] border-[3px] border-white bg-charcoal shadow-2xl sm:border-4"
            >
              <Food imageKey="heroBurger" priority className="aspect-square w-full" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 6.1, ease: 'easeInOut' }}
              className="absolute -top-1 right-0 w-[34%] border-[3px] border-ink bg-charcoal shadow-2xl sm:border-4"
            >
              <Food imageKey="heroFries" priority className="aspect-square w-full" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Ticker() {
  const phrases = [
    "IT'S FRIED",
    'GOOD FOOD MAKES HAPPY MOOD',
    'KOREAN JUICY CHICKEN',
    'NASHVILLE HOT & SPICY',
    "LOADED LAY'S BAGS",
    'FRIED CHICKEN MOMOS',
  ]
  return (
    <div aria-hidden className="overflow-hidden border-y-2 border-gold bg-red py-3 text-white">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-8 font-display text-xl tracking-wider sm:text-2xl">
        {[...phrases, ...phrases, ...phrases].map((text, idx) => (
          <span key={idx} className="flex items-center gap-8">
            {text}
            <Star size={16} className="text-gold" fill="currentColor" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* SECTION 2 — SIGNATURE SPECIALTIES ("OUR CROWD FAVOURITES") */
export function CrowdFavourites({ onJumpToCategory }) {
  const favourites = useMemo(() => getCrowdFavourites(), [])

  return (
    <section id="favourites" className="bg-charcoal px-4 py-20 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Signature Specialties"
              title="Our Crowd Favourites"
              subtitle="Straight from the fryer — four RED WINGS icons customers line up for at the truck."
            />
          </Reveal>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-display text-xl uppercase tracking-wider text-gold transition hover:text-white"
          >
            Full 8-Category Menu <ArrowRight size={20} />
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favourites.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <button
                type="button"
                onClick={() => onJumpToCategory(item.categoryId)}
                className="group flex h-full w-full cursor-pointer flex-col border-2 border-white/15 bg-ink text-left transition duration-300 hover:-translate-y-1 hover:border-red"
              >
                <div className="relative w-full overflow-hidden">
                  <Food
                    imageKey={item.imageKey}
                    className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-red px-3 py-1 font-display text-xs uppercase tracking-widest text-white">
                    {item.badge}
                  </span>
                  <span className="absolute bottom-0 right-0 bg-gold px-4 py-1.5 font-display text-2xl text-ink">
                    {item.priceText}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-2xl uppercase leading-tight text-white transition group-hover:text-gold">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-white/75">{item.description}</p>
                  </div>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold tracking-wide text-gold">
                    {item.details}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Expandable dish description (max 2-line preview + subtle "...more" toggle) */
function DishDescription({ description, verifyNote }) {
  const [expanded, setExpanded] = useState(false)
  const PREVIEW_LIMIT = 56

  const needsTruncation = description.length > PREVIEW_LIMIT
  const previewText = needsTruncation
    ? description.slice(0, PREVIEW_LIMIT).replace(/\s+\S*$/, '')
    : description

  return (
    <div className="mt-1 text-xs leading-snug text-white/70 sm:text-[13px] sm:leading-relaxed">
      <p>
        {expanded || !needsTruncation ? description : previewText}
        {needsTruncation && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="ml-1 inline cursor-pointer font-semibold text-white/95 underline-offset-2 transition hover:text-gold hover:underline"
          >
            {expanded ? 'less' : '...more'}
          </button>
        )}
      </p>
      {expanded && verifyNote && (
        <p className="mt-1 text-[11px] leading-snug text-white/50">{verifyNote}</p>
      )}
    </div>
  )
}

/* SECTION 3 — COMPLETE DIGITAL MENU (ALL 8 OFFICIAL CATEGORIES) */
export function MenuSection({ activeCategoryId, setActiveCategoryId, onJumpToCategory }) {
  useEffect(() => {
    const sections = document.querySelectorAll('[data-category-section]')
    if (!sections.length || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-category-section')
          if (id) setActiveCategoryId(id)
        }
      },
      { rootMargin: '-160px 0px -60% 0px', threshold: 0.01 }
    )
    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [setActiveCategoryId])

  return (
    <section id="menu" className="bg-ink px-4 py-20 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Official Food Truck Menu Card"
            title="Explore Our Menu"
            subtitle="All 8 official RED WINGS categories with walk-up counter prices in Indian Rupees (₹)."
          />
        </Reveal>

        {/* Minimal Visual Category Navigation Bar */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-white/10 bg-ink/95 px-4 pt-3 backdrop-blur-md sm:-mx-6 sm:px-6 md:top-20">
          <nav
            aria-label="Menu category navigation"
            className="no-scrollbar flex items-stretch gap-3 overflow-x-auto sm:gap-5 lg:justify-between"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategoryId === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => onJumpToCategory(cat.id)}
                  className={`group flex shrink-0 cursor-pointer flex-col items-center gap-2 border-b-[3px] px-2 pb-2.5 transition ${
                    isActive
                      ? 'border-red text-white'
                      : 'border-transparent text-white/65 hover:text-white'
                  }`}
                >
                  <div
                    className={`size-12 overflow-hidden rounded-full bg-ink transition sm:size-14 ${
                      isActive
                        ? 'ring-2 ring-gold ring-offset-2 ring-offset-ink'
                        : 'opacity-85 group-hover:opacity-100'
                    }`}
                  >
                    <Food imageKey={cat.heroImageKey} priority className="size-full" />
                  </div>
                  <span className="max-w-[108px] text-center text-xs font-semibold leading-tight tracking-wide sm:max-w-[120px] sm:text-sm">
                    {cat.name}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* All 8 Official Categories */}
        <div className="mt-10 space-y-14">
          {MENU_CATEGORIES.map((category) => (
            <div
              key={category.id}
              id={`cat-${category.id}`}
              data-category-section={category.id}
              className="border-t border-white/10 pt-8"
            >
              {/* Clean Category Heading */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="bg-red px-2 py-0.5 font-display text-sm text-white">
                      {category.number}
                    </span>
                    <h3 className="font-display text-3xl uppercase leading-none text-white sm:text-4xl">
                      {category.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-white/65 sm:text-base">{category.tagline}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/45">
                  {category.items.length} {category.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Compact Image-First Dish Grid (2/row mobile, 3/row wide mobile, 4/row tablet & desktop) */}
              <div className="mt-5 grid grid-cols-2 items-start gap-x-3 gap-y-5 min-[540px]:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4">
                {category.items.map((item) => (
                  <article key={item.id} className="group flex flex-col">
                    {/* Top: Consistent Food Photograph */}
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-charcoal ${
                        item.recommended ? 'ring-1 ring-gold/75' : ''
                      }`}
                    >
                      <Food
                        imageKey={item.imageKey}
                        className="size-full transition duration-300 group-hover:scale-105"
                      />
                      {item.badge && (
                        <span
                          className={`absolute left-2 top-2 inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-display text-[10px] uppercase tracking-wider sm:text-[11px] ${
                            item.badge === 'NEW'
                              ? 'bg-red text-white'
                              : 'bg-gold text-ink'
                          }`}
                        >
                          {item.recommended && <Flame size={10} />}
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Below Photo: Dish Name, Price, Max 2-Line Expandable Description */}
                    <div className="pt-2">
                      <h4 className="font-display text-base uppercase leading-tight text-white sm:text-lg">
                        {item.name}
                      </h4>
                      <p className="mt-0.5 font-display text-base text-gold sm:text-lg">
                        {fmt(item.price)}
                      </p>
                      <DishDescription
                        description={item.description}
                        verifyNote={item.verifyNote}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* SECTION 4 — INTERACTIVE FOOD GALLERY */
const GALLERY_SPANS = [
  'col-span-2 row-span-2 md:col-span-3',
  'col-span-1 md:col-span-3',
  'col-span-1 md:col-span-3',
  'col-span-1 md:col-span-2',
  'col-span-1 md:col-span-2',
  'col-span-2 md:col-span-2',
  'col-span-2 md:col-span-6',
]

export function GallerySection() {
  const items = useMemo(() => getGalleryItems(), [])
  const [selectedIdx, setSelectedIdx] = useState(null)

  useEffect(() => {
    if (selectedIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null)
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i + 1) % items.length)
      if (e.key === 'ArrowLeft') setSelectedIdx((i) => (i - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx, items.length])

  const activeItem = selectedIdx !== null ? items[selectedIdx] : null

  return (
    <section id="gallery" className="bg-charcoal px-4 py-20 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Food Gallery"
            title="Look Before You Bite."
            subtitle="Tap any dish to inspect our crispy fried chicken, loaded fries, burgers, Korean & Nashville plates, fried momos, and Loaded Lay's bags."
          />
        </Reveal>

        <div className="mt-10 grid auto-rows-[190px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-6 md:gap-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`View ${item.title} photo`}
              className={`group relative cursor-pointer overflow-hidden border-2 border-white/15 bg-ink text-left transition hover:border-gold ${GALLERY_SPANS[idx]}`}
            >
              <Food
                imageKey={item.imageKey}
                className="size-full transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="pointer-events-none absolute right-3 top-3 grid size-9 place-items-center bg-ink/80 text-gold opacity-0 transition group-hover:opacity-100">
                <ZoomIn size={18} />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <p className="font-display text-lg uppercase leading-tight text-gold sm:text-xl">
                  {item.title}
                </p>
                <p className="text-xs text-white/80 sm:text-sm">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl border-2 border-gold bg-ink"
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setSelectedIdx(null)}
                className="absolute right-3 top-3 z-20 grid size-11 cursor-pointer place-items-center bg-ink/90 text-white transition hover:bg-red"
              >
                <X size={22} />
              </button>

              <Food imageKey={activeItem.imageKey} className="aspect-[4/3] w-full" />

              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-display text-2xl uppercase text-gold sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-white/80">{activeItem.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setSelectedIdx((i) => (i - 1 + items.length) % items.length)}
                    className="grid size-11 cursor-pointer place-items-center border border-white/25 text-white transition hover:border-gold hover:text-gold"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setSelectedIdx((i) => (i + 1) % items.length)}
                    className="grid size-11 cursor-pointer place-items-center border border-white/25 text-white transition hover:border-gold hover:text-gold"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* SECTION 5 — ABOUT RED WINGS */
export function AboutSection() {
  return (
    <section id="about" className="bg-red text-white">
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-2">
        <Food imageKey="truckExterior" className="min-h-[340px] w-full lg:h-full" />
        <Reveal className="flex flex-col justify-center px-5 py-16 md:px-14">
          <span className="inline-flex w-fit items-center gap-2 bg-ink px-3.5 py-1 font-display text-sm uppercase tracking-[0.22em] text-gold">
            RED WINGS • IT&apos;S FRIED
          </span>
          <h2 className="mt-4 font-display text-4xl uppercase leading-[0.94] sm:text-5xl md:text-6xl">
            GOOD FOOD MAKES HAPPY MOOD.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/95 sm:text-xl">
            RED WINGS brings you the ultimate street-food experience with crispy fried chicken,
            loaded fries, juicy burgers, and bold flavours. Made for those who love their food
            crunchy, spicy, and unforgettable.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className={`${BTN} bg-ink text-white hover:bg-gold hover:text-ink`}>
              Browse Menu <ArrowRight size={20} />
            </a>
            <a
              href="#location"
              className={`${BTN} border-2 border-white text-white hover:bg-white hover:text-ink`}
            >
              Visit The Truck
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* SECTION 6 — FIND OUR FOOD TRUCK */
export function LocationSection() {
  const { location: loc, hours, phoneTel, phoneDisplay, instagram, instagramHandle } = BUSINESS

  const hasConfiguredAddress = loc.address && !loc.address.toLowerCase().includes('pending')
  const directionsHref =
    loc.directionsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      hasConfiguredAddress ? loc.address : `${BUSINESS.brand} Food Truck`
    )}`

  return (
    <section id="location" className="bg-ink px-4 py-20 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Visit Us At The Counter"
            title="Your Cravings. Our Truck."
            subtitle="Explore the menu online, then swing by our food truck counter to grab your crunch fresh out of the fryer."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="flex gap-4 border-l-4 border-red pl-4">
              <MapPin className="mt-1 shrink-0 text-gold" size={24} />
              <div>
                <p className="font-display text-2xl uppercase">{loc.name}</p>
                <p className="mt-1 text-white/85">{loc.address}</p>
                {loc.landmark && <p className="mt-1 text-sm text-gold">{loc.landmark}</p>}
              </div>
            </div>

            <div className="flex gap-4 border-l-4 border-red pl-4">
              <Clock className="mt-1 shrink-0 text-gold" size={24} />
              <div>
                <p className="font-display text-2xl uppercase">Operating Hours</p>
                <dl className="mt-1 space-y-1 text-white/85">
                  {hours.map(([days, time]) => (
                    <div key={days} className="flex gap-4">
                      <dt className="w-28 font-semibold text-white">{days}</dt>
                      <dd>{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex gap-4 border-l-4 border-red pl-4">
              <Phone className="mt-1 shrink-0 text-gold" size={24} />
              <div>
                <p className="font-display text-2xl uppercase">Contact</p>
                {phoneTel ? (
                  <a
                    href={`tel:${phoneTel}`}
                    className="mt-1 inline-block font-semibold text-gold underline underline-offset-4 hover:text-white"
                  >
                    {phoneDisplay}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-white/75">{phoneDisplay}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN} bg-red text-white hover:bg-gold hover:text-ink`}
              >
                <Navigation size={19} /> Get Directions
              </a>
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN} border-2 border-white/25 bg-charcoal text-white hover:border-gold hover:text-gold`}
              >
                <Instagram size={19} /> {instagramHandle}
              </a>
              {phoneTel && (
                <a
                  href={`tel:${phoneTel}`}
                  className={`${BTN} bg-gold text-ink hover:bg-white`}
                >
                  <Phone size={18} /> Call Truck
                </a>
              )}
            </div>
          </div>

          <div className="min-h-[340px] border-2 border-white/20 bg-charcoal lg:col-span-3">
            {loc.mapEmbed ? (
              <iframe
                title="RED WINGS food truck Google Maps location"
                src={loc.mapEmbed}
                className="size-full min-h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="relative grid size-full min-h-[340px] place-items-center overflow-hidden p-6 text-center">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />
                <div className="relative z-10 max-w-md space-y-3">
                  <div className="mx-auto grid size-16 place-items-center bg-red text-gold shadow-lg">
                    <MapPin size={32} />
                  </div>
                  <p className="font-display text-3xl uppercase text-gold">
                    Google Maps Integration Ready
                  </p>
                  <p className="text-sm text-white/80">{loc.address}</p>
                  <p className="text-xs text-white/55">
                    Add your Google Maps embed URL in <code>src/data/business.js</code> (
                    <code>location.mapEmbed</code>) and direct route link (
                    <code>location.directionsUrl</code>).
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* SECTION 7 — FOOTER */
export function Footer() {
  const nav = [
    ['Home', '#home'],
    ['Menu', '#menu'],
    ['About', '#about'],
    ['Location', '#location'],
  ]

  return (
    <footer className="border-t-2 border-red bg-charcoal px-4 py-12 text-white sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <Logo showTagline />
          <p className="mt-3 font-display text-xl uppercase tracking-wide text-gold">
            &ldquo;{BUSINESS.secondaryTagline}&rdquo;
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-6 font-display text-lg uppercase tracking-wider">
            {nav.map(([label, href]) => (
              <li key={label}>
                <a className="transition hover:text-gold" href={href}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gold transition hover:text-white"
              >
                <Instagram size={18} /> Instagram
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row">
        <p>© {new Date().getFullYear()} {BUSINESS.brand} — {BUSINESS.tagline}.</p>
        <p>Official Food Truck Digital Menu • All prices in INR (₹)</p>
      </div>
    </footer>
  )
}
