import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import useScrollStore from '../../../store/useScrollStore'
import Cauldron    from './Cauldron'
import ScrapPieces from './ScrapPieces'

export default function ForgeScene({ position = [0, 0, 0] }) {
  const groupRef = useRef()

  useFrame(() => {
    if (!groupRef.current) return
    const { scrollProgress } = useScrollStore.getState()
    // Forge visible in Ch5 (scroll ~0.5–0.625)
    const inChapter = scrollProgress > 0.48 && scrollProgress < 0.65
    groupRef.current.visible = inChapter
  })

  return (
    <group ref={groupRef} position={position}>
      <Cauldron />
      <ScrapPieces />
    </group>
  )
}
