import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useScrollStore from '../../../store/useScrollStore'

export default function RuneCircle({ position = [0, 0, 0], chapter = 2 }) {
  const ringRef = useRef()
  const glowRef = useRef()

  useFrame(({ clock }) => {
    const { scrollProgress } = useScrollStore.getState()
    const active = scrollProgress > 0.1 && scrollProgress < 0.75
    const t = clock.getElapsedTime()

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.3
      ringRef.current.material.opacity = active ? 0.9 : 0.15
      ringRef.current.material.color.setStyle(active ? '#FF6B1A' : '#8B6914')
    }

    if (glowRef.current) {
      glowRef.current.material.opacity = active ? 0.15 + Math.sin(t * 2) * 0.05 : 0
    }
  })

  return (
    <group position={position}>
      {/* Outer glow disc */}
      <mesh ref={glowRef} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.5, 64]} />
        <meshBasicMaterial color="#D4821A" transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Rune ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.8, 3.2, 64]} />
        <meshBasicMaterial color="#FF6B1A" transparent opacity={0.15} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      {/* Inner ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.4, 48]} />
        <meshBasicMaterial color="#FF6B1A" transparent opacity={0.5} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
