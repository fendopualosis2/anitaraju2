import { cn } from '@/lib/utils'

interface AbstractLightBackdropProps {
  variant: 'home' | 'skills' | 'work' | 'about'
  className?: string
}

/**
 * Adaptive Light & Dark abstract backdrop: warm ivory-coral/apricot in Light mode,
 * deep obsidian-mahogany with glowing ember-red & molten-orange blooms in Dark mode.
 * Zero CSS filter:blur layers for crisp 60fps compositing.
 */
export function AbstractLightBackdrop({ variant, className }: AbstractLightBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {/* Light mode base gradient */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-500 dark:opacity-0',
          variant === 'home' &&
            'bg-[linear-gradient(155deg,oklch(98.8%_0.008_55)_0%,oklch(96.5%_0.022_42)_48%,oklch(95.2%_0.028_24)_100%)]',
          variant === 'skills' &&
            'bg-[linear-gradient(160deg,oklch(97.5%_0.014_48)_0%,oklch(95.8%_0.026_32)_52%,oklch(97.8%_0.012_58)_100%)]',
          variant === 'work' &&
            'bg-[linear-gradient(165deg,oklch(98%_0.01_58)_0%,oklch(95.5%_0.024_45)_50%,oklch(96.2%_0.025_22)_100%)]',
          variant === 'about' &&
            'bg-[linear-gradient(150deg,oklch(96.8%_0.022_28)_0%,oklch(98.2%_0.012_52)_48%,oklch(96%_0.026_46)_100%)]',
        )}
      />

      {/* Dark mode base gradient */}
      <div
        className={cn(
          'absolute inset-0 opacity-0 transition-opacity duration-500 [.dark_&]:opacity-100',
          variant === 'home' &&
            'bg-[linear-gradient(155deg,oklch(12%_0.026_20)_0%,oklch(14.5%_0.036_30)_50%,oklch(11%_0.022_18)_100%)]',
          variant === 'skills' &&
            'bg-[linear-gradient(160deg,oklch(12.5%_0.028_24)_0%,oklch(15%_0.038_36)_52%,oklch(11.5%_0.022_22)_100%)]',
          variant === 'work' &&
            'bg-[linear-gradient(165deg,oklch(11.5%_0.024_24)_0%,oklch(14.5%_0.034_40)_50%,oklch(12%_0.028_20)_100%)]',
          variant === 'about' &&
            'bg-[linear-gradient(150deg,oklch(13%_0.03_20)_0%,oklch(11.5%_0.022_26)_50%,oklch(14.5%_0.034_38)_100%)]',
        )}
      />

      {/* Red/Coral radial bloom */}
      <div
        className="animate-abstract-a absolute -left-[16%] -top-[16%] h-[78%] w-[68%] opacity-100 [.dark_&]:opacity-55"
        style={{
          background:
            'radial-gradient(closest-side, oklch(72% 0.16 23 / 0.36) 0%, oklch(80% 0.1 35 / 0.14) 56%, transparent 100%)',
        }}
      />

      {/* Tangerine/Apricot radial bloom */}
      <div
        className="animate-abstract-b absolute -right-[14%] top-[6%] h-[80%] w-[66%] opacity-100 [.dark_&]:opacity-55"
        style={{
          background:
            'radial-gradient(closest-side, oklch(78% 0.15 48 / 0.38) 0%, oklch(85% 0.09 56 / 0.14) 58%, transparent 100%)',
        }}
      />

      {/* Lower ambient warm glow */}
      <div
        className="absolute -bottom-[24%] left-[16%] h-[68%] w-[68%] opacity-100 [.dark_&]:opacity-45"
        style={{
          background:
            'radial-gradient(closest-side, oklch(76% 0.14 34 / 0.32) 0%, oklch(86% 0.08 54 / 0.1) 60%, transparent 100%)',
        }}
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full opacity-75 [.dark_&]:opacity-55"
      >
        <defs>
          <linearGradient id={`arc-ro-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(62% 0.20 24)" stopOpacity="0.28" />
            <stop offset="50%" stopColor="oklch(72% 0.18 46)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="oklch(78% 0.14 60)" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={`blob-ro-${variant}`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="oklch(68% 0.17 25)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="oklch(76% 0.15 50)" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {variant === 'home' && (
          <>
            <path
              d="M-120,620 C240,380 560,760 960,440 C1220,230 1400,260 1560,180"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.5"
            />
            <path
              d="M-80,260 C320,110 680,360 1080,140 C1280,30 1420,90 1540,40"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.1"
              strokeDasharray="6 8"
            />
            <circle cx="1180" cy="210" r="190" fill={`url(#blob-ro-${variant})`} />
            <circle cx="240" cy="680" r="230" fill={`url(#blob-ro-${variant})`} />
          </>
        )}

        {variant === 'skills' && (
          <>
            <circle
              cx="1200"
              cy="180"
              r="320"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.2"
            />
            <circle
              cx="220"
              cy="720"
              r="260"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.2"
              strokeDasharray="5 7"
            />
            <path
              d="M-60,480 Q420,260 880,540 T1520,380"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.4"
            />
          </>
        )}

        {variant === 'work' && (
          <>
            <path
              d="M120,-40 C380,260 180,540 540,780 C780,940 1120,680 1480,820"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.4"
            />
            <ellipse
              cx="1160"
              cy="520"
              rx="280"
              ry="160"
              transform="rotate(-18 1160 520)"
              fill={`url(#blob-ro-${variant})`}
            />
          </>
        )}

        {variant === 'about' && (
          <>
            <path
              d="M-80,180 C280,340 520,80 940,280 C1220,410 1380,220 1520,290"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.3"
            />
            <circle
              cx="260"
              cy="320"
              r="220"
              fill="none"
              stroke={`url(#arc-ro-${variant})`}
              strokeWidth="1.1"
            />
            <circle cx="1180" cy="680" r="240" fill={`url(#blob-ro-${variant})`} />
          </>
        )}
      </svg>
    </div>
  )
}
