import { useEffect, useState } from 'react'
import Header from './complements/Header.jsx'
import Footer from './complements/Footer.jsx'
import Hero from './sections/Hero.jsx'
import Story from './sections/Story.jsx'
import Routes from './sections/Routes.jsx'
import Guides from './sections/Guides.jsx'
import MapExplorer from './sections/MapExplorer.jsx'
import Gallery, { GalleryPage } from './sections/Gallery.jsx'
import Contact from './sections/Contact.jsx'
import useScrollEffects from './sections/useScrollEffects.js'
import './App.css'
import './complements/header.css'
import './sections/reveal.css'
import './sections/hero.css'
import './sections/story.css'
import './sections/routes.css'
import './sections/guides.css'
import './sections/mapExplorer.css'
import './sections/gallery.css'
import './sections/contact.css'

function normalizePathname(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

function App() {
  const [language, setLanguage] = useState('es')
  const [introVisible, setIntroVisible] = useState(true)
  const [pathname, setPathname] = useState(() => normalizePathname(window.location.pathname))
  const isGalleryPage = pathname === '/galeria'
  useScrollEffects(!introVisible)

  const navigateTo = (path) => {
    const nextPath = normalizePathname(path)
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setPathname(nextPath)
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    const syncPathname = () => setPathname(normalizePathname(window.location.pathname))
    window.addEventListener('popstate', syncPathname)
    return () => window.removeEventListener('popstate', syncPathname)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = isGalleryPage
      ? language === 'en'
        ? 'Apu World Travel — Photo journal'
        : 'Apu World Travel — Galería de viaje'
      : language === 'en'
        ? 'Apu World Travel — Journeys shaped by the Andes'
        : 'Apu World Travel — Viajes con el pulso de los Andes'
  }, [language, isGalleryPage])

  useEffect(() => {
    if (!introVisible) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 1400
      : 4600
    const timer = window.setTimeout(() => setIntroVisible(false), duration)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
    }
  }, [introVisible])

  return (
    <>
      {introVisible && (
        <div className="intro-screen" aria-hidden="true">
          <div className="intro-lockup">
            <img className="intro-mark" src="src/assets/logo.jpg" alt="" />
            <span className="intro-caption">APU WORLD TRAVEL</span>
          </div>
        </div>
      )}
      <Header language={language} onLanguageChange={setLanguage} isGalleryPage={isGalleryPage} />
      <main>
        {isGalleryPage
          ? <GalleryPage language={language} onNavigate={navigateTo} />
          : <>
            <Hero language={language} />
            <Routes language={language} />
            <Story language={language} />
            <Guides language={language} />
            <MapExplorer language={language} />
            <Gallery language={language} onNavigate={navigateTo} />
            <Contact language={language} />
          </>}
      </main>
      <Footer language={language} isGalleryPage={isGalleryPage} />
    </>
  )
}

export default App
