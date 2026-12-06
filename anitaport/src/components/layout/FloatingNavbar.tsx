import { motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Icon3DThemeOrb } from '@/components/icons/Icons3D'
import { LiquidGlass } from '@/components/ui/LiquidGlass'
import { cn } from '@/lib/utils'

export type NavSection = 'home' | 'skills' | 'work' | 'about'

export const NAV_ITEMS: Array<{ id: NavSection; label: string }> = [
  { id: 'home', label: 'HOME' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
]

interface FloatingNavbarProps {
  activeSection: NavSection
  onSelect: (section: NavSection) => void
  isDark: boolean
  onToggleTheme: () => void
}

export function FloatingNavbar({
  activeSection,
  onSelect,
  isDark,
  onToggleTheme,
}: FloatingNavbarProps) {
  const prefersReduced = useReducedMotion()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSelect = (section: NavSection) => {
    setMobileOpen(false)
    onSelect(section)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4 sm:top-5">
      <nav aria-label="Primary Portfolio Navigation" className="pointer-events-auto">
        {/* Desktop & Tablet floating Liquid Glass pill */}
        <LiquidGlass
          lgRole="dock"
          variant="clear"
          profile="soft"
          radius={999}
          dispersion={0.012}
          strength={65}
          interactive
          className="hidden items-center gap-1 px-2.5 py-1.5 sm:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex min-h-[42px] cursor-pointer items-center justify-center rounded-full px-5 py-2 text-xs font-semibold tracking-[0.18em] transition-colors duration-200',
                  isActive
                    ? 'text-[var(--fg)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 360, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full border border-[oklch(100%_0_0/0.85)] bg-[linear-gradient(135deg,oklch(100%_0_0/0.9),oklch(95%_0.04_32/0.82))] shadow-[0_4px_18px_oklch(53%_0.18_25/0.16),inset_0_1px_0_oklch(100%_0_0)] [.dark_&]:border-[oklch(100%_0_0/0.24)] [.dark_&]:bg-[linear-gradient(135deg,oklch(67%_0.195_25/0.28),oklch(75%_0.165_50/0.22))] [.dark_&]:shadow-[0_4px_18px_oklch(0%_0_0/0.35)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}

          <span
            aria-hidden="true"
            className="mx-1 h-5 w-px bg-[var(--border)]"
          />

          {/* Single 3D Eclipse Orb Icon for Light / Dark toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-transparent transition-all duration-200 hover:scale-105 hover:border-[var(--border)] hover:bg-[var(--primary-soft)]"
          >
            <Icon3DThemeOrb isDark={isDark} className="size-6" />
          </button>
        </LiquidGlass>

        {/* Mobile compact glass bar + single 3D dark-mode orb + expandable menu */}
        <div className="flex flex-col items-center gap-2 sm:hidden">
          <LiquidGlass
            lgRole="dock"
            variant="clear"
            profile="thin"
            radius={999}
            dispersion={0.01}
            strength={60}
            className="flex min-w-[270px] items-center justify-between gap-2 px-3.5 py-1"
          >
            <span className="pl-1 font-[var(--font-display)] text-sm font-semibold tracking-wide text-[var(--fg)]">
              Dandu Anita Raju
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={isDark}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--primary-soft)]"
              >
                <Icon3DThemeOrb isDark={isDark} className="size-5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full text-[var(--fg)] hover:bg-[var(--primary-soft)]"
              >
                {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </LiquidGlass>

          {mobileOpen && (
            <LiquidGlass
              variant="tinted"
              profile="soft"
              radius={24}
              refract={false}
              fallbackBlur={16}
              className="flex w-[270px] flex-col gap-1 p-2"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold tracking-[0.18em] transition-colors',
                      isActive
                        ? 'border border-[oklch(53%_0.205_24/0.28)] bg-[var(--primary-soft)] text-[var(--fg)]'
                        : 'text-[var(--fg-muted)] hover:bg-[var(--primary-soft)] hover:text-[var(--fg)]',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[var(--primary)]"
                      />
                    )}
                  </button>
                )
              })}
            </LiquidGlass>
          )}
        </div>
      </nav>
    </header>
  )
}
