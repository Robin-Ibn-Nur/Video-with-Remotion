# 🎓 EDUNEER Malaysia — Programmatic Motion Graphics Video Ad

<div align="center">

**A 30-second, 1080×1920 (9:16) vertical motion-graphics advertising campaign built 100% programmatically with [Remotion](https://www.remotion.dev/), React, and TypeScript.**

![Resolution](https://img.shields.io/badge/Resolution-1080x1920%20(9%3A16)-30B0FF?style=for-the-badge)
![Frame Rate](https://img.shields.io/badge/FPS-30%20fps%20(900%20frames)-FFD628?style=for-the-badge&labelColor=0F172A)
![Remotion](https://img.shields.io/badge/Remotion-v4-0F172A?style=for-the-badge&logo=react&logoColor=30B0FF)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

</div>

---

## 📸 Visual Showcase (Rendered Frames)

| Scene 1: The Dream | Scene 3: Scholarship | Scene 5: End-to-End Support |
| :---: | :---: | :---: |
| ![Scene 1 - Dream](docs/screenshots/scene1-dream.png) | ![Scene 3 - Scholarship](docs/screenshots/scene3-scholarship.png) | ![Scene 5 - Support](docs/screenshots/scene5-support.png) |
| *KL Skyline + HUD Reveal* | *Gold Particles + Scholarship Card* | *Visa & Job Support Cards* |

| Scene 6: Family Options | Scene 7: Brand Promise | Scene 8: Final CTA |
| :---: | :---: | :---: |
| ![Scene 6 - Family](docs/screenshots/scene6-family.png) | ![Scene 7 - Promise](docs/screenshots/scene7-promise.png) | ![Scene 8 - CTA](docs/screenshots/scene8-cta.png) |
| *Bangladeshi Family + Typewriter* | *4-Pillar Service Grid* | *EDUNEER Logo + Contact Info* |

---

## 🎯 Project Overview

This project automates the production of a high-converting social-media video advertisement (Facebook Reels, Instagram Reels, Shorts) for **EDUNEER Malaysia**, a higher-education consultancy serving Bangladeshi students.

Instead of manual timeline editing, every visual layer, kinetic Bengali subtitle, motion transition, particle system, and sound effect is **code-driven and frame-accurate** at 30 FPS (`900` frames total).

### ✨ Key Features
- **8-Scene Cinematic Storyboard**: Synchronized to `voiceover.wav` and `voiceover.srt` timings across all 30 seconds.
- **Ae/Pr-Inspired Motion Transitions (`src/components/Transitions.tsx`)**:
  - **Split Horizontal**: 3-strip alternating horizontal slice transition.
  - **Hinge-Edge 3D Fold**: Perspective `rotateY` fold with dynamic directional fold shadow.
  - **Elastic Stretch (`stretch-x`)**: High-energy `scaleX`/`scaleY` stretch & snap with motion blur.
  - **Spin Zoom & Whip Slide**: Fast rotational zoom and horizontal whip pan.
  - **3×3 Mirror Grid (`mirror-grid`)**: Multi-tile mirrored grid zoom-out snap.
  - **Chromatic RGB Flash (`ChromaticFlash`)**: Red/cyan chromatic aberration pulse at every scene cut.
- **Bengali Grapheme-Safe Typewriter Subtitles (`src/components/Overlays.tsx`)**:
  - Uses `Intl.Segmenter('bn', { granularity: 'grapheme' })` so Bengali conjunct characters (*যুক্তবর্ণ*) and vowel signs (*কার*) never break mid-character while typing.
  - Multi-color keyword highlighting (`#FFD628` Gold, `#22C55E` Emerald, `#30B0FF` Sky Blue) with crisp drop-shadows and a blinking cursor (`|`).
- **Multi-Track Audio & SFX Mixing (`src/EduneerAd.tsx`)**:
  - Primary Bengali voiceover (`public/voiceover.wav`), ducked corporate BGM (`public/bgm.wav` at `0.16` volume), per-caption `sfx_text_pop.wav`, and scene-matched transition SFX (`sfx_impact_open.wav`, `sfx_ui_swoosh.wav`, `sfx_sparkle.wav`, `sfx_digital.wav`, `sfx_whoosh.wav`, `sfx_brand_impact.wav`, `sfx_bass_drop.wav`).

---

## 🎬 Storyboard & Scene Breakdown

| Scene | Time (s) | Frames | Visual & Motion Design | Transition In → Out |
| :---: | :---: | :---: | :--- | :--- |
| **01** | `0.00 – 2.47` | `0 – 74` | Kuala Lumpur skyline video + *"YOUR DREAM. YOUR FUTURE."* | `none` → `zoom-push` |
| **02** | `2.47 – 6.50` | `74 – 195` | Malaysian university campus + *"YOUR BUDGET. YOUR CHOICE."* | `split-horizontal` → `whip-slide` |
| **03** | `6.50 – 8.85` | `195 – 266` | Student scholarship celebration + floating `GoldParticles` | `whip-slide` → `fold-3d` |
| **04** | `8.85 – 10.85` | `266 – 326` | Academic pathway card + *"CREDIT TRANSFER"* | `fold-3d` → `stretch-x` |
| **05** | `10.85 – 15.05` | `326 – 452` | Visa Guidance & Job Support dual cards | `stretch-x` → `spin-zoom` |
| **06** | `15.05 – 19.07` | `452 – 572` | Bangladeshi family campus walk + *"EXPLORE FAMILY OPTIONS"* | `spin-zoom` → `zoom-push` |
| **07** | `19.07 – 24.25` | `572 – 728` | 4-pillar consultancy summary grid | `mirror-grid` → `cinematic-reveal` |
| **08** | `24.25 – 30.00` | `728 – 900` | **EDUNEER Malaysia** logo + Dhaka office & WhatsApp CTA | `cinematic-reveal` → `none` |

---

## 🎨 Brand Identity & Typography

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Sky / Azure Blue** | `#30B0FF` / `#40B0FF` | Brand highlights, borders, eyebrow pills, typewriter cursor |
| **Bright / Warm Gold** | `#FFD628` / `#FFC060` | Scholarship badges, gold particles, keyword highlights |
| **Deep Navy & Black** | `#0F172A` / `#000000` | Cinematic dark backdrops and frosted glass cards |
| **Fonts** | `Hind Siliguri` & `Montserrat` | Loaded via `@remotion/google-fonts` |

---

## 📁 Project Structure

```text
eduneer_project/
├── docs/
│   └── screenshots/          # Rendered PNG stills from key scenes
├── public/
│   ├── media/                # Scene clips, backgrounds & EDUNEER logo
│   ├── sfx/                  # Transition & UI pop sound effects (.wav)
│   ├── bgm.wav               # Background instrumental music
│   └── voiceover.wav         # Bengali voiceover track
├── src/
│   ├── components/
│   │   ├── Overlays.tsx      # Grapheme-safe Bengali typewriter SubtitleBar & HeadlineBlock
│   │   ├── Scenes.tsx        # All 8 storyboard scene components
│   │   └── Transitions.tsx   # Split, 3D Fold, Stretch, Spin, Mirror Grid & ChromaticFlash
│   ├── EduneerAd.tsx         # Main 9:16 composition + audio/SFX timeline
│   ├── Root.tsx              # Remotion Root registering "Main" (1080x1920 @ 30fps)
│   ├── theme.ts              # Brand colors, fonts, SCENES & CAPTIONS timing data
│   └── index.ts              # Remotion entry point
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Preview in Remotion Studio
```bash
npm start
```

### 3. Render Final MP4 (`out/video.mp4`)
```bash
npm run build
```
This runs:
```bash
remotion render src/index.ts Main out/video.mp4 --codec h264 --crf 17
```

---

<div align="center">

Built with ❤️ using **Remotion**, **React**, and **TypeScript** for **EDUNEER Malaysia**.

</div>
