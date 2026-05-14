# True Label Real Estate — Design System

**Positioning:** Curated Spaces for Modern Living | Ultra-premium editorial luxury real estate & construction  
**Tone:** Architectural, Elegant, Sophisticated, Calm Luxury, Editorial  
**Aesthetic:** Luxury architecture studio website — not a broker platform

## Color Palette (OKLCH)

| Token | OKLCH | Purpose |
|-------|-------|----------|
| Warm Ivory (bg) | 0.97 0.01 80 | Primary background, card surfaces |
| Rich Black (text) | 0.06 0.01 0 | Primary foreground, body text |
| Architectural Gold (accent) | 0.62 0.10 68 | Buttons, hover lines, highlights, CTAs |
| Soft Graphite (secondary) | 0.37 0.01 0 | Secondary text, metadata |
| Soft Sand (section) | 0.93 0.02 72 | Alternating section backgrounds |
| Light Stone (border) | 0.86 0.02 68 | Borders, dividers, subtle structure |
| Warm Bronze (deep accent) | 0.48 0.06 50 | Hover states, depth contrast |

## Typography

| Layer | Font | Usage | Weight | Scale |
|-------|------|-------|--------|-------|
| Display | Lora | Headlines, hero, editorial titles | 400–700 | 48–72px |
| Body | PlusJakartaSans | Paragraphs, descriptions | 400–500 | 16–18px |
| Mono | JetBrainsMono | Code, meta, labels | 400 | 12–14px |

## Structural Zones

| Zone | Background | Border | Purpose |
|------|------------|--------|----------|
| Navbar | Transparent, blur-on-scroll | None, gold accent logo | Minimal overhead, premium feel |
| Hero | Full-width cinematic image + gradient overlay (dark-to-transparent) | None | Immersive entry, aspirational |
| Content sections | Alternate Warm Ivory & Soft Sand | Light Stone divider | Breathing room, editorial rhythm |
| Property cards | Warm Ivory with hover gold line | Subtle bottom accent | Magazine-style, curated presentation |
| Testimonials | Glassmorphic cards on Soft Sand | Frosted glass effect | Premium trust, social proof |
| Footer | Light Stone border-top, Warm Ivory | Border | Minimal, architectural |

## Component Patterns

**Buttons:**  
- Primary: Warm Ivory text on Architectural Gold (hover: Warm Bronze)  
- Secondary: Outlined gold border, transparent fill (hover: light sand fill)  
- Micro: Uppercase tracking-widest labels, thin weight

**Property Cards:**  
- Image container with smooth scale hover (1.08x)  
- Minimal text overlay (architectural sans)  
- Gold bottom accent line reveals on hover  
- CTA hidden until hover, smooth fade-in

**Hover & Interaction:**  
- Gold line animations (width: 0→100%, 0.4s ease)  
- Image scale smooth (0.5s easing)  
- Text fade transitions (0.3s default)  
- NO bouncing, NO flash, NO loud motion

## Spacing & Rhythm

- Base unit: 0.5rem (8px)  
- Hero to content: 4–6rem vertical padding  
- Card gap: 2rem horizontal, 3rem vertical  
- Text line-height: 1.6–1.8 (generous, editorial)  
- Section padding: 3rem mobile, 5rem desktop

## Animations & Motion

- Fade-in-slow: 0.6s ease-out (page loads, hero)  
- Hover lines: 0.4s cubic-bezier(0.4, 0, 0.2, 1) (interactive)  
- Image scale: 0.5s ease (smooth, immersive)  
- Float: 3s ease-in-out infinite (subtle accent elements)  
- Default transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)

## Signature Details

- **Gold accent line animation:** Reveals from left-to-right on property cards (micro-interaction core)  
- **Gradient overlays:** Dark-to-transparent on hero images (cinematic depth)  
- **Glassmorphism testimonials:** Frosted blur effect, light shadow, editorial typography overlay  
- **Editorial grid asymmetry:** Property cards vary in scale/placement for magazine-like curation  
- **Uppercase tracking:** Labels, tags, CTA micro-text for premium architectural feel
