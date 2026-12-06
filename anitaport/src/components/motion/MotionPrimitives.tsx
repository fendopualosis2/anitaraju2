import { motion, useReducedMotion, type Transition } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BlurFadeProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  yOffset?: number
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.38,
  yOffset = 12,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        delay,
        duration,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface WordRevealProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
}

export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.04,
}: WordRevealProps) {
  const prefersReduced = useReducedMotion()
  const words = text.split(' ')

  if (prefersReduced) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={cn('inline-flex flex-wrap', className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: delay + idx * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  )
}

interface BorderBeamProps {
  className?: string
  size?: number
  duration?: number
  delay?: number
  colorFrom?: string
  colorTo?: string
  transition?: Transition
}

export function BorderBeam({
  className,
  size = 84,
  duration = 8,
  delay = 0,
  colorFrom = 'oklch(53% 0.205 24 / 0.8)',
  colorTo = 'oklch(64% 0.185 46 / 0.55)',
  transition,
}: BorderBeamProps) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
    >
      <motion.div
        className={cn('absolute aspect-square', className)}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
        }}
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay: -delay,
          ...transition,
        }}
      />
    </div>
  )
}

/**
 * Zero-rerender pointer-reactive 3D tilt wrapper (direct DOM transform via ref).
 */
interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export function TiltCard({ children, className, maxTilt = 4 }: TiltCardProps) {
  const prefersReduced = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number>(0)

  if (prefersReduced || maxTilt === 0) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={ref}
      className={cn(
        'transition-transform duration-200 ease-out will-change-transform',
        className,
      )}
      style={{ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)' }}
      onPointerMove={(e) => {
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width - 0.5
        const py = (e.clientY - rect.top) / rect.height - 0.5
        const rx = (-py * maxTilt * 2).toFixed(2)
        const ry = (px * maxTilt * 2).toFixed(2)
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = window.requestAnimationFrame(() => {
          if (ref.current) {
            ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`
          }
        })
      }}
      onPointerLeave={() => {
        window.cancelAnimationFrame(rafRef.current)
        if (ref.current) {
          ref.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
        }
      }}
    >
      {children}
    </div>
  )
}
