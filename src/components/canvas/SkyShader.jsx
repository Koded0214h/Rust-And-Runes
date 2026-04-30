import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sky } from '@react-three/drei'
import * as THREE from 'three'
import useScrollStore from '../../store/useScrollStore'

// Sky color stops per chapter (top, mid, horizon)
const SKY_STOPS = [
  { top: '#020101', horizon: '#0A0503' }, // Ch1 — dead night
  { top: '#050302', horizon: '#1A0A03' }, // Ch2 — amber crack
  { top: '#0A0503', horizon: '#2A1205' }, // Ch3 — amber bleeds up
  { top: '#140808', horizon: '#3D1A08' }, // Ch4 — ritual sky
  { top: '#1A0A02', horizon: '#5C2008' }, // Ch5 — forge burns
  { top: '#05030A', horizon: '#0A0520' }, // Ch6 — stars return
  { top: '#020103', horizon: '#0D0805' }, // Ch7 — rune stars
  { top: '#020101', horizon: '#0D0A02' }, // Ch8 — mint night
]

export default function SkyShader() {
  const meshRef = useRef()
  const topColor  = useRef(new THREE.Color(SKY_STOPS[0].top))
  const horizColor = useRef(new THREE.Color(SKY_STOPS[0].horizon))

  useFrame(() => {
    const { scrollProgress } = useScrollStore.getState()
    const raw = scrollProgress * 7
    const idx = Math.min(6, Math.floor(raw))
    const frac = raw - idx

    const from = SKY_STOPS[idx]
    const to   = SKY_STOPS[Math.min(7, idx + 1)]

    topColor.current.lerpColors(
      new THREE.Color(from.top),
      new THREE.Color(to.top),
      frac,
    )
    horizColor.current.lerpColors(
      new THREE.Color(from.horizon),
      new THREE.Color(to.horizon),
      frac,
    )

    if (meshRef.current) {
      meshRef.current.material.color.copy(topColor.current)
    }
  })

  return (
    <mesh ref={meshRef} scale={[500, 500, 500]}>
      <sphereGeometry args={[1, 32, 16]} />
      <meshBasicMaterial color="#020101" side={THREE.BackSide} depthWrite={false} />
    </mesh>
  )
}
