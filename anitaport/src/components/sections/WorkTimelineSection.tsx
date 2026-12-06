import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Calendar, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { WORK_EXPERIENCE, type WorkEntry } from '@/data/anitaProfile'
import {
  Icon3DBriefcase,
  Icon3DContent,
  Icon3DFashion,
  Icon3DTeaching,
} from '@/components/icons/Icons3D'
import { AbstractLightBackdrop } from '@/components/scene/AbstractLightBackdrop'
import { BorderBeam, TiltCard } from '@/components/motion/MotionPrimitives'
import { LiquidGlass } from '@/components/ui/LiquidGlass'
import { cn } from '@/lib/utils'

function Domain3DIcon({ domain }: { domain: WorkEntry['domain'] }) {
  if (domain === 'education') return <Icon3DTeaching className="size-5" />
  if (domain === 'content') return <Icon3DContent className="size-5" />
  return <Icon3DFashion className="size-5" />
}

export function WorkTimelineSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  })

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  })

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative min-h-screen overflow-hidden py-24 sm:py-32"
    >
      <AbstractLightBackdrop variant="work" />

      <div className="relative z-10 mx-auto flex max-w-[1140px] flex-col gap-12 px-4 sm:px-8">
        {/* Editorial Section Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-3xl"
        >
          <LiquidGlass
            variant="tinted"
            profile="soft"
            radius={28}
            refract={false}
            className="p-6 text-left sm:p-9 md:text-center"
          >
            <div className="mb-2 inline-flex items-center gap-2 md:justify-center">
              <Icon3DBriefcase className="size-5" />
              <p className="font-[var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-[var(--primary)] uppercase">
                Work Experience · 2004 — 2023
              </p>
            </div>
            <h2
              id="work-heading"
              className="mt-1 font-[var(--font-display)] text-3xl font-bold leading-tight text-[var(--fg)] sm:text-4xl lg:text-[42px]"
            >
              A career spanning classrooms, content, and craft
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)] sm:text-[15.5px]">
              Presented in reverse chronological order across English teaching, remote CBSE
              educational content creation, content analysis, and fashion &amp; retail
              merchandising.
            </p>
          </LiquidGlass>
        </motion.div>

        {/* Interactive Milestone Selector Strip */}
        <div
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5"
          role="tablist"
          aria-label="Career Timeline Dates"
        >
          {WORK_EXPERIENCE.map((job, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={job.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIndex(idx)
                  document
                    .getElementById(`work-card-${job.id}`)
                    ?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' })
                }}
                className={cn(
                  'group relative flex min-h-[76px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 backdrop-blur-md',
                  isSelected
                    ? 'border-[var(--primary)] bg-[var(--surface-up)] shadow-[0_12px_30px_oklch(53%_0.205_24/0.14)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] hover:bg-[var(--surface-up)]',
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-[var(--font-mono)] text-xs font-semibold text-[var(--primary)]">
                    {job.period}
                  </span>
                  <span
                    className={cn(
                      'size-2.5 rounded-full transition-transform duration-300',
                      isSelected
                        ? 'scale-125 bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]'
                        : 'bg-[var(--border)] group-hover:bg-[var(--primary)]',
                    )}
                  />
                </div>
                <span className="mt-2 line-clamp-1 text-xs font-medium text-[var(--fg)]">
                  {job.organization}
                </span>
              </button>
            )
          })}
        </div>

        {/* Scroll-Driven Illuminated 3D Glass Timeline */}
        <div ref={timelineRef} className="relative py-4">
          <div
            className="absolute bottom-2 left-5 top-2 w-[2px] bg-[var(--border)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <motion.div
            style={{
              scaleY: prefersReduced ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute bottom-2 left-5 top-2 w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--orange)] to-[var(--primary)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10 md:gap-14">
            {WORK_EXPERIENCE.map((job, idx) => {
              const isLeftDesktop = idx % 2 === 0
              const isFocused = idx === activeIndex
              return (
                <div
                  key={job.id}
                  id={`work-card-${job.id}`}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12"
                >
                  {/* 3D Sculpted Timeline Medallion */}
                  <motion.button
                    type="button"
                    aria-label={`Highlight ${job.role} (${job.period})`}
                    onClick={() => setActiveIndex(idx)}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.75 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      'absolute left-5 top-7 z-20 flex size-11 -translate-x-1/2 cursor-pointer items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-up)] shadow-md backdrop-blur-md transition-transform md:left-1/2',
                      isFocused ? 'scale-115 ring-2 ring-[var(--primary)]' : 'hover:scale-105',
                    )}
                  >
                    <Domain3DIcon domain={job.domain} />
                  </motion.button>

                  <div
                    className={cn(
                      'pl-14 md:pl-0',
                      isLeftDesktop ? 'md:col-start-1 md:pr-8' : 'md:col-start-2 md:pl-8',
                    )}
                  >
                    <motion.div
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, y: 22, x: isLeftDesktop ? -16 : 16 }
                      }
                      whileInView={{ opacity: 1, y: 0, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <TiltCard maxTilt={3.5}>
                        <LiquidGlass
                          variant="regular"
                          profile="prominent"
                          radius={26}
                          refract={false}
                          fallbackBlur={14}
                          interactive
                          onClick={() => setActiveIndex(idx)}
                          className="cursor-pointer p-5 sm:p-7"
                        >
                          {isFocused && (
                            <BorderBeam
                              size={96}
                              duration={9}
                              colorFrom="oklch(53% 0.205 24 / 0.78)"
                              colorTo="oklch(64% 0.185 46 / 0.6)"
                            />
                          )}

                          <div className="flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[oklch(53%_0.205_24/0.25)] bg-[var(--primary-soft)] px-3 py-1 font-[var(--font-mono)] text-xs font-semibold text-[var(--primary-up)]">
                                <Calendar className="size-3.5" aria-hidden="true" />
                                {job.period}
                              </span>
                              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.16em] text-[var(--fg-dim)] uppercase">
                                0{idx + 1}
                              </span>
                            </div>

                            <div>
                              <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--fg)] sm:text-2xl">
                                {job.role}
                              </h3>
                              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--orange)]">
                                <MapPin className="size-4" aria-hidden="true" />
                                {job.organization}
                              </p>
                            </div>

                            <p className="border-t border-[var(--border-faint)] pt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                              {job.description}
                            </p>
                          </div>
                        </LiquidGlass>
                      </TiltCard>
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
