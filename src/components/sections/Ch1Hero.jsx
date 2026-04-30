import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import MintButton   from '../ui/MintButton'
import MintInfoBar  from '../ui/MintInfoBar'

export default function Ch1Hero() {
  const titleRef    = useRef()
  const subtitleRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.6 })
    tl.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' },
    ).fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' },
      '-=0.6',
    )
  }, [])

  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-screen pointer-events-none select-none"
      style={{ paddingTop: '10vh' }}
    >
      {/* Mint info — top right */}
      <div className="absolute top-6 right-6 pointer-events-auto">
        <MintInfoBar supply="666" minted="0" status="UPCOMING" />
      </div>

      <div ref={titleRef} className="text-center opacity-0" style={{ opacity: 0 }}>
        <h1
          className="font-title text-6xl md:text-8xl tracking-wide uppercase mb-4"
          style={{
            color: '#E8D5A3',
            letterSpacing: '0.15em',
            textShadow: '0 0 60px rgba(212,130,26,0.3)',
          }}
        >
          Rust &amp; Runes
        </h1>
      </div>

      <p
        ref={subtitleRef}
        className="font-lore text-lg md:text-xl text-center max-w-xl mt-2 opacity-0"
        style={{ color: 'rgba(232,213,163,0.65)', letterSpacing: '0.05em', opacity: 0 }}
      >
        "666 Junk-Golems. One Forgotten Desert. Infinite Ruin."
      </p>

      <div className="mt-14 pointer-events-auto">
        <MintButton>Mint Your Golem</MintButton>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        style={{ color: 'rgba(139,105,20,0.6)', animationDuration: '2.5s' }}
      >
        <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
        <span style={{ fontSize: 20 }}>↓</span>
      </div>
    </section>
  )
}
