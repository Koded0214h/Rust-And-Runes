import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText from '../ui/LoreText'
import TraitBadge from '../ui/TraitBadge'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { label: 'Total Supply',     value: '666',      mono: true },
  { label: 'Trait Layers',     value: '8',         mono: true },
  { label: 'Legendary (Void)', value: '6  (<1%)',  mono: true, rarity: 'Legendary' },
  { label: 'Rare (Alchemy)',   value: '66 (10%)',  mono: true, rarity: 'Rare' },
  { label: 'Uncommon',         value: '200 (30%)', mono: true, rarity: 'Uncommon' },
  { label: 'Common',           value: '394 (59%)', mono: true, rarity: 'Common' },
]

export default function Ch7Chronicle() {
  const sectionRef = useRef()
  const tableRef   = useRef()

  useEffect(() => {
    gsap.fromTo(tableRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      },
    )
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen py-24 px-8 flex items-center justify-center">
      <div className="max-w-xl w-full">
        <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#8B6914' }}>
          Chapter VII — The Chronicle
        </p>
        <LoreText className="mb-10">
          "Every Golem is unique. No two runes are the same. No two souls either."
        </LoreText>

        <div
          ref={tableRef}
          className="p-8 opacity-0 border-amber-rune"
          style={{ background: 'rgba(8,5,3,0.88)', backdropFilter: 'blur(12px)' }}
        >
          <h3 className="font-title text-xl tracking-[0.15em] uppercase mb-6 text-center" style={{ color: '#E8D5A3' }}>
            Rarity Breakdown
          </h3>
          <div className="flex flex-col gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex justify-between items-center py-2"
                style={{ borderBottom: '1px solid rgba(212,130,26,0.12)' }}
              >
                <div className="flex items-center gap-3">
                  {stat.rarity && <TraitBadge rarity={stat.rarity} />}
                  <span className="font-body text-xs uppercase tracking-widest" style={{ color: '#8B6914' }}>
                    {stat.label}
                  </span>
                </div>
                <span className="font-mono text-sm" style={{ color: '#E8D5A3' }}>
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
