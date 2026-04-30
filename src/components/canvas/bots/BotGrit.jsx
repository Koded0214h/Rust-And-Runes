import { useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useEffect } from 'react'

export default function BotGrit({ position = [0, 0, 0] }) {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/bot-grit.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    const action = actions['Idle'] || actions[Object.keys(actions)[0]]
    action?.play()
  }, [actions])

  return <primitive ref={group} object={scene} position={position} scale={4} />
}

