import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function RuneParticles({ count = 60, radius = 1.5, color = '#FF6B1A' }) {
  const mesh = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      arr[i * 3]     = Math.cos(angle) * radius
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.4
      arr[i * 3 + 2] = Math.sin(angle) * radius
    }
    return arr
  }, [count, radius])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    const pos = mesh.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + t * 0.4
      pos.array[i * 3]     = Math.cos(angle) * radius
      pos.array[i * 3 + 1] = Math.sin(t * 2 + i) * 0.15
      pos.array[i * 3 + 2] = Math.sin(angle) * radius
    }
    pos.needsUpdate = true
  })

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return g
  }, [positions])

  return (
    <points ref={mesh} geometry={geo}>
      <pointsMaterial
        color={color}
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  )
}
