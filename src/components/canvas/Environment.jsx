import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import useScrollStore from '../../store/useScrollStore'

export default function Environment() {
  const ambientRef  = useRef()
  const dirRef      = useRef()
  const fillRef     = useRef()

  useFrame(() => {
    const { scrollProgress } = useScrollStore.getState()
    const t = scrollProgress

    // Warm directional light (amber torch) brightens through ritual chapters
    if (dirRef.current) {
      dirRef.current.intensity = 0.4 + t * 1.2
      dirRef.current.color.setRGB(
        0.83 + t * 0.17,
        0.51 - t * 0.2,
        0.1  - t * 0.05,
      )
    }

    // Cool fill (deep blue-purple) fades as amber takes over
    if (fillRef.current) {
      fillRef.current.intensity = 0.3 - t * 0.2
    }
  })

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.1} color="#1A0E05" />
      <directionalLight
        ref={dirRef}
        position={[10, 20, 5]}
        intensity={0.4}
        color="#D4821A"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      {/* Cool blue-purple fill */}
      <directionalLight
        ref={fillRef}
        position={[-8, 6, -10]}
        intensity={0.3}
        color="#2A1550"
      />
      {/* Forge point light — visible in Ch5 */}
      <pointLight position={[0, 2, -2]} intensity={0} color="#FF6B1A" distance={15} decay={2} />
    </>
  )
}
