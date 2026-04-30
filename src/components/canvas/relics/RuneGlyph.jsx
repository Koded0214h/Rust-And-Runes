import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text3D, Center } from '@react-three/drei'
import RuneParticles from '../runes/RuneParticles'

const RUNE_SYMBOLS = {
  STRENGTH: '⬡',
  SPEED:    '⬡',
  ALCHEMY:  '⬡',
  MEMORY:   '⬡',
  VOID:     '⬡',
}

export default function RuneGlyph({ position = [0, 0, 0], runeType = 'VOID' }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.25
    groupRef.current.position.y = position[1] + Math.sin(t * 0.6) * 0.2
  })

  return (
    <group ref={groupRef} position={position}>
      <RuneParticles count={80} radius={1.2} color="#FF6B1A" />
      <mesh>
        <torusGeometry args={[1.0, 0.04, 16, 64]} />
        <meshStandardMaterial color="#FF6B1A" emissive="#FF6B1A" emissiveIntensity={2} />
      </mesh>
    </group>
  )
}
