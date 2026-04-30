import { useRef, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useScrollStore from '../../../store/useScrollStore'

const PIECES = [
  { id: 0, startPos: [-3, 4, 1],  endPos: [0, 1.5, 0], delay: 0.0 },
  { id: 1, startPos: [ 3, 5, -1], endPos: [0, 1.5, 0], delay: 0.15 },
  { id: 2, startPos: [-2, 6, -2], endPos: [0, 1.5, 0], delay: 0.3 },
  { id: 3, startPos: [ 2, 3, 2],  endPos: [0, 1.5, 0], delay: 0.45 },
]

export default function ScrapPieces() {
  const { scene } = useGLTF('/models/forge-scrap.glb')
  const refs = useRef([])

  useFrame(() => {
    const { scrollProgress } = useScrollStore.getState()
    const forgeProgress = Math.max(0, Math.min(1, (scrollProgress - 0.5) / 0.1))

    PIECES.forEach((piece, i) => {
      const mesh = refs.current[i]
      if (!mesh) return
      const t = Math.max(0, Math.min(1, (forgeProgress - piece.delay) / 0.6))
      mesh.position.lerpVectors(
        new THREE.Vector3(...piece.startPos),
        new THREE.Vector3(...piece.endPos),
        t,
      )
      mesh.rotation.x += 0.02
    })
  })

  return (
    <>
      {PIECES.map((piece, i) => (
        <primitive
          key={piece.id}
          ref={(el) => (refs.current[i] = el)}
          object={scene.clone()}
          position={piece.startPos}
          scale={0.025 + i * 0.005}
        />
      ))}
    </>
  )
}

