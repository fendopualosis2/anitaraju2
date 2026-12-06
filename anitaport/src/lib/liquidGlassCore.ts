/**
 * Inverse-lens SDF displacement engine adapted from the Liquid Glass Design skill
 * (liquid-glass-core.js + displacementMap.js).
 * Generates cached 2x-supersampled PNG displacement maps and measures exact
 * feDisplacementMap scale values so borders refract like curved optical glass
 * while interiors stay crystal-sharp.
 */

export type LiquidGlassProfile = 'standard' | 'soft' | 'prominent' | 'thin'

export interface LiquidGlassMapOptions {
  width?: number
  height?: number
  radius?: number
  magnify?: number
  bend?: number
  spread?: number
  bezelRatio?: number
  profile?: LiquidGlassProfile
  supersample?: number
}

export const DEFAULT_SUPERSAMPLE = 2

const mapCache = new Map<string, { url: string; scale: number; key: string }>()
let cachedSupportResult: boolean | null = null

export function clamp(value: number, min: number, max: number): number {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return min
  return Math.max(min, Math.min(max, numeric))
}

export function smoothStep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0 || 1), 0, 1)
  return t * t * (3 - 2 * t)
}

export function roundedRectSdf(
  px: number,
  py: number,
  width: number,
  height: number,
  radius: number,
): number {
  const cx = px - width / 2
  const cy = py - height / 2
  const hx = Math.max(0, width / 2 - radius)
  const hy = Math.max(0, height / 2 - radius)
  const qx = Math.abs(cx) - hx
  const qy = Math.abs(cy) - hy
  const inner = Math.min(Math.max(qx, qy), 0)
  const outer = Math.hypot(Math.max(qx, 0), Math.max(qy, 0))
  return inner + outer - radius
}

export function profileCurve(value: number, profile: LiquidGlassProfile = 'standard'): number {
  const eased = smoothStep(0, 1, value)
  switch (profile) {
    case 'soft':
      return eased * 0.78
    case 'prominent':
      return Math.pow(eased, 0.72)
    case 'thin':
      return Math.pow(eased, 1.45)
    default:
      return eased
  }
}

export function createLiquidGlassDisplacementMap(options: LiquidGlassMapOptions = {}) {
  if (typeof document === 'undefined') {
    return { url: '', scale: 0, key: '' }
  }

  const width = Math.max(24, Math.round(clamp(options.width ?? 400, 24, 4096)))
  const height = Math.max(24, Math.round(clamp(options.height ?? 96, 24, 4096)))
  const radius = Math.round(
    clamp(options.radius ?? Math.min(width, height) / 2, 0, Math.min(width, height) / 2),
  )
  const magnify = clamp(options.magnify ?? 1.05, 0.2, 2)
  const bend = clamp(options.bend ?? 0.06, 0, 0.3)
  const spread = clamp(options.spread ?? 0.58, 0.4, 1)
  const bezelRatio = clamp(options.bezelRatio ?? 0.62, 0.2, 1)
  const profile: LiquidGlassProfile = options.profile ?? 'standard'
  const supersample = clamp(options.supersample ?? DEFAULT_SUPERSAMPLE, 1, 3)

  const w = Math.max(120, Math.round(width * supersample))
  const h = Math.max(64, Math.round(height * supersample))
  const r = Math.max(4, Math.round(radius * supersample))

  const key = `${w}x${h}:${r}:${magnify}:${bend}:${spread}:${bezelRatio}:${profile}:${supersample}`
  const existing = mapCache.get(key)
  if (existing) return existing

  const shortSide = Math.min(w, h)
  const bezel = clamp(shortSide * 0.5 * bezelRatio, 10, 220)
  const cx = w / 2
  const cy = h / 2
  const raw = new Float32Array(w * h * 2)
  let maxDisplacement = 0

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const px = x + 0.5
      const py = y + 0.5
      const d = roundedRectSdf(px, py, w, h, r)
      let dx = 0
      let dy = 0

      if (d > -bezel) {
        const pull = smoothStep(-bezel, 0, Math.min(d, 0))
        const shaped = profileCurve(pull, profile)
        const ox = (px - cx) / (w / 2)
        const oy = (py - cy) / (h / 2)
        dx = -ox * shaped * magnify * bezel
        dy = -oy * shaped * magnify * bezel
        dx += Math.sin((px / w - 0.5) * Math.PI) * bend * bezel * shaped
        dy += Math.sin((py / h - 0.5) * Math.PI) * bend * bezel * shaped
      }

      const index = (y * w + x) * 2
      raw[index] = dx
      raw[index + 1] = dy
      maxDisplacement = Math.max(maxDisplacement, Math.abs(dx), Math.abs(dy))
    }
  }

  const range = Math.max(1, maxDisplacement * spread)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: false })
  if (!ctx) return { url: '', scale: 0, key: '' }

  const image = ctx.createImageData(w, h)
  const data = image.data
  let rawIndex = 0

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = raw[rawIndex]
      const dy = raw[rawIndex + 1]
      rawIndex += 2
      const edgeDistance = Math.min(x, y, w - x - 1, h - y - 1)
      const edgeFactor = smoothStep(0, 3, edgeDistance)
      const pixel = (y * w + x) * 4
      data[pixel] = Math.round(clamp((dx * edgeFactor) / range * 0.5 + 0.5, 0, 1) * 255)
      data[pixel + 1] = Math.round(clamp((dy * edgeFactor) / range * 0.5 + 0.5, 0, 1) * 255)
      data[pixel + 2] = 0
      data[pixel + 3] = 255
    }
  }

  ctx.putImageData(image, 0, 0)
  const result = {
    url: canvas.toDataURL('image/png'),
    scale: (range * 2) / supersample,
    key,
  }
  mapCache.set(key, result)
  return result
}

export function supportsLiquidGlassSvgFilter(): boolean {
  if (cachedSupportResult !== null) return cachedSupportResult
  if (typeof window === 'undefined' || typeof CSS === 'undefined') {
    return false
  }
  const ua = navigator.userAgent || ''
  const isFirefox = /Firefox\//i.test(ua)
  const isSafari = /Safari\//i.test(ua) && !/Chrome|Chromium|Edg|OPR|CriOS|FxiOS/i.test(ua)
  if (isFirefox || isSafari) {
    cachedSupportResult = false
    return false
  }
  const supportsSyntax =
    CSS.supports('backdrop-filter', 'url(#lg-probe)') ||
    CSS.supports('-webkit-backdrop-filter', 'url(#lg-probe)')
  const isChromium = 'chrome' in window || 'userAgentData' in navigator
  cachedSupportResult = supportsSyntax && isChromium
  return cachedSupportResult
}
