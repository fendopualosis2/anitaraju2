import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  createLiquidGlassDisplacementMap,
  supportsLiquidGlassSvgFilter,
  type LiquidGlassProfile,
} from '@/lib/liquidGlassCore'
import { cn } from '@/lib/utils'
import '@/styles/liquid-glass.css'

const XLINK_NS = 'http://www.w3.org/1999/xlink'

export interface LiquidGlassProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'regular' | 'clear' | 'tinted'
  radius?: number
  profile?: LiquidGlassProfile
  strength?: number
  magnify?: number
  dispersion?: number
  blur?: number
  fallbackBlur?: number
  glare?: number
  elasticity?: number
  interactive?: boolean
  refract?: boolean
  lgRole?: 'stage' | 'focus' | 'dock' | 'rail'
}

export const LiquidGlass = forwardRef<HTMLDivElement, LiquidGlassProps>(
  function LiquidGlass(
    {
      children,
      className,
      variant = 'regular',
      radius = 24,
      profile = 'standard',
      strength = 95,
      magnify = 1.05,
      dispersion = 0.022,
      blur = 0.25,
      fallbackBlur = 14,
      glare = 0.48,
      elasticity = 0.14,
      interactive = false,
      refract = true,
      lgRole,
      style,
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    forwardedRef,
  ) {
    const rawId = useId()
    const filterId = useMemo(
      () => `lg-filter-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`,
      [rawId],
    )
    const surfaceRef = useRef<HTMLDivElement | null>(null)
    const mapRef = useRef<SVGFEImageElement | null>(null)
    const dispRefs = useRef<Array<SVGFEDisplacementMapElement | null>>([])
    const cacheRef = useRef<{ key: string; scale: number }>({ key: '', scale: 0 })
    const rectRef = useRef<DOMRect | null>(null)
    const [svgFilterOk, setSvgFilterOk] = useState(false)
    const [mapReady, setMapReady] = useState(false)

    useImperativeHandle(forwardedRef, () => surfaceRef.current as HTMLDivElement, [])

    useEffect(() => {
      if (!refract) {
        setSvgFilterOk(false)
        return
      }
      setSvgFilterOk(supportsLiquidGlassSvgFilter())
    }, [refract])

    useEffect(() => {
      if (!svgFilterOk || !surfaceRef.current || !mapRef.current) {
        setMapReady(false)
        return
      }

      const applyScale = (scale: number) => {
        dispRefs.current.forEach((node, idx) => {
          if (!node) return
          const mul = dispersion > 0 ? [1 + dispersion, 1, 1 - dispersion][idx] : 1
          node.setAttribute('scale', (-(scale * (strength / 100) * mul)).toFixed(2))
        })
      }

      const updateMap = () => {
        const el = surfaceRef.current
        const mapNode = mapRef.current
        if (!el || !mapNode) return
        const rect = el.getBoundingClientRect()
        if (rect.width < 12 || rect.height < 12) return

        const computedRadius = Number.parseFloat(getComputedStyle(el).borderRadius) || radius
        const map = createLiquidGlassDisplacementMap({
          width: rect.width,
          height: rect.height,
          radius: computedRadius,
          profile,
          magnify,
        })
        if (!map.url) return

        if (cacheRef.current.key !== map.key) {
          cacheRef.current = { key: map.key, scale: map.scale }
          mapNode.setAttribute('href', map.url)
          mapNode.setAttributeNS(XLINK_NS, 'href', map.url)
        }
        applyScale(cacheRef.current.scale)
        setMapReady(true)
      }

      updateMap()
      const observer = new ResizeObserver(() => requestAnimationFrame(updateMap))
      observer.observe(surfaceRef.current)
      return () => observer.disconnect()
    }, [svgFilterOk, radius, profile, magnify, strength, dispersion])

    const updatePointerLight = (event: PointerEvent<HTMLDivElement>) => {
      if (!interactive || !surfaceRef.current) return
      const el = surfaceRef.current
      const rect = rectRef.current || el.getBoundingClientRect()
      if (rect.width < 4 || rect.height < 4) return
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
      el.style.setProperty('--lg-light-x', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--lg-light-y', `${(y * 100).toFixed(1)}%`)
      el.style.setProperty('--lg-glare', String(Math.min(0.95, glare + 0.2)))
      el.style.setProperty('--lg-elastic-x', `${((x - 0.5) * 6 * elasticity).toFixed(2)}px`)
      el.style.setProperty('--lg-elastic-y', `${((y - 0.5) * 4 * elasticity).toFixed(2)}px`)
    }

    const resetPointerLight = () => {
      if (!surfaceRef.current) return
      rectRef.current = null
      surfaceRef.current.style.setProperty('--lg-light-x', '82%')
      surfaceRef.current.style.setProperty('--lg-light-y', '14%')
      surfaceRef.current.style.setProperty('--lg-glare', String(glare))
      surfaceRef.current.style.setProperty('--lg-elastic-x', '0px')
      surfaceRef.current.style.setProperty('--lg-elastic-y', '0px')
    }

    const mergedStyle = {
      '--lg-radius': `${radius}px`,
      '--lg-blur': `${blur}px`,
      '--lg-fallback-blur': `${fallbackBlur}px`,
      '--lg-glare': glare,
      '--lg-filter-url': svgFilterOk && mapReady ? `url("#${filterId}")` : 'none',
      ...style,
    } as CSSProperties

    const setDispRef = (index: number) => (node: SVGFEDisplacementMapElement | null) => {
      dispRefs.current[index] = node
    }

    return (
      <>
        {refract && (
          <svg className="lg-filter-root" aria-hidden="true" focusable="false">
            <defs>
              <filter
                id={filterId}
                colorInterpolationFilters="sRGB"
                x="-35%"
                y="-35%"
                width="170%"
                height="170%"
              >
                <feImage
                  ref={mapRef}
                  preserveAspectRatio="none"
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  result="map"
                />
                {dispersion > 0 ? (
                  <>
                    <feDisplacementMap
                      ref={setDispRef(0)}
                      in="SourceGraphic"
                      in2="map"
                      scale="0"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                    <feColorMatrix
                      type="matrix"
                      values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                      result="dispR"
                    />
                    <feDisplacementMap
                      ref={setDispRef(1)}
                      in="SourceGraphic"
                      in2="map"
                      scale="0"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                      result="dispG"
                    />
                    <feDisplacementMap
                      ref={setDispRef(2)}
                      in="SourceGraphic"
                      in2="map"
                      scale="0"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                      result="dispB"
                    />
                    <feBlend in="dispR" in2="dispG" mode="screen" result="dispRG" />
                    <feBlend in="dispRG" in2="dispB" mode="screen" result="dispRGB" />
                  </>
                ) : (
                  <feDisplacementMap
                    ref={setDispRef(0)}
                    in="SourceGraphic"
                    in2="map"
                    scale="0"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                )}
              </filter>
            </defs>
          </svg>
        )}

        <div
          ref={surfaceRef}
          data-lg-role={lgRole}
          className={cn(
            'lg-surface',
            `lg-${variant}`,
            interactive && 'lg-interactive',
            svgFilterOk && 'lg-svg-ok',
            mapReady && 'lg-map-ready',
            className,
          )}
          style={mergedStyle}
          onPointerEnter={(event) => {
            rectRef.current = event.currentTarget.getBoundingClientRect()
            updatePointerLight(event)
            onPointerEnter?.(event)
          }}
          onPointerMove={(event) => {
            updatePointerLight(event)
            onPointerMove?.(event)
          }}
          onPointerLeave={(event) => {
            resetPointerLight()
            onPointerLeave?.(event)
          }}
          {...props}
        >
          {children}
        </div>
      </>
    )
  },
)
