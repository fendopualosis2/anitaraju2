import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { type MotionValue } from 'motion/react'
import { memo, useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'

interface OrbitalStage3DProps {
  orbitProgress: MotionValue<number>
  pointerRef: MutableRefObject<{ x: number; y: number }>
  reducedMotion: boolean
  isMobile: boolean
  active: boolean
}

function createEllipsePoints(rx: number, rz: number, segments = 96) {
  const curve = new THREE.EllipseCurve(0, 0, rx, rz, 0, Math.PI * 2, false, 0)
  return curve.getPoints(segments).map((p) => new THREE.Vector3(p.x, 0, p.y))
}

function GlassOrbitRig({
  orbitProgress,
  pointerRef,
  reducedMotion,
  isMobile,
}: Omit<OrbitalStage3DProps, 'active'>) {
  const rigRef = useRef<THREE.Group>(null)
  const primaryRingRef = useRef<THREE.Mesh>(null)
  const secondaryRingRef = useRef<THREE.Mesh>(null)
  const tertiaryRingRef = useRef<THREE.Mesh>(null)
  const nodesGroupRef = useRef<THREE.Group>(null)

  const outerTrailGeo = useMemo(() => {
    const pts = createEllipsePoints(isMobile ? 2.55 : 3.55, isMobile ? 1.5 : 2.15, 96)
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [isMobile])

  const innerTrailGeo = useMemo(() => {
    const pts = createEllipsePoints(isMobile ? 2.0 : 2.75, isMobile ? 1.18 : 1.65, 80)
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [isMobile])

  const satelliteNodes = useMemo(
    () => [
      { angle: 0.3, radiusX: isMobile ? 2.55 : 3.55, radiusZ: isMobile ? 1.5 : 2.15, size: 0.085, color: '#e0644c' },
      { angle: 1.6, radiusX: isMobile ? 2.55 : 3.55, radiusZ: isMobile ? 1.5 : 2.15, size: 0.07, color: '#eb8d44' },
      { angle: 2.95, radiusX: isMobile ? 2.0 : 2.75, radiusZ: isMobile ? 1.18 : 1.65, size: 0.076, color: '#d9534f' },
      { angle: 4.35, radiusX: isMobile ? 2.55 : 3.55, radiusZ: isMobile ? 1.5 : 2.15, size: 0.068, color: '#f09e54' },
      { angle: 5.55, radiusX: isMobile ? 2.0 : 2.75, radiusZ: isMobile ? 1.18 : 1.65, size: 0.064, color: '#e0644c' },
    ],
    [isMobile],
  )

  useFrame((state, delta) => {
    if (!rigRef.current) return
    const clampedDelta = Math.min(delta, 0.05)
    const t = state.clock.getElapsedTime()
    const ptr = pointerRef.current
    const progress = orbitProgress.get()

    const targetRotX = 0.25 + (reducedMotion ? 0 : ptr.y * 0.07)
    const targetRotY =
      progress * ((Math.PI * 4) / 3) +
      (reducedMotion ? 0 : ptr.x * 0.14 + Math.sin(t * 0.18) * 0.05)

    const lerpAlpha = 1 - Math.exp(-8 * clampedDelta)
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, lerpAlpha)
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, lerpAlpha)

    if (!reducedMotion) {
      if (primaryRingRef.current) primaryRingRef.current.rotation.z += clampedDelta * 0.04
      if (secondaryRingRef.current) secondaryRingRef.current.rotation.z -= clampedDelta * 0.03
      if (tertiaryRingRef.current) tertiaryRingRef.current.rotation.z += clampedDelta * 0.022
      if (nodesGroupRef.current) nodesGroupRef.current.rotation.y += clampedDelta * 0.05
    }
  })

  const ringRadiusMain = isMobile ? 2.4 : 3.32
  const ringRadiusMid = isMobile ? 1.92 : 2.64
  const ringRadiusOuter = isMobile ? 2.85 : 3.95

  return (
    <>
      <ambientLight intensity={1.25} color="#fff8f4" />
      <directionalLight position={[4, 5, 6]} intensity={1.85} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color="#f26b5b" />
      <pointLight position={[3, 2, -4]} intensity={1.05} color="#f5a25d" />

      <group ref={rigRef} position={[0, -0.06, 0]}>
        {/* Fast clearcoat glass rings (no expensive transmission render-target pass) */}
        <mesh ref={primaryRingRef} rotation={[Math.PI / 2, 0.18, 0]} scale={[1, 0.62, 1]}>
          <torusGeometry args={[ringRadiusMain, 0.032, 20, 96]} />
          <meshPhysicalMaterial
            color="#e78c7b"
            opacity={0.56}
            transparent
            roughness={0.09}
            metalness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.4}
          />
        </mesh>

        <mesh ref={secondaryRingRef} rotation={[Math.PI / 2.25, -0.32, 0.4]} scale={[1, 0.66, 1]}>
          <torusGeometry args={[ringRadiusMid, 0.022, 18, 88]} />
          <meshPhysicalMaterial
            color="#eeb076"
            opacity={0.5}
            transparent
            roughness={0.12}
            metalness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {!isMobile && (
          <mesh ref={tertiaryRingRef} rotation={[Math.PI / 1.85, 0.26, -0.25]} scale={[1, 0.56, 1]}>
            <torusGeometry args={[ringRadiusOuter, 0.014, 14, 96]} />
            <meshPhysicalMaterial
              color="#e6a694"
              opacity={0.36}
              transparent
              roughness={0.16}
              metalness={0.1}
              clearcoat={0.85}
            />
          </mesh>
        )}

        <lineLoop geometry={outerTrailGeo} rotation={[0.12, 0.2, 0.18]}>
          <lineBasicMaterial color="#d46a45" transparent opacity={0.32} />
        </lineLoop>
        <lineLoop geometry={innerTrailGeo} rotation={[-0.22, -0.15, -0.25]}>
          <lineBasicMaterial color="#c8473c" transparent opacity={0.28} />
        </lineLoop>

        <group ref={nodesGroupRef}>
          {satelliteNodes.map((node, i) => {
            const x = Math.sin(node.angle) * node.radiusX
            const z = Math.cos(node.angle) * node.radiusZ
            const y = Math.sin(node.angle * 2) * 0.28
            return (
              <Float
                key={i}
                speed={reducedMotion ? 0 : 1.4 + i * 0.2}
                rotationIntensity={reducedMotion ? 0 : 0.35}
                floatIntensity={reducedMotion ? 0 : 0.22}
              >
                <mesh position={[x, y, z]}>
                  <octahedronGeometry args={[node.size, 0]} />
                  <meshPhysicalMaterial
                    color={node.color}
                    opacity={0.84}
                    transparent
                    roughness={0.1}
                    metalness={0.18}
                    clearcoat={1}
                  />
                </mesh>
              </Float>
            )
          })}
        </group>
      </group>

      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 14 : 30}
          scale={[8.5, 5.5, 5.5]}
          size={isMobile ? 1.5 : 1.9}
          speed={0.16}
          opacity={0.42}
          color="#dc7548"
        />
      )}
    </>
  )
}

export const OrbitalStage3D = memo(function OrbitalStage3D({
  orbitProgress,
  pointerRef,
  reducedMotion,
  isMobile,
  active,
}: OrbitalStage3DProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'demand'}
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0.2, 6.4], fov: 42, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <GlassOrbitRig
          orbitProgress={orbitProgress}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  )
})
