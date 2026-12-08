'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const LINK_SPACING = 0.74
const TRAVEL = 34
const X_AXIS = new THREE.Vector3(1, 0, 0)

function buildCurve(width: number, height: number) {
  const amplitude = Math.min(width * 0.36, 3.4)
  const top = height / 2 + 1.5
  const bottom = -(TRAVEL + height / 2 + 1.5)
  const steps = 14
  const points: THREE.Vector3[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = THREE.MathUtils.lerp(top, bottom, t)
    const x = Math.sin(t * Math.PI * 4.2 + 0.6) * amplitude
    const z = Math.cos(t * Math.PI * 3.1) * 1.6 - 0.5
    points.push(new THREE.Vector3(x, y, z))
  }
  return new THREE.CatmullRomCurve3(points, false, 'centripetal')
}

function Chain() {
  const { viewport } = useThree()
  const group = useRef<THREE.Group>(null)
  const links = useRef<(THREE.Mesh | null)[]>([])
  const progress = useRef(0)

  const curve = useMemo(
    () => buildCurve(viewport.width, viewport.height),
    [viewport.width, viewport.height],
  )
  const length = useMemo(() => curve.getLength(), [curve])
  const count = Math.max(0, Math.floor(length / LINK_SPACING) - 2)

  const geometry = useMemo(() => {
    const g = new THREE.TorusGeometry(0.3, 0.085, 20, 56)
    g.scale(1.5, 1, 1)
    return g
  }, [])

  const scratch = useMemo(
    () => ({
      align: new THREE.Quaternion(),
      twist: new THREE.Quaternion(),
      tangent: new THREE.Vector3(),
    }),
    [],
  )

  useFrame((state, delta) => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const target = max > 0 ? window.scrollY / max : 0
    progress.current = THREE.MathUtils.damp(progress.current, target, 3.5, delta)
    const p = progress.current

    if (group.current) {
      group.current.position.y = p * TRAVEL
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.12 + p * 0.6
    }

    const slide = p * 18 + state.clock.elapsedTime * 0.08
    const shift = slide % 2

    for (let i = 0; i < count; i++) {
      const mesh = links.current[i]
      if (!mesh) continue
      const t = Math.min(((i + shift) * LINK_SPACING) / length, 1)
      curve.getPointAt(t, mesh.position)
      curve.getTangentAt(t, scratch.tangent)
      scratch.align.setFromUnitVectors(X_AXIS, scratch.tangent)
      scratch.twist.setFromAxisAngle(X_AXIS, i % 2 === 0 ? 0 : Math.PI / 2)
      mesh.quaternion.copy(scratch.align).multiply(scratch.twist)
    }
  })

  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            links.current[i] = m
          }}
          geometry={geometry}
        >
          <meshStandardMaterial color="#efe9df" metalness={1} roughness={0.08} envMapIntensity={1.6} />
        </mesh>
      ))}
    </group>
  )
}

export default function ChainScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 12], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} color="#ffd89a" position={[0, 5, -6]} scale={[12, 2, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[10, 1.2, 1]} />
          <Lightformer form="rect" intensity={3} color="#d6a44e" position={[6, -2, 2]} rotation-y={-Math.PI / 2} scale={[10, 1.5, 1]} />
          <Lightformer form="ring" intensity={2} color="#ffe7c2" position={[0, 0, 8]} scale={4} />
        </Environment>
        <Chain />
      </Canvas>
    </div>
  )
}
