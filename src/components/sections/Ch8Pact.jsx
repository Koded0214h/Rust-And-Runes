import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoreText   from '../ui/LoreText'
import MintButton from '../ui/MintButton'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  { label: 'Join the Discord', href: '#' },
  { label: 'Follow on X',      href: '#' },
  { label: 'View Contract',    href: '#' },
  { label: 'Add to Whitelist', href: '#' },
]

export default function Ch8Pact() {
  const sectionRef = useRef()
  const contentRef = useRef()

  useEffect(() => {
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1.4, ease: 'power3.out',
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
      className="relative min-h-screen flex flex-col items-center justify-center py-24 px-8 text-center"
    >
      <div ref={contentRef} className="max-w-2xl opacity-0" style={{ opacity: 0 }}>
        <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#8B6914' }}>
          Chapter VIII — The Pact
        </p>
        <LoreText className="mb-12 text-xl">
          "The forge is cold without a spark. 666 sparks. Are you one of them?"
        </LoreText>

        {/* Social links */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="btn-rune px-5 py-3 text-xs uppercase tracking-widest font-body text-center"
              style={{ color: '#E8D5A3' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="mb-12">
          <MintButton>Mint Your Golem</MintButton>
        </div>

        {/* Footer note */}
        <p className="font-mono text-xs" style={{ color: 'rgba(139,105,20,0.5)' }}>
          Built on Ethereum &nbsp;·&nbsp; 666 Golems &nbsp;·&nbsp; One desert &nbsp;·&nbsp; No refunds.
        </p>
      </div>
    </section>
  )
}
