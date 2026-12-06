import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  ANITA_PROFILE,
  EDUCATION_HISTORY,
  SKILL_CATEGORIES,
  WORK_EXPERIENCE,
} from '@/data/anitaProfile'
import {
  Icon3DBriefcase,
  Icon3DFolio,
  Icon3DPrismStack,
  Icon3DSparkle,
} from '@/components/icons/Icons3D'
import { type NavSection } from '@/components/layout/FloatingNavbar'
import { AbstractLightBackdrop } from '@/components/scene/AbstractLightBackdrop'
import { LiquidGlass } from '@/components/ui/LiquidGlass'
import { BorderBeam, WordReveal } from '@/components/motion/MotionPrimitives'
import { cn } from '@/lib/utils'

const OrbitalStage3D = lazy(() =>
  import('@/components/scene/OrbitalStage3D').then((mod) => ({ default: mod.OrbitalStage3D })),
)

interface HeroOrbitSectionProps {
  onNavigate: (section: NavSection) => void
}

interface OrbitPanelConfig {
  id: 'identity' | 'skills' | 'career'
  index: number
  baseAngle: number
  label: string
  targetSection: Exclude<NavSection, 'home'>
}

const ORBIT_PANELS: OrbitPanelConfig[] = [
  {
    id: 'identity',
    index: 0,
    baseAngle: 0,
    label: 'Portrait',
    targetSection: 'about',
  },
  {
    id: 'skills',
    index: 1,
    baseAngle: (-2 * Math.PI) / 3,
    label: 'Skills',
    targetSection: 'skills',
  },
  {
    id: 'career',
    index: 2,
    baseAngle: (2 * Math.PI) / 3,
    label: 'Experience',
    targetSection: 'work',
  },
]

interface OrbitCardItemProps {
  panel: OrbitPanelConfig
  orbitProgress: MotionValue<number>
  radiusX: number
  radiusZ: number
  baseY: number
  liftY: number
  isMobile: boolean
  isFront: boolean
  onCardClick: (panel: OrbitPanelConfig, isFront: boolean) => void
  onLinkClick: (target: Exclude<NavSection, 'home'>) => void
}

function OrbitCardItem({
  panel,
  orbitProgress,
  radiusX,
  radiusZ,
  baseY,
  liftY,
  isMobile,
  isFront,
  onCardClick,
  onLinkClick,
}: OrbitCardItemProps) {
  const angle = useTransform(orbitProgress, (p) => panel.baseAngle + p * ((4 * Math.PI) / 3))

  const transform = useTransform(angle, (theta) => {
    const sinT = Math.sin(theta)
    const cosT = Math.cos(theta)
    const x = sinT * radiusX
    const z = cosT * radiusZ
    const y = baseY + (cosT - 1) * liftY
    const rotateY = -sinT * (isMobile ? 16 : 24)
    const depthScale = (isMobile ? 0.56 : 0.74) + ((cosT + 1) / 2) * (isMobile ? 0.41 : 0.26)

    return `perspective(1350px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${depthScale.toFixed(3)})`
  })

  const opacity = useTransform(angle, (theta) => {
    const cosT = Math.cos(theta)
    return (isMobile ? 0.16 : 0.44) + ((cosT + 1) / 2) * (isMobile ? 0.84 : 0.56)
  })

  const zIndex = useTransform(angle, (theta) => {
    const cosT = Math.cos(theta)
    if (cosT >= 0.42) return 35
    if (cosT >= -0.05) return 26
    return 12
  })

  return (
    <motion.div
      style={{
        transform,
        opacity,
        zIndex,
      }}
      className={cn(
        'pointer-events-auto absolute left-1/2 top-1/2 will-change-transform',
        isMobile
          ? '-ml-[min(43vw,155px)] -mt-[105px] w-[min(86vw,310px)]'
          : '-ml-[175px] -mt-[120px] w-[350px] lg:-ml-[205px] lg:w-[410px]',
      )}
    >
      <LiquidGlass
        lgRole={isFront ? 'focus' : undefined}
        variant={isFront ? 'regular' : 'clear'}
        profile="prominent"
        radius={24}
        refract={false}
        fallbackBlur={16}
        interactive
        role="button"
        tabIndex={0}
        aria-label={
          isFront
            ? `${panel.label} panel — click to explore`
            : `Rotate orbit to bring ${panel.label} forward`
        }
        onClick={() => onCardClick(panel, isFront)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onCardClick(panel, isFront)
          }
        }}
        className="cursor-pointer p-4 text-left sm:p-6"
      >
        {isFront && (
          <BorderBeam
            size={92}
            duration={8}
            colorFrom="oklch(53% 0.205 24 / 0.85)"
            colorTo="oklch(68% 0.185 46 / 0.65)"
          />
        )}

        {panel.id === 'identity' && (
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                <Icon3DSparkle className="size-3.5" />
                01 · Age {ANITA_PROFILE.age} · {ANITA_PROFILE.currentStatus}
              </span>
              <span className="flex size-8 items-center justify-center rounded-xl border border-[oklch(53%_0.205_24/0.22)] bg-[var(--primary-soft)]">
                <Icon3DFolio className="size-5" />
              </span>
            </div>

            <h1 className="font-[var(--font-display)] text-xl font-semibold leading-tight text-[var(--fg)] sm:text-[28px]">
              <WordReveal text={ANITA_PROFILE.fullName} />
            </h1>

            <p className="text-xs leading-relaxed text-[var(--fg-muted)] sm:text-[13.5px]">
              {ANITA_PROFILE.homeIntro}
            </p>

            <div className="mt-0.5 flex items-center justify-between border-t border-[var(--border)] pt-2.5 sm:pt-3">
              <span className="font-[var(--font-mono)] text-[10px] text-[var(--fg-dim)] sm:text-[11px]">
                Born {ANITA_PROFILE.dateOfBirth}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onLinkClick('about')
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--primary)] uppercase transition-colors hover:text-[var(--primary-up)] sm:text-xs"
              >
                <span>About &amp; Contact</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {panel.id === 'skills' && (
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.18em] text-[var(--orange)] uppercase">
                <Icon3DSparkle className="size-3.5" />
                02 · Core Competencies
              </span>
              <span className="flex size-8 items-center justify-center rounded-xl border border-[oklch(64%_0.185_46/0.24)] bg-[var(--orange-soft)]">
                <Icon3DPrismStack className="size-5" />
              </span>
            </div>

            <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--fg)] sm:text-2xl">
              Skills &amp; Disciplines
            </h2>

            <ul className="grid grid-cols-1 gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
              {SKILL_CATEGORIES.map((cat) => (
                <li
                  key={cat.id}
                  className="flex items-center justify-between border-b border-[var(--border-faint)] pb-1"
                >
                  <span className="font-semibold text-[var(--fg)]">{cat.title}</span>
                  <span className="font-[var(--font-mono)] text-[10px] text-[var(--primary)]">
                    {cat.skills.length} areas
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-0.5 flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onLinkClick('skills')
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--primary)] uppercase transition-colors hover:text-[var(--primary-up)] sm:text-xs"
              >
                <span>Explore Skills Constellation</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {panel.id === 'career' && (
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                <Icon3DSparkle className="size-3.5" />
                03 · Career &amp; Education
              </span>
              <span className="flex size-8 items-center justify-center rounded-xl border border-[oklch(53%_0.205_24/0.22)] bg-[var(--primary-soft)]">
                <Icon3DBriefcase className="size-5" />
              </span>
            </div>

            <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--fg)] sm:text-2xl">
              2004 — 2023 Journey
            </h2>

            <ul className="space-y-1.5 text-xs">
              {WORK_EXPERIENCE.slice(0, 3).map((job) => (
                <li
                  key={job.id}
                  className="flex items-baseline justify-between gap-2 border-b border-[var(--border-faint)] pb-1"
                >
                  <span className="truncate font-semibold text-[var(--fg)]">
                    {job.role}
                  </span>
                  <span className="shrink-0 font-[var(--font-mono)] text-[10px] text-[var(--orange)]">
                    {job.period}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-0.5 flex items-center justify-between">
              <span className="hidden font-[var(--font-mono)] text-[10px] text-[var(--fg-dim)] sm:inline">
                {EDUCATION_HISTORY[0].degree} · {EDUCATION_HISTORY[0].year}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onLinkClick('work')
                }}
                className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--primary)] uppercase transition-colors hover:text-[var(--primary-up)] sm:text-xs"
              >
                <span>Explore Timeline</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </LiquidGlass>
    </motion.div>
  )
}

export function HeroOrbitSection({ onNavigate }: HeroOrbitSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const prefersReduced = Boolean(useReducedMotion())
  const [activeOrbitIndex, setActiveOrbitIndex] = useState(0)
  const [hasScrolledOrbit, setHasScrolledOrbit] = useState(false)
  const [isHomeVisible, setIsHomeVisible] = useState(true)
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsHomeVisible(entry.isIntersecting),
      { threshold: 0.02 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (prefersReduced) return
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [prefersReduced])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 145,
    damping: 26,
    mass: 0.25,
  })

  const orbitProgress = useTransform(smoothProgress, [0, 0.86], [0, 1], { clamp: true })
  const portraitScale = useTransform(smoothProgress, [0, 0.85, 1], [1, 1.02, 0.96])
  const stageOpacity = useTransform(smoothProgress, [0.88, 1], [1, 0.82])

  useMotionValueEvent(orbitProgress, 'change', (latest) => {
    if (latest > 0.04 && !hasScrolledOrbit) {
      setHasScrolledOrbit(true)
    }
    if (latest < 0.25) {
      setActiveOrbitIndex((prev) => (prev === 0 ? prev : 0))
    } else if (latest < 0.75) {
      setActiveOrbitIndex((prev) => (prev === 1 ? prev : 1))
    } else {
      setActiveOrbitIndex((prev) => (prev === 2 ? prev : 2))
    }
  })

  // Unified responsive geometry across Mobile, Tablet, Laptop, and PC
  const isMobile = viewportWidth < 640
  const isSmallTablet = viewportWidth >= 640 && viewportWidth < 768
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024
  const isLaptop = viewportWidth >= 1024 && viewportWidth < 1280

  const radiusX = isMobile ? 84 : isSmallTablet ? 185 : isTablet ? 255 : isLaptop ? 325 : 405
  const radiusZ = isMobile ? 120 : isSmallTablet ? 160 : isTablet ? 195 : isLaptop ? 225 : 250
  const baseY = isMobile ? 108 : 104
  const liftY = isMobile ? 42 : 68

  const scrollToOrbitStop = (index: number) => {
    const el = containerRef.current
    if (!el) return
    const scrollableHeight = el.offsetHeight - window.innerHeight
    if (scrollableHeight <= 0) return
    const targetFraction = index === 0 ? 0 : index === 1 ? 0.43 : 0.86
    const targetY = el.offsetTop + scrollableHeight * targetFraction
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  const handleOrbitCardClick = (panel: OrbitPanelConfig, isFront: boolean) => {
    if (!isFront) {
      scrollToOrbitStop(panel.index)
    } else {
      onNavigate(panel.targetSection)
    }
  }

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="Home — Dandu Anita Raju"
      className="relative h-[250vh] w-full md:h-[270vh]"
    >
      {/* UNIFIED MOBILE + TABLET + LAPTOP + PC 360-DEGREE 3D SCROLL ORBIT */}
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <AbstractLightBackdrop variant="home" />

        <Suspense fallback={null}>
          <OrbitalStage3D
            orbitProgress={orbitProgress}
            pointerRef={pointerRef}
            reducedMotion={prefersReduced}
            isMobile={isMobile}
            active={isHomeVisible}
          />
        </Suspense>

        <motion.div
          style={{ opacity: prefersReduced ? 1 : stageOpacity }}
          className="relative z-20 flex h-full w-full flex-col items-center justify-center pt-12"
        >
          <div className="relative h-full w-full max-w-[1440px]">
            {/* Central Luminous Studio Halo behind Anita */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[37%] z-[5] -translate-x-1/2 -translate-y-1/2 sm:top-[41%]"
            >
              <div className="h-[310px] w-[310px] rounded-full bg-[radial-gradient(closest-side,oklch(100%_0_0/0.86)_0%,oklch(86%_0.09_30/0.38)_50%,oklch(90%_0.06_52/0.16)_76%,transparent_100%)] [.dark_&]:bg-[radial-gradient(closest-side,oklch(68%_0.15_32/0.34)_0%,oklch(55%_0.12_45/0.16)_52%,transparent_100%)] sm:h-[460px] sm:w-[460px] lg:h-[560px] lg:w-[560px]" />
              <div className="absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[oklch(100%_0_0/0.82)] [.dark_&]:border-[oklch(100%_0_0/0.2)] sm:h-[360px] sm:w-[360px] lg:h-[440px] lg:w-[440px]" />
            </div>

            {/* Central Isolated Portrait of Anita (z-20) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ scale: prefersReduced ? 1 : portraitScale }}
              className="pointer-events-none absolute left-1/2 top-[37%] z-[20] flex -translate-x-1/2 -translate-y-1/2 items-end justify-center select-none sm:top-[41%]"
            >
              <img
                src="/images/anita-portrait.png"
                alt="Portrait of Dandu Anita Raju"
                width={761}
                height={804}
                className="h-[42dvh] max-h-[360px] min-h-[250px] w-auto object-contain drop-shadow-[0_22px_40px_oklch(25%_0.06_25/0.24)] sm:h-[56dvh] sm:max-h-[520px] lg:h-[64dvh] lg:max-h-[590px]"
              />
            </motion.div>

            {/* Three True 3D Orbiting Liquid Glass Cards */}
            {ORBIT_PANELS.map((panel) => (
              <OrbitCardItem
                key={panel.id}
                panel={panel}
                orbitProgress={orbitProgress}
                radiusX={radiusX}
                radiusZ={radiusZ}
                baseY={baseY}
                liftY={liftY}
                isMobile={isMobile}
                isFront={activeOrbitIndex === panel.index}
                onCardClick={handleOrbitCardClick}
                onLinkClick={(target) => onNavigate(target)}
              />
            ))}
          </div>

          {/* Bottom Interactive Orbit Switcher + Scroll Cue */}
          <div className="pointer-events-auto absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-1.5">
            <LiquidGlass
              lgRole="rail"
              variant="tinted"
              profile="thin"
              radius={999}
              dispersion={0.01}
              strength={60}
              className="flex items-center gap-0.5 p-1 sm:gap-1 sm:p-1.5"
              role="tablist"
              aria-label="Orbit panel switcher"
            >
              {ORBIT_PANELS.map((panel) => {
                const isSelected = activeOrbitIndex === panel.index
                return (
                  <button
                    key={panel.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => scrollToOrbitStop(panel.index)}
                    className={cn(
                      'cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide transition-all duration-200 sm:px-4 sm:text-xs',
                      isSelected
                        ? 'border border-[oklch(53%_0.205_24/0.3)] bg-[linear-gradient(135deg,oklch(53%_0.205_24/0.16),oklch(64%_0.185_46/0.16))] text-[var(--fg)] shadow-sm'
                        : 'text-[var(--fg-muted)] hover:bg-[var(--primary-soft)] hover:text-[var(--fg)]',
                    )}
                  >
                    <span className="font-[var(--font-mono)] text-[10px] text-[var(--primary)]">
                      0{panel.index + 1}.
                    </span>{' '}
                    {panel.label}
                  </button>
                )
              })}
            </LiquidGlass>

            <motion.div
              animate={{
                opacity: hasScrolledOrbit ? 0 : 0.92,
                y: hasScrolledOrbit ? 4 : 0,
              }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none flex items-center gap-1.5 rounded-full bg-[var(--surface-up)] px-3 py-1 text-[10px] font-semibold tracking-wider text-[var(--fg)] uppercase shadow-sm sm:text-[11px]"
            >
              <span>Scroll to orbit</span>
              <ChevronDown className="size-3.5 animate-bounce text-[var(--primary)]" aria-hidden="true" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
