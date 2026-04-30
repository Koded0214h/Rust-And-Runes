import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export default function Cauldron() {
  const group = useRef()
  const { scene } = useGLTF('/models/forge-cauldron.glb')

  useFrame(({ clock }) => {
    if (!group.current) return
    // Subtle rock
    group.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.5) * 0.01
  })

  return <primitive ref={group} object={scene} position={[0, 0.5, 0]} scale={2} />
}

