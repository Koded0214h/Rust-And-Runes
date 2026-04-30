import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

export function PlaceholderBot({ position = [0, 0, 0], label = '?' }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.material.emissiveIntensity =
      0.25 + Math.sin(clock.getElapsedTime() * 1.8) * 0.12
  })

  return (
    <group position={position}>
      {/* Body */}
      <mesh ref={meshRef} position={[0, 0.9, 0]}>
        <boxGeometry args={[0.65, 1.6, 0.45]} />
        <meshStandardMaterial
          color="#2A1A0A"
          emissive="#D4821A"
          emissiveIntensity={0.25}
          wireframe
        />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.9, 0]}>
        <boxGeometry args={[0.4, 0.35, 0.35]} />
        <meshStandardMaterial color="#1A0A02" emissive="#FF6B1A" emissiveIntensity={0.4} wireframe />
      </mesh>
      <Text
        position={[0, 2.4, 0]}
        fontSize={0.2}
        color="#8B6914"
        anchorX="center"
        anchorY="bottom"
      >
        {label}
      </Text>
    </group>
  )
}

export function PlaceholderRelic({ position = [0, 0, 0] }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.5
    groupRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.1
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <octahedronGeometry args={[0.35]} />
        <meshStandardMaterial color="#1A0A02" emissive="#FF6B1A" emissiveIntensity={0.7} wireframe />
      </mesh>
    </group>
  )
}

export function PlaceholderForge({ position = [0, 0, 0] }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.material.emissiveIntensity =
      0.4 + Math.sin(clock.getElapsedTime() * 2.4) * 0.2
  })

  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.7, 0.9, 1.4, 8]} />
        <meshStandardMaterial color="#1A0A02" emissive="#FF6B1A" emissiveIntensity={0.4} wireframe />
      </mesh>
    </group>
  )
}

export function PlaceholderScrap({ position = [0, 0, 0] }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.25, 0.18, 0.12]} />
      <meshStandardMaterial color="#6B3A2A" emissive="#D4821A" emissiveIntensity={0.3} wireframe />
    </mesh>
  )
}
