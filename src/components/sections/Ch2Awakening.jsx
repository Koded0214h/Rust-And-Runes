import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText from '../ui/LoreText'

gsap.registerPlugin(ScrollTrigger)

export default function Ch2Awakening() {
  const sectionRef = useRef()
  const textRef    = useRef()

  useEffect(() => {
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      },
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-start min-h-screen px-8 md:px-24"
    >
      <div ref={textRef} className="max-w-lg opacity-0" style={{ opacity: 0 }}>
        <p
          className="font-mono text-xs tracking-widest uppercase mb-4"
          style={{ color: '#8B6914' }}
        >
          Chapter II — The First Rune
        </p>
        <LoreText>
          "Nobody knows who carved the first rune into the sand. Only that after it was done,
          something in the dark started breathing."
        </LoreText>
      </div>
    </section>
  )
}
