import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useRef, useState } from 'react'
import { ANITA_PROFILE, EDUCATION_HISTORY } from '@/data/anitaProfile'
import { Icon3DEducation, Icon3DMail, Icon3DPhone } from '@/components/icons/Icons3D'
import { NAV_ITEMS, type NavSection } from '@/components/layout/FloatingNavbar'
import { AbstractLightBackdrop } from '@/components/scene/AbstractLightBackdrop'
import { BlurFade, TiltCard, WordReveal } from '@/components/motion/MotionPrimitives'
import { LiquidGlass } from '@/components/ui/LiquidGlass'

interface AboutEditorialSectionProps {
  onNavigate: (section: NavSection) => void
}

export function AboutEditorialSection({ onNavigate }: AboutEditorialSectionProps) {
  const watermarkRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number>(0)
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null)

  const handleCopy = async (field: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev))
      }, 1800)
    } catch {
      // Clipboard API unavailable; link action remains functional
    }
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * -22
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = window.requestAnimationFrame(() => {
          if (watermarkRef.current) {
            watermarkRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
          }
        })
      }}
      onPointerLeave={() => {
        window.cancelAnimationFrame(rafRef.current)
        if (watermarkRef.current) {
          watermarkRef.current.style.transform = 'translate3d(0px, 0px, 0)'
        }
      }}
      className="relative min-h-screen overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-32"
    >
      <AbstractLightBackdrop variant="about" />

      {/* Oversized Editorial Background Typography */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-16 select-none font-[var(--font-display)] text-[clamp(5.5rem,20vw,16rem)] font-bold leading-none tracking-tighter text-[oklch(53%_0.205_24/0.075)] [.dark_&]:text-[oklch(75%_0.165_50/0.08)] transition-transform duration-300 ease-out will-change-transform"
      >
        ANITA
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1160px] flex-col gap-10 px-4 sm:px-8">
        {/* Asymmetric Luxury Editorial Spread */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.32fr] lg:gap-12">
          <BlurFade className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[var(--primary)]" aria-hidden="true" />
                <span className="font-[var(--font-mono)] text-[11px] font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Editorial Profile
                </span>
              </div>

              <h2
                id="about-heading"
                className="font-[var(--font-editorial)] text-4xl font-semibold leading-[1.06] text-[var(--fg)] sm:text-5xl"
              >
                <WordReveal text={ANITA_PROFILE.fullName} />
              </h2>

              <div className="grid grid-cols-2 gap-4 border-y border-[var(--border)] py-4">
                <div>
                  <p className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[var(--fg-dim)] uppercase">
                    Date of Birth
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--fg)]">
                    {ANITA_PROFILE.dateOfBirth}
                  </p>
                </div>
                <div>
                  <p className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[var(--fg-dim)] uppercase">
                    Age · Status
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--fg)]">
                    {ANITA_PROFILE.age} · {ANITA_PROFILE.currentStatus}
                  </p>
                </div>
              </div>
            </div>

            <LiquidGlass
              variant="regular"
              profile="standard"
              radius={24}
              refract={false}
              fallbackBlur={14}
              className="flex items-center gap-5 p-4"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_30%,oklch(94%_0.05_32),oklch(98%_0.01_55))] [.dark_&]:bg-[radial-gradient(circle_at_50%_30%,oklch(28%_0.06_32),oklch(16%_0.03_24))]">
                <img
                  src="/images/anita-portrait.png"
                  alt="Dandu Anita Raju"
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.2em] text-[var(--primary)] uppercase">
                  Current Status
                </span>
                <p className="font-[var(--font-editorial)] text-2xl font-medium italic text-[var(--fg)]">
                  {ANITA_PROFILE.currentStatus}
                </p>
              </div>
            </LiquidGlass>
          </BlurFade>

          <div className="flex flex-col gap-7">
            <BlurFade delay={0.08}>
              <LiquidGlass
                variant="tinted"
                profile="soft"
                radius={28}
                refract={false}
                className="p-6 sm:p-9"
              >
                <p className="font-[var(--font-editorial)] text-xl leading-[1.65] text-[var(--fg)] sm:text-2xl">
                  {ANITA_PROFILE.aboutBio}
                </p>
              </LiquidGlass>
            </BlurFade>

            {/* Education Plinths */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                <span className="font-[var(--font-mono)] text-[11px] font-semibold tracking-[0.22em] text-[var(--primary)] uppercase">
                  Education
                </span>
                <span className="font-[var(--font-mono)] text-[11px] text-[var(--fg-dim)]">
                  2003 — 2005
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {EDUCATION_HISTORY.map((edu, idx) => (
                  <BlurFade key={edu.id} delay={0.14 + idx * 0.06}>
                    <TiltCard maxTilt={4}>
                      <LiquidGlass
                        variant="regular"
                        profile="standard"
                        radius={22}
                        refract={false}
                        fallbackBlur={14}
                        interactive
                        className="p-5"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <div className="flex size-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--primary-soft)]">
                              <Icon3DEducation className="size-5" />
                            </div>
                            <span className="font-[var(--font-mono)] text-xs font-semibold text-[var(--orange)]">
                              {edu.year}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--fg)]">
                              {edu.degree}
                            </h3>
                            <p className="mt-1 text-sm text-[var(--fg-muted)]">
                              {edu.institution}
                            </p>
                          </div>
                        </div>
                      </LiquidGlass>
                    </TiltCard>
                  </BlurFade>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information Strip */}
        <BlurFade delay={0.12}>
          <LiquidGlass
            variant="tinted"
            profile="soft"
            radius={28}
            refract={false}
            fallbackBlur={16}
            className="p-6 sm:p-9"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <p className="font-[var(--font-mono)] text-[11px] font-semibold tracking-[0.22em] text-[var(--primary)] uppercase">
                  Contact
                </p>
                <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-semibold text-[var(--fg)] sm:text-3xl">
                  Get in Touch
                </h3>
              </div>

              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-2xl">
                <TiltCard maxTilt={3.5}>
                  <LiquidGlass
                    variant="regular"
                    profile="standard"
                    radius={20}
                    refract={false}
                    fallbackBlur={14}
                    interactive
                    className="flex flex-col justify-between gap-4 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--primary-soft)]">
                        <Icon3DPhone className="size-6" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopy('phone', ANITA_PROFILE.phoneDisplay)}
                          aria-label="Copy phone number"
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--fg)]"
                        >
                          {copiedField === 'phone' ? (
                            <>
                              <Check className="size-3 text-[var(--primary)]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <a
                          href={ANITA_PROFILE.phoneHref}
                          aria-label={`Call ${ANITA_PROFILE.fullName} at ${ANITA_PROFILE.phoneDisplay}`}
                          className="flex size-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                    <div>
                      <p className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[var(--fg-dim)] uppercase">
                        Phone
                      </p>
                      <a
                        href={ANITA_PROFILE.phoneHref}
                        className="mt-1 block text-base font-semibold tracking-tight text-[var(--fg)] tabular-nums transition-colors hover:text-[var(--primary)]"
                      >
                        {ANITA_PROFILE.phoneDisplay}
                      </a>
                    </div>
                  </LiquidGlass>
                </TiltCard>

                <TiltCard maxTilt={3.5}>
                  <LiquidGlass
                    variant="regular"
                    profile="standard"
                    radius={20}
                    refract={false}
                    fallbackBlur={14}
                    interactive
                    className="flex flex-col justify-between gap-4 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--orange-soft)]">
                        <Icon3DMail className="size-6" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopy('email', ANITA_PROFILE.email)}
                          aria-label="Copy email address"
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--fg)]"
                        >
                          {copiedField === 'email' ? (
                            <>
                              <Check className="size-3 text-[var(--primary)]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <a
                          href={ANITA_PROFILE.emailHref}
                          aria-label={`Email ${ANITA_PROFILE.fullName} at ${ANITA_PROFILE.email}`}
                          className="flex size-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                    <div>
                      <p className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[var(--fg-dim)] uppercase">
                        Email
                      </p>
                      <a
                        href={ANITA_PROFILE.emailHref}
                        className="mt-1 block break-all text-sm font-semibold text-[var(--fg)] transition-colors hover:text-[var(--primary)] sm:text-[15px]"
                      >
                        {ANITA_PROFILE.email}
                      </a>
                    </div>
                  </LiquidGlass>
                </TiltCard>
              </div>
            </div>
          </LiquidGlass>
        </BlurFade>

        {/* Clean Editorial Footer */}
        <footer className="mt-4 flex flex-col items-center justify-between gap-5 border-t border-[var(--border)] pt-8 text-xs text-[var(--fg-muted)] sm:flex-row">
          <p className="font-semibold text-[var(--fg)]">{ANITA_PROFILE.fullName}</p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(item.id)
                }}
                className="font-medium transition-colors hover:text-[var(--primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--primary)] transition-opacity hover:opacity-80"
          >
            <span>Back to Orbit</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </section>
  )
}
