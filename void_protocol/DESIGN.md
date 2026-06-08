---
name: Void Protocol
colors:
  surface: '#0c1324'
  surface-dim: '#0c1324'
  surface-bright: '#33394c'
  surface-container-lowest: '#070d1f'
  surface-container-low: '#151b2d'
  surface-container: '#191f31'
  surface-container-high: '#23293c'
  surface-container-highest: '#2e3447'
  on-surface: '#dce1fb'
  on-surface-variant: '#bacac5'
  inverse-surface: '#dce1fb'
  inverse-on-surface: '#2a3043'
  outline: '#859490'
  outline-variant: '#3c4a46'
  surface-tint: '#3cddc7'
  primary: '#57f1db'
  on-primary: '#003731'
  primary-container: '#2dd4bf'
  on-primary-container: '#00574d'
  inverse-primary: '#006b5f'
  secondary: '#ffb3ad'
  on-secondary: '#68000a'
  secondary-container: '#a40217'
  on-secondary-container: '#ffaea8'
  tertiary: '#cbdaff'
  on-tertiary: '#002e6a'
  tertiary-container: '#a0beff'
  on-tertiary-container: '#0049a1'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#62fae3'
  primary-fixed-dim: '#3cddc7'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005047'
  secondary-fixed: '#ffdad7'
  secondary-fixed-dim: '#ffb3ad'
  on-secondary-fixed: '#410004'
  on-secondary-fixed-variant: '#930013'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#0c1324'
  on-background: '#dce1fb'
  surface-variant: '#2e3447'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  payload-code:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.5'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  panel-padding: 20px
---

## Brand & Style
The design system is engineered for high-stakes cryptographic environments, evoking the atmosphere of a cold, deep-space surveillance station. The aesthetic sits at the intersection of **Dark Neumorphism** and **Tactile Hardware**, creating a UI that feels like physical control machinery salvaged from a futuristic derelict.

The emotional response is one of absolute precision and heightened tension. Every interaction should feel heavy and consequential. Visual interest is driven by the contrast between the vast, "dead" void of the background and the hyper-technical, glowing instrumentation of the foreground. Surfaces use extruded and recessed shadows to simulate physical buttons and panels etched into a slate hull.

## Colors
The palette is rooted in the `bg-slate-950` deep void. It relies on high-chroma accents to signify data integrity and system health.

- **Deep Void (Neutral):** #020617 (Slate 950). Used for the base canvas and primary recessed areas.
- **Verified Cyan (Primary):** #2dd4bf (Teal 400). Used for cryptographic signatures, verified states, and active data streams. This color carries a subtle outer glow (0px 0px 8px).
- **Tamper Red (Secondary):** #ef4444 (Red 500). Reserved strictly for security breaches, failed decryptions, and destructive actions.
- **Processing Blue (Tertiary):** #3b82f6 (Blue 500). Used for background tasks, system pings, and non-critical active states.

Shadows must be "inked" using #000000 for depths and a slightly lighter #1e293b (Slate 800) for the highlights of the neomorphic extrusions.

## Typography
The system uses a dual-font strategy to distinguish between human-readable intent and machine-executable data.

- **Inter:** Provides clarity for navigational elements, headers, and instructional text. It is modern, neutral, and ensures legibility against the complex shadows of the UI.
- **JetBrains Mono:** Used for all "raw" content. This includes cryptographic keys, hashes, packet payloads, and system coordinates. 

Labels should always be uppercase with increased letter spacing to mimic tactical military hardware markings.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy, creating a sense of a rigid "dashboard console" rather than a fluid webpage. 

- **Grid:** A 12-column grid with a 24px gutter. Panels should feel like physical modules plugged into a rack.
- **Rhythm:** All spacing is based on a 4px baseline. Most internal padding for components should be 20px (5 units) to maintain a dense, tactical feel.
- **Adaptive Strategy:** On mobile, panels stack vertically. On desktop, the dashboard is centered with a fixed maximum width of 1440px to prevent "data sprawl" and maintain focus on the central decryption feeds.

## Elevation & Depth
This design system utilizes **Dark Neumorphism** to create a 3D tactile interface. Depth is not achieved through transparency, but through light and shadow logic.

- **Extruded (Raised):** Used for interactive buttons and switches. Created with a light shadow (top-left) and a dark shadow (bottom-right).
- **Recessed (Sunken):** Used for input fields, data displays, and "well" containers. Created with an inner shadow (top-left) and an inner highlight (bottom-right).
- **Glowing Accents:** Interactive elements should have a "powered-on" state where a 1px border is added in the primary color, accompanied by a soft outer glow to simulate light bleed from a screen into the void.

## Shapes
Shapes are disciplined and functional. The **Soft (0.25rem)** roundedness is applied to buttons and small modules to avoid the "toy-like" look of fully rounded neomorphism, keeping the aesthetic grounded in aerospace engineering. Larger panels and dashboard sections use `rounded-lg` (0.5rem) to soften the perimeter while maintaining a structured, rectangular silhouette.

## Components
- **Buttons:** Must be extruded in their default state. On "active" or "click," they transition to a recessed state with a glowing Cyan border.
- **Input Fields:** Always recessed. The text cursor should be a solid Cyan block that pulses.
- **Data Cards:** Large recessed "wells" with a 1px Slate 800 border. Use a scanline overlay effect (low opacity horizontal lines) to enhance the retro-tech feel.
- **Status Chips:** Small, flat rectangular boxes. Verified states use Cyan text with a subtle glow; Tamper states use Red text with a flicker animation.
- **Payload Lists:** Monospace text arranged in a grid with no visible borders, only horizontal dividers that use a 10% opacity Cyan line.
- **Terminal Component:** A dedicated area for raw packet data using JetBrains Mono, featuring a "glowing" drop shadow on the text itself.