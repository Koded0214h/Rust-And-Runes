import { useRef } from 'react'
import * as THREE from 'three'

export default function DesertTerrain() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.5, 0]}
      receiveShadow
    >
      <planeGeometry args={[200, 200, 64, 64]} />
      <meshStandardMaterial
        color="#1A0C04"
        roughness={0.95}
        metalness={0.0}
        envMapIntensity={0.2}
      />
    </mesh>
  )
}
