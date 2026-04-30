import { useRef, useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export default function BotSable({ position = [0, 0, 0] }) {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/bot-sable.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    const action = actions['Idle'] || actions[Object.keys(actions)[0]]
    action?.play()
  }, [actions])

  return <primitive ref={group} object={scene} position={position} scale={4} />
}

