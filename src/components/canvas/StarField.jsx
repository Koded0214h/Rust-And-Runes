import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useScrollStore from '../../store/useScrollStore'

const COUNT = 1200

export default function StarField() {
  const mesh = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 180 + Math.random() * 20
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = Math.abs(r * Math.cos(phi))
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  useFrame(() => {
    if (!mesh.current) return
    const { scrollProgress } = useScrollStore.getState()
    // Stars brightest in Ch1 (0), fade in mid scroll, return in Ch6+
    const mid   = Math.max(0, 1 - Math.abs(scrollProgress - 0.5) * 4)
    const opacity = Math.max(0, 1 - mid * 0.9)
    mesh.current.material.opacity = opacity
  })

  return (
    <points ref={mesh} geometry={geo}>
      <pointsMaterial
        color="#E8D5A3"
        size={0.5}
        sizeAttenuation
        transparent
        opacity={1}
        depthWrite={false}
      />
    </points>
  )
}
