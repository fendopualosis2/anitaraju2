import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SKILL_CATEGORIES, type SkillCategory } from '@/data/anitaProfile'
import { Icon3DContent, Icon3DFashion, Icon3DTeaching } from '@/components/icons/Icons3D'
import { type NavSection } from '@/components/layout/FloatingNavbar'
import { AbstractLightBackdrop } from '@/components/scene/AbstractLightBackdrop'
import { BlurFade, TiltCard } from '@/components/motion/MotionPrimitives'
import { LiquidGlass } from '@/components/ui/LiquidGlass'
import { cn } from '@/lib/utils'

interface SkillsConstellationSectionProps {
  onNavigate: (section: NavSection) => void
}

interface ConstellationNode {
  id: string
  label: string
  categoryId: SkillCategory['id']
  categoryTitle: string
  x: number
  y: number
  isHub?: boolean
}

const HUB_COORDS: Record<SkillCategory['id'], { x: number; y: number }> = {
  education: { x: 24, y: 32 },
  content: { x: 74, y: 31 },
  fashion: { x: 50, y: 74 },
}

const LEAF_OFFSETS: Record<SkillCategory['id'], Array<{ dx: number; dy: number }>> = {
  education: [
    { dx: -11, dy: -16 },
    { dx: 12, dy: -16 },
    { dx: -12, dy: 13 },
    { dx: 11, dy: 14 },
  ],
  content: [
    { dx: -11, dy: -16 },
    { dx: 11, dy: -15 },
    { dx: 12, dy: 5 },
    { dx: -11, dy: 15 },
    { dx: 9, dy: 18 },
  ],
  fashion: [
    { dx: -24, dy: -8 },
    { dx: 24, dy: -8 },
    { dx: -19, dy: 15 },
    { dx: 0, dy: 18 },
    { dx: 19, dy: 15 },
  ],
}

const COMPACT_HUB_COORDS: Record<SkillCategory['id'], { x: number; y: number }> = {
  education: { x: 50, y: 17 },
  content: { x: 50, y: 42 },
  fashion: { x: 50, y: 71 },
}

const COMPACT_LEAF_COORDS: Record<SkillCategory['id'], Array<{ x: number; y: number }>> = {
  education: [
    { x: 27, y: 25 },
    { x: 73, y: 25 },
    { x: 27, y: 32 },
    { x: 73, y: 32 },
  ],
  content: [
    { x: 27, y: 50 },
    { x: 73, y: 50 },
    { x: 27, y: 57 },
    { x: 73, y: 57 },
    { x: 50, y: 63.5 },
  ],
  fashion: [
    { x: 27, y: 79 },
    { x: 73, y: 79 },
    { x: 27, y: 85.5 },
    { x: 73, y: 85.5 },
    { x: 50, y: 91 },
  ],
}

function Category3DIcon({ id }: { id: SkillCategory['id'] }) {
  if (id === 'education') return <Icon3DTeaching className="size-5" />
  if (id === 'content') return <Icon3DContent className="size-5" />
  return <Icon3DFashion className="size-5" />
}

export function SkillsConstellationSection({ onNavigate }: SkillsConstellationSectionProps) {
  const prefersReduced = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory['id'] | 'all'>('all')
  const [focusedSkill, setFocusedSkill] = useState<string>('English Teaching')
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 700 : false,
  )

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 700)
    onResize()
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { nodes, edges } = useMemo(() => {
    const builtNodes: ConstellationNode[] = []
    const builtEdges: Array<{
      from: ConstellationNode
      to: ConstellationNode
      categoryId: SkillCategory['id']
    }> = []

    const centerNode: ConstellationNode = {
      id: 'core-anita',
      label: 'Multidisciplinary Core',
      categoryId: 'education',
      categoryTitle: 'Core Synthesis',
      x: 50,
      y: isCompact ? 7.5 : 47,
      isHub: true,
    }
    builtNodes.push(centerNode)

    SKILL_CATEGORIES.forEach((cat) => {
      const hubPos = isCompact ? COMPACT_HUB_COORDS[cat.id] : HUB_COORDS[cat.id]
      const hubNode: ConstellationNode = {
        id: `hub-${cat.id}`,
        label: cat.title,
        categoryId: cat.id,
        categoryTitle: cat.subtitle,
        x: hubPos.x,
        y: hubPos.y,
        isHub: true,
      }
      builtNodes.push(hubNode)
      builtEdges.push({ from: centerNode, to: hubNode, categoryId: cat.id })

      cat.skills.forEach((skill, idx) => {
        const compactPos = COMPACT_LEAF_COORDS[cat.id][idx]
        const offset = LEAF_OFFSETS[cat.id][idx] ?? { dx: 0, dy: 0 }
        const leaf: ConstellationNode = {
          id: `${cat.id}-${skill}`,
          label: skill,
          categoryId: cat.id,
          categoryTitle: cat.title,
          x: isCompact ? (compactPos?.x ?? 50) : Math.max(14, Math.min(86, hubPos.x + offset.dx)),
          y: isCompact ? (compactPos?.y ?? 50) : Math.max(11, Math.min(90, hubPos.y + offset.dy)),
        }
        builtNodes.push(leaf)
        builtEdges.push({ from: hubNode, to: leaf, categoryId: cat.id })
      })
    })

    return { nodes: builtNodes, edges: builtEdges }
  }, [isCompact])

  const activeCategoryObj = SKILL_CATEGORIES.find(
    (c) => c.id === selectedCategory || c.skills.includes(focusedSkill),
  )

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative min-h-screen overflow-hidden py-24 sm:py-32"
    >
      <AbstractLightBackdrop variant="skills" />

      <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col gap-8 px-4 sm:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <LiquidGlass
            variant="tinted"
            profile="soft"
            radius={28}
            refract={false}
            className="flex flex-col justify-between gap-6 p-6 sm:p-9 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="font-[var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-[var(--primary)] uppercase">
                Skills &amp; Disciplines
              </p>
              <h2
                id="skills-heading"
                className="mt-2 font-[var(--font-display)] text-3xl font-bold leading-tight text-[var(--fg)] sm:text-4xl lg:text-[42px]"
              >
                An interconnected constellation of craft
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-muted)] sm:text-[15.5px]">
                Competencies cultivated across English classroom instruction, CBSE syllabus
                content creation, content analysis, and fashion &amp; retail merchandising.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-[linear-gradient(135deg,var(--primary),var(--orange))] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-md transition-transform hover:-translate-y-0.5 lg:self-end"
            >
              <span>View Career Timeline</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </LiquidGlass>
        </motion.div>

        {/* Pillar Filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skill domains">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'min-h-[40px] cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors',
              selectedCategory === 'all'
                ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary-up)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
            )}
          >
            All Pillars
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id)
                setFocusedSkill(cat.skills[0])
              }}
              className={cn(
                'min-h-[40px] cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors',
                selectedCategory === cat.id
                  ? 'border-[var(--orange)] bg-[var(--orange-soft)] text-[var(--fg)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Radial 3D Constellation Visualization — Responsive across Mobile, Tablet, Laptop & PC */}
        <BlurFade>
          <div
            className="relative h-[680px] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[radial-gradient(ellipse_at_50%_46%,oklch(99%_0.015_45/0.86),oklch(95%_0.025_28/0.74))] shadow-[0_18px_48px_oklch(35%_0.06_28/0.1)] backdrop-blur-xl [.dark_&]:bg-[radial-gradient(ellipse_at_50%_46%,oklch(20%_0.035_28/0.86),oklch(12%_0.024_22/0.88))] sm:h-[640px] md:h-[490px]"
            style={{ perspective: '1000px' }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full"
            >
              <circle
                cx="50"
                cy={isCompact ? 48 : 47}
                r="18"
                fill="none"
                stroke="oklch(58% 0.19 24 / 0.2)"
                strokeWidth="0.22"
                strokeDasharray="1.2 1.2"
              />
              <circle
                cx="50"
                cy={isCompact ? 48 : 47}
                r="34"
                fill="none"
                stroke="oklch(68% 0.18 46 / 0.22)"
                strokeWidth="0.22"
              />
              <circle
                cx="50"
                cy={isCompact ? 48 : 47}
                r="45"
                fill="none"
                stroke="oklch(58% 0.19 24 / 0.14)"
                strokeWidth="0.18"
              />

              {edges.map((edge, idx) => {
                const highlighted =
                  selectedCategory === 'all' || selectedCategory === edge.categoryId
                const isSkillActive =
                  edge.to.label === focusedSkill || edge.from.label === focusedSkill
                return (
                  <motion.line
                    key={`${edge.from.id}-${edge.to.id}`}
                    x1={edge.from.x}
                    y1={edge.from.y}
                    x2={edge.to.x}
                    y2={edge.to.y}
                    stroke={
                      isSkillActive
                        ? 'var(--primary)'
                        : highlighted
                          ? 'var(--fg-dim)'
                          : 'var(--border)'
                    }
                    strokeOpacity={isSkillActive ? 0.9 : highlighted ? 0.42 : 0.16}
                    strokeWidth={isSkillActive ? 0.38 : 0.22}
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.025 }}
                  />
                )
              })}
            </svg>

            {nodes.map((node, i) => {
              const isCenter = node.id === 'core-anita'
              const isCategoryHub = node.isHub && !isCenter
              const isDimmed =
                !isCenter &&
                selectedCategory !== 'all' &&
                node.categoryId !== selectedCategory
              const isFocused = !node.isHub && focusedSkill === node.label

              if (isCenter) {
                return (
                  <div
                    key={node.id}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex size-16 flex-col items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-up)] text-center shadow-[0_14px_34px_oklch(53%_0.18_25/0.18)] backdrop-blur-md sm:size-24">
                      <span className="font-[var(--font-mono)] text-[8px] font-semibold tracking-widest text-[var(--primary)] uppercase sm:text-[9px]">
                        3 Pillars
                      </span>
                      <span className="font-[var(--font-display)] text-xs font-bold text-[var(--fg)] sm:text-base">
                        Anita
                      </span>
                    </div>
                  </div>
                )
              }

              if (isCategoryHub) {
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() =>
                      setSelectedCategory((prev) =>
                        prev === node.categoryId ? 'all' : node.categoryId,
                      )
                    }
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
                    transition={{
                      duration: 4 + i * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={cn(
                      'absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-2xl border px-2.5 py-1.5 backdrop-blur-md transition-all duration-300 sm:px-3.5 sm:py-2',
                      isDimmed ? 'scale-95 opacity-35' : 'opacity-100',
                      selectedCategory === node.categoryId
                        ? 'border-[var(--primary)] bg-[var(--surface-up)] shadow-[0_12px_30px_oklch(53%_0.205_24/0.18)]'
                        : 'border-[var(--border)] bg-[var(--surface)] shadow-md hover:border-[var(--primary)]',
                    )}
                  >
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Category3DIcon id={node.categoryId} />
                      <span className="whitespace-nowrap text-[10px] font-semibold tracking-wide text-[var(--fg)] sm:text-xs">
                        {node.label}
                      </span>
                    </div>
                  </motion.button>
                )
              }

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onClick={() => setFocusedSkill(node.label)}
                  onMouseEnter={() => setFocusedSkill(node.label)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  whileHover={prefersReduced ? undefined : { scale: 1.07, y: -2 }}
                  className={cn(
                    'absolute min-h-[28px] -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md transition-all duration-200 sm:min-h-[34px] sm:px-3.5 sm:py-1.5 sm:text-xs',
                    isDimmed ? 'scale-90 opacity-30' : 'opacity-100',
                    isFocused
                      ? 'z-20 border-[var(--primary)] bg-[var(--surface-up)] text-[var(--primary)] shadow-[0_10px_26px_oklch(53%_0.205_24/0.2)]'
                      : 'z-10 border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] shadow-sm hover:border-[var(--primary)] hover:text-[var(--fg)]',
                  )}
                >
                  {node.label}
                </motion.button>
              )
            })}

            {activeCategoryObj && (
              <div className="pointer-events-none absolute inset-x-4 bottom-2.5 flex justify-center sm:bottom-3">
                <div className="rounded-full border border-[var(--border)] bg-[var(--surface-up)] px-3.5 py-1 text-[11px] text-[var(--fg-muted)] shadow-sm backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-xs">
                  <span className="font-semibold text-[var(--primary)]">{focusedSkill}</span>
                  <span className="mx-2 text-[var(--fg-dim)]">·</span>
                  <span>{activeCategoryObj.title}</span>
                </div>
              </div>
            )}
          </div>
        </BlurFade>

        {/* Pillar Cards Breakdown */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isHighlighted =
              selectedCategory === 'all' || selectedCategory === category.id
            return (
              <BlurFade key={category.id} delay={idx * 0.06}>
                <TiltCard maxTilt={4}>
                  <LiquidGlass
                    variant="regular"
                    profile="standard"
                    radius={24}
                    refract={false}
                    fallbackBlur={14}
                    interactive
                    className={cn(
                      'p-6 transition-opacity duration-300',
                      isHighlighted ? 'opacity-100' : 'opacity-45',
                    )}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--primary-soft)]">
                          <Category3DIcon id={category.id} />
                        </div>
                        <div>
                          <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--fg)]">
                            {category.title}
                          </h3>
                          <p className="text-xs text-[var(--fg-muted)]">{category.subtitle}</p>
                        </div>
                      </div>

                      <ul className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => {
                          const active = focusedSkill === skill
                          return (
                            <li key={skill}>
                              <button
                                type="button"
                                onClick={() => setFocusedSkill(skill)}
                                className={cn(
                                  'min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                                  active
                                    ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary-up)]'
                                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
                                )}
                              >
                                {skill}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </LiquidGlass>
                </TiltCard>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
