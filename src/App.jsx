import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useScrollStore from './store/useScrollStore'

import SceneCanvas from './components/canvas/SceneCanvas'

import Ch1Hero       from './components/sections/Ch1Hero'
import Ch2Awakening  from './components/sections/Ch2Awakening'
import Ch3Wanderers  from './components/sections/Ch3Wanderers'
import Ch4OldMagic   from './components/sections/Ch4OldMagic'
import Ch5Forge      from './components/sections/Ch5Forge'
import Ch6Scraplands from './components/sections/Ch6Scraplands'
import Ch7Chronicle  from './components/sections/Ch7Chronicle'
import Ch8Pact       from './components/sections/Ch8Pact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true })

    // getState() pulls actions without subscribing — App never re-renders on scroll
    const { setScrollProgress, setLenis } = useScrollStore.getState()
    setLenis(lenis)

    lenis.on('scroll', ({ progress }) => setScrollProgress(progress))

    // Named function so gsap.ticker.remove gets the exact same reference
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <>
      <SceneCanvas />
      <main className="relative z-10">
        <Ch1Hero />
        <Ch2Awakening />
        <Ch3Wanderers />
        <Ch4OldMagic />
        <Ch5Forge />
        <Ch6Scraplands />
        <Ch7Chronicle />
        <Ch8Pact />
      </main>
    </>
  )
}
