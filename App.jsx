import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { ContentProvider } from './context/ContentContext'
import { initSmoothScroll, lockScroll, unlockScroll, scrollToId } from './lib/scroll'
import { usePrefersReduced } from './hooks/useEnv'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Certificates from './components/Certificates'
import Explored from './components/Explored'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ManagerDock from './components/ManagerDock'

export default function App() {
  const [ready, setReady] = useState(false)
  const reduce = usePrefersReduced()

  // smooth scrolling (disabled for reduced-motion)
  useEffect(() => (reduce ? undefined : initSmoothScroll()), [reduce])

  // keep the page still while the intro plays
  useEffect(() => {
    if (ready) return
    lockScroll()
    return () => unlockScroll()
  }, [ready])

  // liquid-glass specular highlight follows the pointer
  useEffect(() => {
    let raf = 0
    const move = (e) => {
      const el = e.target instanceof Element ? e.target.closest('.glass') : null
      if (!el || raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
        el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  // deep link support (#projects etc.)
  useEffect(() => {
    if (ready && location.hash.length > 1) setTimeout(() => scrollToId(location.hash.slice(1), { instant: true }), 50)
  }, [ready])

  return (
    <MotionConfig reducedMotion="user">
      <ContentProvider>
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about') }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-floral focus:px-5 focus:py-3 focus:text-smoky">Skip to content</a>
        <Background />
        <Cursor />
        <AnimatePresence>{!ready && <Loader onDone={() => setReady(true)} />}</AnimatePresence>
        <Navbar ready={ready} />
        <main>
          <Hero ready={ready} />
          <About />
          <Certificates />
          <Explored />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <ManagerDock />
      </ContentProvider>
    </MotionConfig>
  )
}
