import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText from '../ui/LoreText'

gsap.registerPlugin(ScrollTrigger)

const RUNES = [
  { symbol: '⬡', name: 'STRENGTH',  desc: '+Combat power, heavier build, armored traits' },
  { symbol: '⬡', name: 'SPEED',     desc: '+Agility traits, slimmer frame, wing-like parts' },
  { symbol: '⬡', name: 'ALCHEMY',   desc: '+Rare material traits, glow effects, liquid cores' },
  { symbol: '⬡', name: 'MEMORY',    desc: '+Lore fragment access, ancient part traits' },
  { symbol: '⬡', name: 'VOID',      desc: 'Unknown. Unstable. Only 6 exist.' },
]

const RUNE_GLOW = ['#8B6914', '#D4821A', '#FF6B1A', '#8B6914', '#8B1A1A']

export default function Ch4OldMagic() {
  const sectionRef = useRef()
  const runesRef   = useRef([])

  useEffect(() => {
    runesRef.current.forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', delay: i * 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen py-24 px-8 md:px-24">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#8B6914' }}>
          Chapter IV — The Old Magic
        </p>
        <LoreText className="mb-16 max-w-2xl">
          "The runes are not decoration. They are the source code. Change the rune — change the soul."
        </LoreText>

        <div className="flex flex-col gap-6">
          {RUNES.map((rune, i) => (
            <div
              key={rune.name}
              ref={(el) => (runesRef.current[i] = el)}
              className="flex items-center gap-8 p-5 opacity-0 border-amber-rune"
              style={{ background: 'rgba(8,5,3,0.7)', backdropFilter: 'blur(8px)' }}
            >
              <span className="text-3xl" style={{ color: RUNE_GLOW[i] }}>{rune.symbol}</span>
              <div>
                <h4
                  className="font-title text-sm tracking-[0.2em] uppercase mb-1"
                  style={{ color: RUNE_GLOW[i] }}
                >
                  {rune.name}
                </h4>
                <p className="font-body text-sm" style={{ color: 'rgba(232,213,163,0.6)' }}>
                  {rune.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
