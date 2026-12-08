'use client'

import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function Plate() {
  const profile = useMemo(
    () =>
      [
        [0, 0.06],
        [1.7, 0.06],
        [2.05, 0.16],
        [2.4, 0.34],
        [2.52, 0.36],
        [2.5, 0.3],
        [2.2, 0.12],
        [1.6, -0.02],
        [0, -0.02],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  )

  return (
    <group>
      <mesh receiveShadow castShadow>
        <latheGeometry args={[profile, 96]} />
        <meshPhysicalMaterial
          color="#16100b"
          roughness={0.22}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.355, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[2.5, 0.028, 16, 128]} />
        <meshStandardMaterial color="#e2b25c" metalness={1} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.07, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.72, 0.012, 12, 128]} />
        <meshStandardMaterial color="#e2b25c" metalness={1} roughness={0.25} />
      </mesh>
    </group>
  )
}

function JollofMound() {
  const texture = useLoader(THREE.TextureLoader, '/textures/jollof.png')
  const map = useMemo(() => {
    const t = texture.clone()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(2, 1)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    t.needsUpdate = true
    return t
  }, [texture])

  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(1.5, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2)
    const pos = g.attributes.position
    const rand = seeded(42)
    const v = new THREE.Vector3()
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
      const bump = 1 + (rand() - 0.5) * 0.06 + Math.sin(v.x * 3) * Math.cos(v.z * 2.5) * 0.04
      v.multiplyScalar(bump)
      pos.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])

  return (
    <mesh geometry={geometry} position={[-0.25, 0.06, 0]} scale={[1, 0.5, 1]} castShadow>
      <meshStandardMaterial map={map} bumpMap={map} bumpScale={2.5} roughness={0.55} color="#ffd2b0" />
    </mesh>
  )
}

function Plantains() {
  const slices = useMemo(() => {
    const items: { position: [number, number, number]; rotation: [number, number, number] }[] = []
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 0.15 + (i / 7) * Math.PI * 0.85
      const r = 1.85
      items.push({
        position: [Math.cos(a) * r, 0.2 + (i % 2) * 0.05, Math.sin(a) * r],
        rotation: [Math.PI / 2 + 0.25, 0, -a + Math.PI / 2],
      })
    }
    return items
  }, [])

  return (
    <group>
      {slices.map((s, i) => (
        <mesh key={i} position={s.position} rotation={s.rotation} castShadow>
          <capsuleGeometry args={[0.14, 0.34, 6, 16]} />
          <meshPhysicalMaterial color="#c9741f" roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function Garnish() {
  const leaves = useMemo(() => {
    const rand = seeded(7)
    return Array.from({ length: 22 }, () => {
      const a = rand() * Math.PI * 2
      const r = rand() * 1.1
      const x = Math.cos(a) * r - 0.25
      const z = Math.sin(a) * r
      const h = Math.sqrt(Math.max(0, 1.5 * 1.5 - (x + 0.25) ** 2 - z ** 2)) * 0.5
      return { position: [x, h + 0.1, z] as [number, number, number], s: 0.04 + rand() * 0.04, onion: rand() > 0.7 }
    })
  }, [])

  return (
    <group>
      {leaves.map((l, i) => (
        <mesh key={i} position={l.position} scale={[l.s * 1.6, l.s * 0.5, l.s]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={l.onion ? '#b86a8a' : '#3f7a2c'} roughness={0.5} />
        </mesh>
      ))}
      {[0, 1].map((i) => (
        <mesh key={i} position={[1.0 + i * 0.25, 0.3 - i * 0.05, -1.25 + i * 0.2]} rotation={[1.2, 0.3 * i, 0.2]}>
          <torusGeometry args={[0.24, 0.035, 10, 32]} />
          <meshPhysicalMaterial color="#f1e3ef" roughness={0.3} transmission={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function Dish() {
  const spin = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const isWide = viewport.aspect > 1.1
  const scale = isWide ? Math.min(1, viewport.width / 13) : Math.min(0.72, viewport.width / 7)

  useFrame((state, delta) => {
    if (spin.current) spin.current.rotation.y += delta * 0.25
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, 0.55 + state.pointer.y * -0.12, 3, delta)
      tilt.current.rotation.z = THREE.MathUtils.damp(tilt.current.rotation.z, state.pointer.x * -0.12, 3, delta)
    }
  })

  return (
    <group position={isWide ? [viewport.width * 0.2, -0.1, 0] : [0, viewport.height * 0.25, 0]} scale={scale}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
        <group ref={tilt}>
          <group ref={spin}>
            <Plate />
            <JollofMound />
            <Plantains />
            <Garnish />
          </group>
        </group>
      </Float>
      <ContactShadows position={[0, -1.9, 0]} opacity={0.7} scale={9} blur={2.6} far={4} color="#000000" />
      <Sparkles count={40} scale={[7, 4, 4]} size={2.2} speed={0.35} color="#f3d48f" opacity={0.7} />
    </group>
  )
}

export default function PlateScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      shadows
      camera={{ position: [0, 1.6, 9], fov: 35 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <ambientLight intensity={0.15} color="#ffd9a8" />
      <spotLight
        position={[-5, 8, 4]}
        angle={0.45}
        penumbra={0.9}
        intensity={180}
        color="#ffcf8a"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[4, 2, -4]} intensity={40} color="#d6a44e" />
      <pointLight position={[0, -2, 5]} intensity={6} color="#ffffff" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2} color="#ffd89a" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#d6a44e" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[6, 1, 1]} />
      </Environment>
      <Dish />
    </Canvas>
  )
}
