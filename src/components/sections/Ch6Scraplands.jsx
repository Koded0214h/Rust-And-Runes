import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText from '../ui/LoreText'

gsap.registerPlugin(ScrollTrigger)

const PHASES = [
  {
    phase: 'Phase 1',
    name:  'Mint',
    desc:  '666 unique Golems generated. Trait rarities locked forever.',
  },
  {
    phase: 'Phase 2',
    name:  'The Forging',
    desc:  'Holders can merge two Golems to forge a new one (burn mechanic).',
  },
  {
    phase: 'Phase 3',
    name:  'Expeditions',
    desc:  'Stake your Golem to earn $RUNE tokens (ERC-20).',
  },
  {
    phase: 'Phase 4',
    name:  'The Scraplands',
    desc:  'Full browser game — holders play free, others pay.',
  },
]

export default function Ch6Scraplands() {
  const sectionRef = useRef()
  const itemsRef   = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: 'power3.out', delay: i * 0.18,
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
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#8B6914' }}>
          Chapter VI — The Scraplands
        </p>
        <LoreText className="mb-16 max-w-xl">
          "Owning a Golem is only the beginning. The Scraplands are vast. And they remember their dead."
        </LoreText>

        <div className="flex flex-col gap-8 relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, #D4821A, transparent)' }}
          />

          {PHASES.map((p, i) => (
            <div
              key={p.phase}
              ref={(el) => (itemsRef.current[i] = el)}
              className="pl-12 opacity-0"
              style={{ opacity: 0 }}
            >
              {/* Dot */}
              <div
                className="absolute left-0 w-8 h-8 flex items-center justify-center"
                style={{
                  background: '#080503',
                  border: '1px solid #D4821A',
                  borderRadius: 0,
                  marginTop: 2,
                }}
              >
                <span className="font-mono text-xs" style={{ color: '#D4821A' }}>{i + 1}</span>
              </div>

              <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: '#8B6914' }}>
                {p.phase}
              </p>
              <h4 className="font-title text-lg tracking-[0.15em] uppercase mb-2" style={{ color: '#E8D5A3' }}>
                {p.name}
              </h4>
              <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(232,213,163,0.55)' }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
