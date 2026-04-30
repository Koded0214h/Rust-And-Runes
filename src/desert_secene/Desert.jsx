import { Suspense, useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useFBX, useAnimations, Sky } from '@react-three/drei'
import * as THREE from 'three'
import Lenis from 'lenis'
import walkingUrl from './MC_walking.fbx?url'

// ─── Shared scroll state (module-level — no re-renders) ───────────────────
const scroll = { progress: 0 }

// ─── 3D: Sand ground ─────────────────────────────────────────────────────
function SandGround() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(300, 300, 120, 120)
    const pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i)
      const dist = Math.sqrt(x * x + y * y)
      const blend = Math.max(0, Math.min(1, (dist - 22) / 18))
      const raw =
        Math.sin(x * 0.04 + 1.2) * Math.cos(y * 0.06) * 2.2 +
        Math.sin(x * 0.09 + y * 0.05 + 0.5) * 1.1 +
        Math.sin(x * 0.02 - y * 0.03) * 3.5
      pos.setZ(i, raw * blend)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial color="#c4a472" roughness={1} metalness={0} />
    </mesh>
  )
}

// ─── 3D: Dune hemisphere ─────────────────────────────────────────────────
function Dune({ position, scale }) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.1]} />
      <meshStandardMaterial color="#d0a96a" roughness={1} metalness={0} />
    </mesh>
  )
}

// ─── 3D: Walking bot driven by scroll ────────────────────────────────────
function Bot() {
  const groupRef = useRef()
  const prevProgressRef = useRef(0)
  const fbx = useFBX(walkingUrl)

  const animations = useMemo(() => {
    if (!fbx.animations.length) return []
    const clip = fbx.animations[0].clone()
    clip.tracks = clip.tracks.filter(
      t => !(t.name.endsWith('.position') && /hip|root|pelvis/i.test(t.name))
    )
    return [clip]
  }, [fbx])

  const { actions, names, mixer } = useAnimations(animations, fbx)

  useEffect(() => {
    if (!names.length) return
    actions[names[0]]?.reset().setLoop(THREE.LoopRepeat, Infinity).play()
  }, [actions, names])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const vel = (scroll.progress - prevProgressRef.current) / Math.max(delta, 0.001)
    prevProgressRef.current = scroll.progress
    if (mixer) mixer.timeScale = THREE.MathUtils.clamp(Math.abs(vel) * 50, 0, 2.5)
    const targetX = THREE.MathUtils.lerp(-18, 18, scroll.progress)
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * Math.min(delta * 5, 1)
    groupRef.current.position.y = 0
    groupRef.current.position.z = 0
    groupRef.current.rotation.y = Math.PI / 2
  })

  return (
    <group ref={groupRef} position={[-18, 0, 0]}>
      <primitive object={fbx} />
    </group>
  )
}

// ─── Section 1: Hero ─────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      pointerEvents: 'none',
    }}>
      {/* Top vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(12,9,6,0.72) 0%, transparent 45%)',
        pointerEvents: 'none',
      }} />

      <div style={{ textAlign: 'center', padding: '0 2rem', position: 'relative' }}>
        <p style={{
          fontFamily: '"Fira Code", monospace',
          color: '#c88a3a',
          fontSize: '0.68rem',
          letterSpacing: '0.38em',
          textTransform: 'uppercase',
          marginBottom: '1.8rem',
          opacity: 0.9,
        }}>── ✦ &nbsp; Season One &nbsp; ✦ ──</p>

        <h1 style={{
          fontFamily: '"Cinzel Decorative", serif',
          fontSize: 'clamp(3rem, 10vw, 7.5rem)',
          fontWeight: 900,
          color: '#f0deb4',
          lineHeight: 1.05,
          letterSpacing: '0.02em',
          textShadow: '0 0 80px rgba(220,150,40,0.5), 0 0 200px rgba(200,120,20,0.2)',
          marginBottom: '1.6rem',
        }}>
          RUST<br />&amp;<br />RUNES
        </h1>

        <div style={{
          width: '100px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #c88a3a, transparent)',
          margin: '0 auto 1.6rem',
        }} />

        <p style={{
          fontFamily: '"IM Fell English SC", serif',
          color: '#b89060',
          fontSize: 'clamp(0.85rem, 1.8vw, 1.1rem)',
          letterSpacing: '0.04em',
          fontStyle: 'italic',
        }}>Rise from the scrap. Walk the blasted waste.</p>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2.8rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.6rem',
        pointerEvents: 'none',
      }}>
        <p style={{
          fontFamily: '"Fira Code", monospace',
          color: '#7a5830',
          fontSize: '0.58rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
        }}>scroll</p>
        <div style={{
          width: '1px',
          height: '44px',
          background: 'linear-gradient(180deg, #c88a3a 0%, transparent 100%)',
          animation: 'scrollPulse 1.9s ease-in-out infinite',
          transformOrigin: 'top',
        }} />
      </div>
    </section>
  )
}

// ─── Section 2: Lore ─────────────────────────────────────────────────────
function LoreSection() {
  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '0 5vw',
      pointerEvents: 'none',
    }}>
      <div style={{
        maxWidth: '420px',
        background: 'rgba(6, 4, 2, 0.76)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(200, 138, 58, 0.18)',
        padding: '2.8rem 3rem',
      }}>
        <p style={{
          fontFamily: '"Fira Code", monospace',
          color: '#c88a3a',
          fontSize: '0.62rem',
          letterSpacing: '0.38em',
          marginBottom: '1.2rem',
          opacity: 0.85,
        }}>/ THE FORSAKEN WASTE /</p>

        <h2 style={{
          fontFamily: '"Cinzel", serif',
          fontSize: 'clamp(1.3rem, 2.8vw, 1.9rem)',
          fontWeight: 700,
          color: '#f0deb4',
          lineHeight: 1.25,
          marginBottom: '1.1rem',
        }}>Born from the<br />scrap and sorcery</h2>

        <div style={{
          width: '48px',
          height: '1px',
          background: '#c88a3a',
          marginBottom: '1.4rem',
          opacity: 0.7,
        }} />

        <p style={{
          fontFamily: '"IM Fell English SC", serif',
          color: '#9a7a54',
          fontSize: '0.9rem',
          lineHeight: 1.85,
          marginBottom: '1rem',
        }}>
          In the dying years of the Old Empire, forbidden rune-craft was
          pressed into the bones of discarded machines. What rose from the
          slag was neither golem nor automaton — but something hungry.
        </p>
        <p style={{
          fontFamily: '"IM Fell English SC", serif',
          color: '#9a7a54',
          fontSize: '0.9rem',
          lineHeight: 1.85,
        }}>
          They wander the Forsaken Waste now, carrying the last memories of
          the world that built them — and the rage of being left behind.
        </p>
      </div>
    </section>
  )
}

// ─── Section 3: Features ─────────────────────────────────────────────────
const FEATURES = [
  { glyph: '⚙', label: 'FORGE', text: 'Assemble your golem from the rusted bones of a shattered civilisation. Every part carries its history.' },
  { glyph: '᛭', label: 'INSCRIBE', text: 'Brand your creation with living runes that bend the laws of the waste. Power has a cost. Pay it.' },
  { glyph: '⚔', label: 'CONQUER', text: 'Clash with the Rust Lords who claim dominion over the scrap fields. The waste bows to no one.' },
]

function FeaturesSection() {
  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      padding: '0 5vw',
      pointerEvents: 'none',
    }}>
      <div style={{ maxWidth: '460px', width: '100%' }}>
        <p style={{
          fontFamily: '"Fira Code", monospace',
          color: '#c88a3a',
          fontSize: '0.62rem',
          letterSpacing: '0.38em',
          marginBottom: '1rem',
          textAlign: 'right',
          opacity: 0.85,
        }}>/ THE WAYS OF THE GOLEM /</p>

        <h2 style={{
          fontFamily: '"Cinzel", serif',
          fontSize: 'clamp(1.3rem, 2.8vw, 1.9rem)',
          fontWeight: 700,
          color: '#f0deb4',
          marginBottom: '1.8rem',
          textAlign: 'right',
        }}>Three Paths. One Waste.</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {FEATURES.map(f => (
            <div key={f.label} style={{
              background: 'rgba(6, 4, 2, 0.74)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(200, 138, 58, 0.14)',
              padding: '1.2rem 1.5rem',
              display: 'flex',
              gap: '1.2rem',
              alignItems: 'flex-start',
            }}>
              <span style={{
                fontFamily: '"Cinzel Decorative", serif',
                fontSize: '1.35rem',
                color: '#c88a3a',
                flexShrink: 0,
                lineHeight: 1,
                marginTop: '3px',
                opacity: 0.9,
              }}>{f.glyph}</span>
              <div>
                <p style={{
                  fontFamily: '"Fira Code", monospace',
                  color: '#e0c080',
                  fontSize: '0.62rem',
                  letterSpacing: '0.26em',
                  marginBottom: '0.45rem',
                }}>{f.label}</p>
                <p style={{
                  fontFamily: '"IM Fell English SC", serif',
                  color: '#9a7a54',
                  fontSize: '0.88rem',
                  lineHeight: 1.75,
                }}>{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Section 4: CTA ──────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(6, 4, 2, 0.8)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '1px solid rgba(200, 138, 58, 0.22)',
        padding: '4rem 5rem',
        maxWidth: '500px',
        width: '90%',
      }}>
        <p style={{
          fontFamily: '"Fira Code", monospace',
          color: '#c88a3a',
          fontSize: '0.62rem',
          letterSpacing: '0.38em',
          marginBottom: '1.6rem',
          opacity: 0.85,
        }}>/ YOUR GOLEM AWAITS /</p>

        <h2 style={{
          fontFamily: '"Cinzel Decorative", serif',
          fontSize: 'clamp(1.7rem, 4vw, 2.5rem)',
          fontWeight: 900,
          color: '#f0deb4',
          lineHeight: 1.2,
          marginBottom: '1rem',
          textShadow: '0 0 60px rgba(220,150,40,0.3)',
        }}>Forge Your<br />Legend</h2>

        <div style={{
          width: '80px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #c88a3a, transparent)',
          margin: '0 auto 1.6rem',
        }} />

        <p style={{
          fontFamily: '"IM Fell English SC", serif',
          color: '#9a7a54',
          fontSize: '0.92rem',
          lineHeight: 1.8,
          marginBottom: '2.6rem',
          fontStyle: 'italic',
        }}>The waste does not wait. Neither should you.</p>

        <button style={{
          fontFamily: '"Cinzel", serif',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: '#0c0906',
          background: 'linear-gradient(135deg, #e8a020 0%, #c07018 100%)',
          border: 'none',
          padding: '1rem 3.2rem',
          cursor: 'pointer',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          boxShadow: '0 0 28px rgba(200,120,30,0.35)',
          pointerEvents: 'auto',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 0 52px rgba(220,140,30,0.6)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 0 28px rgba(200,120,30,0.35)'
          }}
        >
          Enter the Waste
        </button>
      </div>
    </section>
  )
}

// ─── Root export ──────────────────────────────────────────────────────────
export default function Desert() {
  useEffect(() => {
    const lenis = new Lenis()
    lenis.on('scroll', ({ progress }) => { scroll.progress = progress })
    let rafId
    const raf = t => { lenis.raf(t); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    return () => { lenis.destroy(); cancelAnimationFrame(rafId) }
  }, [])

  return (
    <div style={{ background: '#0c0906' }}>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: auto; }
        body { background: #0c0906; overflow-x: hidden; }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.25; transform: scaleY(0.7); }
          50%       { opacity: 1;    transform: scaleY(1);   }
        }
      `}</style>

      {/* Fixed 3D canvas */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Canvas
          shadows
          camera={{ position: [0, 5, 16], fov: 60 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
          }}
        >
          <fog attach="fog" args={['#c8a050', 35, 120]} />

          <Sky
            distance={450000}
            sunPosition={[1, 0.12, 0.5]}
            turbidity={7}
            rayleigh={0.6}
            mieCoefficient={0.045}
            mieDirectionalG={0.82}
          />

          <ambientLight intensity={1.1} color="#ffe0a0" />
          <directionalLight
            position={[70, 100, 50]}
            intensity={3.2}
            color="#ffd080"
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-far={220}
            shadow-camera-left={-70}
            shadow-camera-right={70}
            shadow-camera-top={70}
            shadow-camera-bottom={-70}
          />
          <hemisphereLight skyColor="#ffe4a0" groundColor="#b86820" intensity={0.9} />

          <SandGround />

          {/* Dunes pushed past r=26 to frame background without blocking walk path */}
          <Dune position={[-30, -0.5, -32]} scale={[14, 6, 11]} />
          <Dune position={[34, -0.5, -36]} scale={[18, 8, 14]} />
          <Dune position={[-38, -0.5, 26]} scale={[13, 5, 10]} />
          <Dune position={[40, -0.5, 30]} scale={[11, 4, 9]} />
          <Dune position={[6,  -0.5, -52]} scale={[26, 11, 19]} />
          <Dune position={[-52, -0.5, -6]} scale={[22, 10, 17]} />
          <Dune position={[14, -0.5, 44]} scale={[14, 5, 11]} />
          <Dune position={[-18, -0.5, 48]} scale={[17, 7, 13]} />

          <Suspense fallback={null}>
            <Bot />
          </Suspense>
        </Canvas>
      </div>

      {/* Scrollable content — 400 vh */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <LoreSection />
        <FeaturesSection />
        <CTASection />
      </div>
    </div>
  )
}
