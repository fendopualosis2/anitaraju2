import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { FloatingNavbar, NAV_ITEMS, type NavSection } from '@/components/layout/FloatingNavbar'
import { HeroOrbitSection } from '@/components/home/HeroOrbitSection'
import { SkillsConstellationSection } from '@/components/sections/SkillsConstellationSection'
import { WorkTimelineSection } from '@/components/sections/WorkTimelineSection'
import { AboutEditorialSection } from '@/components/sections/AboutEditorialSection'

const THEME_STORAGE_KEY = 'anita-portfolio-theme'

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home')
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
  })

  const { scrollYProgress } = useScroll()
  const smoothScrollBar = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  // Apply .dark class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    } else {
      root.classList.remove('dark')
      window.localStorage.setItem(THEME_STORAGE_KEY, 'light')
    }
  }, [isDark])

  // Accurate scroll-spy across Home (3D orbit) -> Skills -> Work -> About
  useEffect(() => {
    let rafId = 0

    const updateActiveSection = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.35
      let current: NavSection = 'home'

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        if (scrollMid >= el.offsetTop) {
          current = item.id
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'about'
      }

      setActiveSection((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleNavigate = useCallback((id: NavSection) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (id === 'home') {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      })
      return
    }

    const el = document.getElementById(id)
    if (!el) return

    const targetY = Math.max(0, el.offsetTop - 24)
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="editorial-grain relative min-h-screen w-full bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
        {/* Whisper-thin reading progress hairline in warm red-to-orange gradient */}
        <motion.div
          style={{ scaleX: smoothScrollBar, transformOrigin: 'left' }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-gradient-to-r from-[var(--primary)] via-[var(--orange)] to-[var(--primary)]"
          aria-hidden="true"
        />

        {/* Top-center Floating Glass Pill Navigation + Single 3D Theme Orb Toggle */}
        <FloatingNavbar
          activeSection={activeSection}
          onSelect={handleNavigate}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        {/* Continuous Scrollable Pages: Home (3D Orbit) -> Skills -> Work -> About */}
        <main>
          <HeroOrbitSection onNavigate={handleNavigate} />
          <SkillsConstellationSection onNavigate={handleNavigate} />
          <WorkTimelineSection />
          <AboutEditorialSection onNavigate={handleNavigate} />
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
