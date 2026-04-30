import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export default function BotHeroDormant() {
  const lightRef = useRef()
  const { scene } = useGLTF('/models/bot-hero-dormant.glb')

  useFrame(({ clock }) => {
    if (!lightRef.current) return
    // Slow breath — full cycle ~9.6 s, intensity 0.0 → 2.0
    lightRef.current.intensity =
      (Math.sin(clock.getElapsedTime() * 0.65) * 0.5 + 0.5) * 2.0
  })

  return (
    <group>
      {/* Chest glow — point light at torso height, pulses without touching materials */}
      <pointLight
        ref={lightRef}
        position={[0, 0.1, 0.4]}
        color="#D4821A"
        intensity={0}
        distance={3}
        decay={2}
      />
      <primitive
        object={scene}
        position={[0, -0.5, 0]}
        rotation={[0, 0, 0]}
        scale={3}
      />
    </group>
  )
}
