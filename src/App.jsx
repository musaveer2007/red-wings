import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import { BackToTop } from './components/ui'
import {
  Hero,
  Ticker,
  CrowdFavourites,
  MenuSection,
  GallerySection,
  AboutSection,
  LocationSection,
  Footer,
} from './components/Sections'
import { MENU_CATEGORIES } from './data/menu'

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState(MENU_CATEGORIES[0].id)

  const jumpToCategory = (categoryId) => {
    setActiveCategoryId(categoryId)
    document.getElementById(`cat-${categoryId}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <CrowdFavourites onJumpToCategory={jumpToCategory} />
        <MenuSection
          activeCategoryId={activeCategoryId}
          setActiveCategoryId={setActiveCategoryId}
          onJumpToCategory={jumpToCategory}
        />
        <GallerySection />
        <AboutSection />
        <LocationSection />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
