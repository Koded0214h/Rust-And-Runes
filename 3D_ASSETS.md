# Rust & Runes — 3D Asset Placement Guide

All models go in `/public/models/` as `.glb` files.
Three.js loads them at runtime via `useGLTF('/models/<filename>')`.

---

## Hero Bot (Chapter 1)

The first thing the user sees. Half-buried, dormant, barely alive.
**No animations needed** — static collapsed pose only.

| Filename                | Component              | Chapter | Position in scene | Notes |
|-------------------------|------------------------|---------|-------------------|-------|
| `bot-hero-dormant.glb`  | `BotHeroDormant.jsx`   | Ch 1    | `[0, -1, 0]`      | Posed collapsed/fallen — export in a slumped pose, not standing. Rotation `[0.2, 0.3, -0.18]` gives a slight sideways lean. Lower half buried below y=0 (terrain plane). The chest mesh is located at runtime by scanning for mesh names containing "chest", "torso", "core", "furnace", or "body" — **name your chest mesh one of these** in Blender. Its emissive is driven by a slow sine-wave pulse in code; set the emissive color to `#D4821A` in your material but emissive intensity to 0 — code owns that. Scale ~1.1 |

---

## Bot Characters

These are the four playable archetypes shown in Chapter 3.
All bots need: **idle animation** (looping) and optionally a **walk** animation.
Export from Blender/Mixamo as GLB with embedded animations.

| Filename             | Component          | Chapter | Position in scene        | Notes |
|----------------------|--------------------|---------|--------------------------|-------|
| `bot-grit.glb`       | `BotGrit.jsx`      | Ch 3    | `[-6, 0, 0]`             | Tank. Heavy, armored. Furnace chest should glow amber (`emissive`). Scale ~1.2 |
| `bot-vane.glb`       | `BotVane.jsx`      | Ch 3    | `[-2, 0, 0]`             | Scout. Slim, crow parts. Dark feathered. Scale ~1.0 |
| `bot-sable.glb`      | `BotSable.jsx`     | Ch 3    | `[2, 0, 0]`              | Alchemist. Cauldron belly with liquid glow core. Scale ~1.0 |
| `bot-wisp.glb`       | `BotWisp.jsx`      | Ch 3    | `[6, 0, 0]`              | Void. Wire & driftwood. Unstable emissive flicker. Scale ~0.9 |

**Bot naming conventions for animations inside the GLB:**
- Idle animation → name it `"Idle"`
- Walk animation → name it `"Walk"`
- The component picks up `actions['Idle']` first, then falls back to whatever is first.

---

## Relics (Floating Objects — Chapter 4)

These float and slowly rotate using procedural animation. No animations needed in the GLB.
Keep poly count low — these are background atmosphere.

| Filename            | Component            | Chapter | Position in scene   | Notes |
|---------------------|----------------------|---------|---------------------|-------|
| `relic-scroll.glb`  | `AncientScroll.jsx`  | Ch 4    | `[-3, 2, -4]`       | Rolled ancient scroll. Papyrus/leather material. Faint rune glyphs on surface. Floats on Y axis. |
| `relic-potion.glb`  | `Potion.jsx`         | Ch 4    | `[3, 1.5, -4]`      | Potion vial / flask. Glowing amber liquid inside. Emissive glass material. |

---

## Forge / Cauldron (Chapter 5 — Mint Section)

The most important section for conversion. The forge sits center scene.
The whole `ForgeScene` group is only `visible` when scroll is in Ch5 range.

| Filename             | Component        | Chapter | Position in scene | Notes |
|----------------------|------------------|---------|-------------------|-------|
| `forge-cauldron.glb` | `Cauldron.jsx`   | Ch 5    | `[0, 0, 0]`       | Large cauldron / forge furnace. Interior should be emissive orange-red (`#FF6B1A`). Heavy iron/rust material on outside. Scale ~1.4 |
| `forge-scrap.glb`    | `ScrapPieces.jsx`| Ch 5    | animated (floats in) | One generic scrap piece that gets cloned 4x and animated flying into the cauldron on scroll. Keep it small and recognizable — gear, pipe, bent plate, etc. |

---

## Optional / Future

| Filename             | Planned Component    | Chapter | Notes |
|----------------------|----------------------|---------|-------|
| `terrain-ruins.glb`  | `DesertTerrain.jsx`  | Ch 1    | Ancient structure ruins half-buried in sand. Add as child of terrain group. Low poly, no animation. |

---

## File Checklist

Drop each file into `/public/models/` and the component auto-loads it.

```
public/
└── models/
    ├── bot-hero-dormant.glb  ← Chapter 1  ✦ chest mesh named "chest"/"torso"/"core"/"furnace"/"body"
    ├── bot-grit.glb          ← Chapter 3
    ├── bot-vane.glb          ← Chapter 3
    ├── bot-sable.glb         ← Chapter 3
    ├── bot-wisp.glb          ← Chapter 3
    ├── relic-scroll.glb      ← Chapter 4
    ├── relic-potion.glb      ← Chapter 4
    ├── forge-cauldron.glb    ← Chapter 5
    └── forge-scrap.glb       ← Chapter 5
```

---

## Material Tips

- All emissive glow materials should use color `#FF6B1A` (rune-core) or `#D4821A` (amber)
- Keep emissive intensity between `1.5–3.0` — bloom in post-processing will amplify it
- Metal/rust surfaces: `roughness: 0.85–0.95`, `metalness: 0.4–0.6`, color near `#6B3A2A`
- Glass/liquid materials: `transparent: true`, `opacity: 0.6–0.8`
- Avoid pure white or pure grey materials — they will look wrong against the dark scene

---

## Scale Reference

The scene floor is at `y = 0`. The camera starts at `[0, 2, 10]`.
A bot of ~2m real-world height should appear as roughly `scale={1.0}` with a height of ~2 Three.js units.
