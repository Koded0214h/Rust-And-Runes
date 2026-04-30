import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText  from '../ui/LoreText'
import TraitBadge from '../ui/TraitBadge'

gsap.registerPlugin(ScrollTrigger)

const BOTS = [
  {
    id:      'grit',
    name:    'GRIT',
    symbol:  '⚫',
    role:    'Tank — Furnace Chest',
    rune:    'Rune of Strength',
    rarity:  'Common',
    bio:     'Built from battle-scarred iron. Fueled by burning coal. Feels no pain. Knows no fear.',
  },
  {
    id:      'vane',
    name:    'VANE',
    symbol:  '🔴',
    role:    'Scout — Crow-Parts',
    rune:    'Rune of Speed',
    rarity:  'Uncommon',
    bio:     'Half corvid, half contraption. Sees three seconds into the future. Says nothing.',
  },
  {
    id:      'sable',
    name:    'SABLE',
    symbol:  '🟠',
    role:    'Alchemist — Cauldron Belly',
    rune:    'Rune of Alchemy',
    rarity:  'Rare',
    bio:     'The cauldron in its chest bubbles with liquid memory. It transmutes scrap into power.',
  },
  {
    id:      'wisp',
    name:    'WISP',
    symbol:  '⚡',
    role:    'Unknown Origin — Wire & Driftwood',
    rune:    'Rune of Void',
    rarity:  'Legendary',
    bio:     'No records. No maker\'s mark. Found sitting in the center of a crater, humming.',
  },
]

export default function Ch3Wanderers() {
  const sectionRef = useRef()
  const cardsRef   = useRef([])

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: 'power3.out', delay: i * 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 55%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen py-24 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#8B6914' }}>
          Chapter III — The Wanderers
        </p>
        <LoreText className="mb-16 max-w-xl">
          "They rose from different corners of the Scraplands. Each carried a different curse.
          Each carried a different kind of power."
        </LoreText>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOTS.map((bot, i) => (
            <div
              key={bot.id}
              ref={(el) => (cardsRef.current[i] = el)}
              className="opacity-0 p-6 flex flex-col gap-4 border-amber-rune"
              style={{ background: 'rgba(8,5,3,0.85)', backdropFilter: 'blur(12px)' }}
            >
              <div className="text-4xl">{bot.symbol}</div>
              <h3
                className="font-title text-xl tracking-[0.2em] uppercase"
                style={{ color: '#E8D5A3' }}
              >
                {bot.name}
              </h3>
              <p className="font-body text-xs uppercase tracking-widest" style={{ color: '#8B6914' }}>
                {bot.role}
              </p>
              <p className="font-mono text-xs" style={{ color: '#6B3A2A' }}>{bot.rune}</p>
              <p className="font-lore text-sm leading-relaxed" style={{ color: 'rgba(232,213,163,0.6)' }}>
                {bot.bio}
              </p>
              <TraitBadge rarity={bot.rarity} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
