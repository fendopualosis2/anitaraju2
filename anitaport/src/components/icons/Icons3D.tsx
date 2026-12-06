import { useId } from 'react'
import { cn } from '@/lib/utils'

interface Icon3DProps {
  className?: string
  isDark?: boolean
}

/**
 * Single unique 3D-sculpted celestial eclipse orb icon for Light / Dark toggle.
 * Stays the exact same icon silhouette in both modes; internal 3D illumination rotates smoothly.
 */
export function Icon3DThemeOrb({ className, isDark = false }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn('size-5 transition-transform duration-500 ease-out', isDark && 'rotate-180', className)}
    >
      <defs>
        <radialGradient id={`orb-body-${uid}`} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor={isDark ? '#ffd6a5' : '#fff5e6'} />
          <stop offset="45%" stopColor={isDark ? '#f28c4b' : '#f47b54'} />
          <stop offset="100%" stopColor={isDark ? '#7a1f28' : '#b8293d'} />
        </radialGradient>
        <linearGradient id={`orb-ring-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#f59e56" stopOpacity="0.45" />
        </linearGradient>
        <filter id={`orb-shadow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.6" floodColor="#7a1f28" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Tilted 3D glass orbital ring */}
      <ellipse
        cx="18"
        cy="18"
        rx="14"
        ry="5.5"
        transform="rotate(-24 18 18)"
        stroke={`url(#orb-ring-${uid})`}
        strokeWidth="1.6"
      />

      {/* Core 3D shaded sphere */}
      <circle cx="18" cy="18" r="9.2" fill={`url(#orb-body-${uid})`} filter={`url(#orb-shadow-${uid})`} />

      {/* Crescent shadow sculpt to give 3D phase depth while keeping same icon */}
      <path
        d="M21.2 9.4A9.2 9.2 0 0 1 21.2 26.6A6.8 9.2 0 0 0 21.2 9.4Z"
        fill={isDark ? '#1c0c12' : '#58101c'}
        fillOpacity={isDark ? '0.45' : '0.26'}
      />

      {/* Specular highlight glint */}
      <ellipse cx="14.2" cy="14" rx="2.8" ry="1.6" transform="rotate(-30 14.2 14)" fill="#ffffff" fillOpacity="0.72" />
    </svg>
  )
}

/** 3D Layered Glass Folio Icon (Portrait / Identity) */
export function Icon3DFolio({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`folio-back-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9f68" />
          <stop offset="100%" stopColor="#d93b48" />
        </linearGradient>
        <linearGradient id={`folio-front-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4eb" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#ffd3c4" stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <rect x="10" y="5" width="18" height="22" rx="4.5" transform="rotate(8 19 16)" fill={`url(#folio-back-${uid})`} />
      <rect
        x="7"
        y="7.5"
        width="18.5"
        height="22"
        rx="4.5"
        fill={`url(#folio-front-${uid})`}
        stroke="#ffffff"
        strokeWidth="1.2"
      />
      <circle cx="16.2" cy="14.5" r="3.1" fill="#d93b48" />
      <path d="M11.2 23.2c.6-2.5 2.5-3.8 5-3.8s4.4 1.3 5 3.8" stroke="#d93b48" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

/** 3D Stacked Isometric Glass Prisms (Skills & Disciplines) */
export function Icon3DPrismStack({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`prism-top-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd7a8" />
          <stop offset="100%" stopColor="#f07843" />
        </linearGradient>
        <linearGradient id={`prism-mid-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9f80" />
          <stop offset="100%" stopColor="#c93545" />
        </linearGradient>
      </defs>
      <path d="M18 29.5 6.5 23.2 18 17 29.5 23.2 18 29.5Z" fill="#9c2235" fillOpacity="0.45" />
      <path
        d="M18 23.8 6.5 17.5 18 11.2 29.5 17.5 18 23.8Z"
        fill={`url(#prism-mid-${uid})`}
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      <path
        d="M18 18 6.5 11.7 18 5.5 29.5 11.7 18 18Z"
        fill={`url(#prism-top-${uid})`}
        stroke="#ffffff"
        strokeWidth="1.2"
      />
    </svg>
  )
}

/** 3D Sculpted Beveled Briefcase (Work & Career) */
export function Icon3DBriefcase({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`case-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f37453" />
          <stop offset="100%" stopColor="#a82036" />
        </linearGradient>
        <linearGradient id={`case-lid-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc799" />
          <stop offset="100%" stopColor="#ef6c48" />
        </linearGradient>
      </defs>
      <path d="M13.5 10.5V8.8A2.3 2.3 0 0 1 15.8 6.5h4.4a2.3 2.3 0 0 1 2.3 2.3v1.7" stroke="#c93545" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="5.5" y="10.5" width="25" height="19" rx="5" fill={`url(#case-body-${uid})`} />
      <path d="M5.5 15.5a5 5 0 0 1 5-5h15a5 5 0 0 1 5 5v2.2c0 1.4-1.1 2.5-2.5 2.5H8c-1.4 0-2.5-1.1-2.5-2.5v-2.2Z" fill={`url(#case-lid-${uid})`} stroke="#fff5eb" strokeOpacity="0.65" strokeWidth="1" />
      <rect x="15.2" y="17.8" width="5.6" height="4.2" rx="1.4" fill="#fff7ed" />
    </svg>
  )
}

/** 3D Sculpted Academic Mortarboard & Sphere (Education) */
export function Icon3DEducation({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`cap-top-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffbc82" />
          <stop offset="100%" stopColor="#d93848" />
        </linearGradient>
      </defs>
      <path d="M9.5 17.5v6.2c0 2.4 3.8 4.6 8.5 4.6s8.5-2.2 8.5-4.6v-6.2" fill="#a82036" fillOpacity="0.88" />
      <path d="M18 7.2 4.5 14 18 20.8 31.5 14 18 7.2Z" fill={`url(#cap-top-${uid})`} stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M28.5 15.5v7.5" stroke="#f07843" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="28.5" cy="24.2" r="2" fill="#ffd29d" />
    </svg>
  )
}

/** 3D Sculpted Open Book & Beacon (Education & Teaching) */
export function Icon3DTeaching({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`book-l-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4eb" />
          <stop offset="100%" stopColor="#ffd1b8" />
        </linearGradient>
        <linearGradient id={`book-r-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9a73" />
          <stop offset="100%" stopColor="#d93848" />
        </linearGradient>
      </defs>
      <path d="M18 10.5C14.2 8 8.8 8.2 5.5 10.2v16.3c3.3-1.8 8.7-1.9 12.5.7V10.5Z" fill={`url(#book-l-${uid})`} stroke="#ffffff" strokeWidth="1.1" />
      <path d="M18 10.5c3.8-2.5 9.2-2.3 12.5-.3v16.3c-3.3-1.8-8.7-1.9-12.5.7V10.5Z" fill={`url(#book-r-${uid})`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.1" />
      <circle cx="18" cy="6.2" r="2.3" fill="#ff9e5e" />
    </svg>
  )
}

/** 3D Layered Glass Document Cube (Content & Analysis) */
export function Icon3DContent({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`doc-fg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe1bd" />
          <stop offset="100%" stopColor="#ee6d46" />
        </linearGradient>
      </defs>
      <rect x="11" y="5.5" width="17" height="21" rx="4" fill="#c93545" fillOpacity="0.4" />
      <rect x="7.5" y="9" width="18" height="21.5" rx="4.5" fill={`url(#doc-fg-${uid})`} stroke="#ffffff" strokeWidth="1.2" />
      <path d="M12 16h9M12 20.5h7M12 25h5" stroke="#fffaf5" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

/** 3D Faceted Couture Gem (Fashion & Merchandising) */
export function Icon3DFashion({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`gem-top-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd7b0" />
          <stop offset="100%" stopColor="#ef6c48" />
        </linearGradient>
        <linearGradient id={`gem-bot-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e84958" />
          <stop offset="100%" stopColor="#8c182c" />
        </linearGradient>
      </defs>
      <path d="M10.5 7.5h15l5.5 7.2L18 30 5 14.7l5.5-7.2Z" fill={`url(#gem-bot-${uid})`} />
      <path d="M10.5 7.5h15l5.5 7.2H5l5.5-7.2Z" fill={`url(#gem-top-${uid})`} stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1" />
      <path d="M13 14.7 18 30l5-15.3" stroke="#fff3e8" strokeOpacity="0.55" strokeWidth="1.1" />
    </svg>
  )
}

/** 3D Sculpted Glass Phone Capsule */
export function Icon3DPhone({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`ph-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffaf7a" />
          <stop offset="100%" stopColor="#c92d41" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="24" height="24" rx="8" fill={`url(#ph-${uid})`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" />
      <path
        d="M14.2 12.2c-.7 0-1.3.5-1.5 1.2-.4 1.8.3 4.4 2.8 6.9s5.1 3.2 6.9 2.8c.7-.2 1.2-.8 1.2-1.5v-1.7c0-.6-.4-1.1-1-1.2l-2.1-.4c-.5-.1-1 .1-1.3.5l-.6.7a9.4 9.4 0 0 1-3.1-3.1l.7-.6c.4-.3.6-.8.5-1.3l-.4-2.1c-.1-.6-.6-1-1.2-1h-.9Z"
        fill="#fffaf5"
      />
    </svg>
  )
}

/** 3D Beveled Envelope with Glowing Seal */
export function Icon3DMail({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cn('size-5', className)}>
      <defs>
        <linearGradient id={`mail-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd19e" />
          <stop offset="100%" stopColor="#eb6440" />
        </linearGradient>
      </defs>
      <rect x="5" y="8.5" width="26" height="19" rx="5" fill={`url(#mail-${uid})`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M7.5 11.5 18 19.5l10.5-8" stroke="#fffaf5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="19.5" r="2.6" fill="#b8233a" stroke="#fff7ed" strokeWidth="1" />
    </svg>
  )
}

/** 3D Luminous Crest Sparkle */
export function Icon3DSparkle({ className }: Icon3DProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn('size-4', className)}>
      <defs>
        <linearGradient id={`sp-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb77a" />
          <stop offset="100%" stopColor="#d93848" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5 14.4 9.6 21.5 12 14.4 14.4 12 21.5 9.6 14.4 2.5 12 9.6 9.6 12 2.5Z"
        fill={`url(#sp-${uid})`}
      />
    </svg>
  )
}
