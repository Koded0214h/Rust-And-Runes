import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export default function AncientScroll({ position = [0, 0, 0] }) {
  const group = useRef()
  const { scene } = useGLTF('/models/relic-scroll.glb')

  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.getElapsedTime()
    group.current.position.y = position[1] + Math.sin(t * 0.7) * 0.15
    group.current.rotation.y = t * 0.2
  })

  return <primitive ref={group} object={scene} position={position} scale={5} />
}

