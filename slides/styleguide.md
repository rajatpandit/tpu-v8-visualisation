# Style Guide: Architecting Intelligence Keynote

This document outlines the design philosophy, visual standards, and technical specifications for the "Architecting Intelligence" TPU Innovation Keynote.

## 🎨 Design Philosophy: "Luminescent Monolith"
The visual style is inspired by Apple's high-end hardware keynotes: **Ruthless Minimalism**, **Dramatic Contrast**, and **Cinematic Pacing**.

- **Atmosphere:** Dark, premium, and futuristic.
- **Mood:** Immersive and professional.
- **Focus:** One idea per slide. The speaker is the hero; the slides are the atmosphere.

---

## 🏛️ Layout & Grid
- **Aspect Ratio:** 16:9 (1920x1080).
- **Centering:** All primary content (Hero Numbers, Headings) is strictly centered horizontally and vertically to anchor the audience's focus.
- **Negative Space:** Deliberate use of empty "black" areas to allow the imagery and text to breathe and to prevent visual fatigue.

---

## 🔡 Typography
The presentation uses a tiered typography system to balance modern, bold structural design with maximum professional clarity. The primary stack utilizes Google Fonts, with strict fallbacks to premium system fonts (SF Pro / Helvetica Now) for environments with restricted external connections.

| Element | Font | Weight | Character |
| :--- | :--- | :--- | :--- |
| **Hero Numbers** | **Montserrat** | 800 (Extra Bold) | Structural, massive, modern impact. |
| **Major Headings** | **Montserrat** | 800 (Extra Bold) | Bold, clean corporate presence. |
| **Subtitles / Eyebrows** | **Lato** | 400 & 700 | Versatile, clean, corporate labeling. |
| **Body / Connectors** | **Roboto** | 300 (Light) | Highly readable, modern standard. |

### Fallback Stack
All font CSS variables must include the following prioritized fallback chain to ensure seamless rendering on macOS and corporate Windows machines:
`font-family: [PrimaryFont], -apple-system, BlinkMacSystemFont, "SF Pro", "Helvetica Neue", Helvetica, Arial, sans-serif;`

### Typography Specs
- **Hero Numbers:** `15vw` (Viewport Width). Tighter tracking (`-0.05em`) for a premium look.
- **Main Headings:** `8vw`. Tight tracking (`-0.02em`).
- **Subtitles:** `2.5vw`. Wide tracking (`0.05em`) for uppercase "eyebrow" tags.
- **Color:** Primary text is Pure White (`#FFFFFF`). Subtitles use Google Gray (`#E8EAED`).

---

## 🎨 Color Palette
- **Canvas:** Pure Black (`#000000`).
- **Dimming:** All background images are dimmed using a `0.55` brightness filter to ensure white text remains legible.
- **Google Accents:**
  - **Google Blue:** `#4285F4` (Primary accent for AlphaChip and Throughput).
  - **Google Red:** `#EA4335` (Accent for Latency).
  - **Google Yellow:** `#FBBC05`.
  - **Google Green:** `#34A853`.

---

## 🖼️ Visual Language
- **Imagery:** High-resolution macro photography of silicon chips, deep perspective shots of data centers, and abstract network visualizations.
- **Parallax effect:** Background images use a subtle 40-second `scale` and `translate` animation to give a "Ken Burns" breathing effect.
- **Text Shadows:** Multi-layered black drop shadows (`0 0 20px`, `0 0 40px`, `0 10px 60px`) ensure legibility against complex image backgrounds.

---

## 🎞️ Animation & Interaction
- **Transitions:** Smooth `fade` transitions between all slides.
- **Sparkle Shine:** A one-time, slow-moving light sweep across the final hero text to signify "completion" and "polish."

---

## 🛠️ Technical Implementation
- **Framework:** Reveal.js 5.0.4.
- **Styling:** Custom CSS overrides within the `<style>` block of `index.html`.
- **Media:** Locally served `.mp4` and `.jpg/.webp` assets.
- **Plugins:** `RevealNotes` for speaker view.

---
*Last Updated: May 13, 2026*
