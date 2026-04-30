import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Environment as DreiEnvironment } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'

import ModelErrorBoundary from './ModelErrorBoundary'
import {
  PlaceholderBot,
  PlaceholderRelic,
  PlaceholderForge,
} from './PlaceholderModel'

import Environment   from './Environment'
import DesertTerrain from './DesertTerrain'
import SkyShader     from './SkyShader'
import DustParticles from './DustParticles'
import StarField     from './StarField'
import RuneCircle    from './runes/RuneCircle'
import RuneGlyph     from './relics/RuneGlyph'

import BotHeroDormant from './bots/BotHeroDormant'
import BotGrit         from './bots/BotGrit'
import BotVane   from './bots/BotVane'
import BotSable  from './bots/BotSable'
import BotWisp   from './bots/BotWisp'

import AncientScroll from './relics/AncientScroll'
import Potion        from './relics/Potion'

import ForgeScene from './forge/ForgeScene'

function SafeModel({ name, fallback, children }) {
  return (
    <ModelErrorBoundary name={name} fallback={fallback}>
      <Suspense fallback={null}>
        {children}
      </Suspense>
    </ModelErrorBoundary>
  )
}

export default function SceneCanvas() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0 }} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 2, 10], fov: 60, near: 0.1, far: 500 }}
        gl={{ antialias: true, alpha: false }}
        shadows
        dpr={[1, 1.5]}
      >
        {/* World — no models, always renders */}
        <Suspense fallback={null}>
          {/* Night preset envmap — required for PBR metallic textures to render correctly */}
          <DreiEnvironment preset="night" environmentIntensity={0.4} />
          <SkyShader />
          <Environment />
          <DesertTerrain />
          <StarField />
          <DustParticles />
          <RuneCircle position={[0, 0.01, 0]} />
          <RuneGlyph position={[0, 3, -6]} runeType="VOID" />
        </Suspense>

        {/* Ch1 — dormant hero, half-buried in sand */}
        <SafeModel
          name="bot-hero-dormant.glb"
          fallback={<PlaceholderBot position={[0, -1, 0]} label="???" />}
        >
          <BotHeroDormant />
        </SafeModel>

        {/* Ch3 — wanderers. Y=0.6 offsets feet to terrain plane (terrain y=-0.5, bot minY≈-0.27, scale=4) */}
        <SafeModel name="bot-grit.glb"  fallback={<PlaceholderBot  position={[-6, 0, 0]} label="GRIT"  />}>
          <BotGrit  position={[-6, 0.6, 0]} />
        </SafeModel>
        <SafeModel name="bot-vane.glb"  fallback={<PlaceholderBot  position={[-2, 0, 0]} label="VANE"  />}>
          <BotVane  position={[-2, 0.6, 0]} />
        </SafeModel>
        <SafeModel name="bot-sable.glb" fallback={<PlaceholderBot  position={[ 2, 0, 0]} label="SABLE" />}>
          <BotSable position={[ 2, 0.6, 0]} />
        </SafeModel>
        <SafeModel name="bot-wisp.glb"  fallback={<PlaceholderBot  position={[ 6, 0, 0]} label="WISP"  />}>
          <BotWisp  position={[ 6, 0.6, 0]} />
        </SafeModel>

        {/* Ch4 — relics */}
        <SafeModel name="relic-scroll.glb" fallback={<PlaceholderRelic position={[-3, 2, -4]} />}>
          <AncientScroll position={[-3, 2, -4]} />
        </SafeModel>
        <SafeModel name="relic-potion.glb" fallback={<PlaceholderRelic position={[3, 1.5, -4]} />}>
          <Potion position={[3, 1.5, -4]} />
        </SafeModel>

        {/* Ch5 — forge */}
        <SafeModel name="forge-cauldron.glb + forge-scrap.glb" fallback={<PlaceholderForge position={[0, 0, -2]} />}>
          <ForgeScene position={[0, 0, -2]} />
        </SafeModel>

        {/* Post-processing — outside Suspense so it's never blocked */}
        <EffectComposer>
          <Bloom luminanceThreshold={0.2} intensity={1.2} mipmapBlur />
          <Vignette eskil={false} offset={0.35} darkness={0.7} />
          <Noise opacity={0.03} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
