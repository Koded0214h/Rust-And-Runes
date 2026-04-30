import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 800

export default function DustParticles() {
  const mesh = useRef()

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const speeds    = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = Math.random() * 8
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40
      speeds[i] = 0.002 + Math.random() * 0.006
    }
    return { positions, speeds }
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return g
  }, [positions])

  useFrame(() => {
    if (!mesh.current) return
    const pos = mesh.current.geometry.attributes.position
    for (let i = 0; i < COUNT; i++) {
      pos.array[i * 3 + 1] += speeds[i]
      if (pos.array[i * 3 + 1] > 8) {
        pos.array[i * 3 + 1] = 0
      }
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={mesh} geometry={geo}>
      <pointsMaterial
        color="#8B6914"
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </points>
  )
}
