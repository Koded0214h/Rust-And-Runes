import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText    from '../ui/LoreText'
import WalletButton from '../ui/WalletButton'
import MintButton  from '../ui/MintButton'

gsap.registerPlugin(ScrollTrigger)

export default function Ch5Forge() {
  const sectionRef = useRef()
  const uiRef      = useRef()

  useEffect(() => {
    gsap.fromTo(uiRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1.4, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          toggleActions: 'play none none reverse',
        },
      },
    )
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center py-24 px-8">
      <div
        ref={uiRef}
        className="w-full max-w-md text-center opacity-0"
        style={{ opacity: 0 }}
      >
        <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#8B6914' }}>
          Chapter V — The Forge
        </p>
        <LoreText className="mb-10">
          "The forge does not create. It reveals. What comes out was always inside the scrap."
        </LoreText>

        {/* Mint panel */}
        <div
          className="p-8 border-amber-rune flex flex-col gap-5"
          style={{ background: 'rgba(8,5,3,0.9)', backdropFilter: 'blur(16px)' }}
        >
          <h2 className="font-title text-2xl tracking-[0.15em] uppercase" style={{ color: '#E8D5A3' }}>
            Mint Your Golem
          </h2>

          <div className="flex flex-col gap-2 text-left">
            {[
              ['Supply',  '666 / 666'],
              ['Price',   '0.08 ETH'],
              ['Network', 'Ethereum Mainnet'],
              ['Status',  'UPCOMING'],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid rgba(212,130,26,0.15)' }}>
                <span className="font-body text-xs uppercase tracking-widest" style={{ color: '#8B6914' }}>{label}</span>
                <span className="font-mono text-sm" style={{ color: value === 'UPCOMING' ? '#FF6B1A' : '#E8D5A3' }}>{value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <WalletButton />
            <MintButton className="opacity-50 cursor-not-allowed pointer-events-none">
              Mint — Coming Soon
            </MintButton>
            <a
              href="#"
              className="font-body text-xs uppercase tracking-widest text-center py-3 btn-rune"
              style={{ color: '#8B6914' }}
            >
              View on OpenSea
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
