---
name: SecureVision Light
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#404754'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#717785'
  outline-variant: '#c0c6d6'
  surface-tint: '#005eb3'
  primary: '#005baf'
  on-primary: '#ffffff'
  primary-container: '#0074db'
  on-primary-container: '#fefcff'
  inverse-primary: '#a8c8ff'
  secondary: '#575f66'
  on-secondary: '#ffffff'
  secondary-container: '#dbe3eb'
  on-secondary-container: '#5d656c'
  tertiary: '#4d5d6f'
  on-tertiary: '#ffffff'
  tertiary-container: '#667689'
  on-tertiary-container: '#fdfcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a8c8ff'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#004689'
  secondary-fixed: '#dbe3eb'
  secondary-fixed-dim: '#bfc7cf'
  on-secondary-fixed: '#151d22'
  on-secondary-fixed-variant: '#40484e'
  tertiary-fixed: '#d3e4f9'
  tertiary-fixed-dim: '#b7c8dd'
  on-tertiary-fixed: '#0c1d2c'
  on-tertiary-fixed-variant: '#384859'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

The design system pivots from a traditional heavy-navy security aesthetic toward a "Modern Corporate" style defined by clarity, accessibility, and openness. It targets a professional audience that values technical precision without the intimidating "hacker-dark" tropes. 

The visual language relies on a high-ratio of white space to evoke transparency and ease of use. It balances the authority of the SecureVision brand with a fresh, airy UI that feels more like a collaborative SaaS platform than a closed-circuit monitoring tool. The emotional response should be one of "effortless security"—where complex data is presented in a readable, non-threatening environment.

## Colors

This design system utilizes a high-clarity light mode palette. The **Primary Action Blue (#0088FF)** is the focal point for all critical CTAs and active states, providing a vibrant signal against the stark white backgrounds. 

The **Secondary Accent (#EDF5FD)** is a soft, cool-tinted azure used for large surface areas, button backgrounds, and subtle grouping containers to prevent the UI from feeling too sterile. The **Tertiary Slate (#1D2D3D)** is reserved for high-contrast typography and iconography, ensuring professional weight and legibility. Neutral grays are used sparingly for borders and utility text to maintain a "low-noise" interface.

## Typography

The typography strategy uses a "Dual-Sans" approach. **Manrope** is used for headlines to provide a modern, slightly rounded geometric feel that softens the technical nature of the product. **Inter** is used for body and UI labels to provide maximum legibility and a systematic, functional appearance.

Headlines should use tight letter spacing to feel cohesive. Paragraph text maintains a generous line-height to support the overall "airy" brand goal. Mobile typography scales down display sizes while maintaining weight to ensure hierarchy remains clear on smaller viewports.

## Layout & Spacing

The design system employs a **Fluid Grid** model with a maximum container width to maintain readability on ultra-wide monitors. A consistent 8px base unit (the "Step") governs all padding and margins to ensure visual rhythm.

On Desktop, a 12-column grid is used with 24px gutters. Elements should gravitate toward the center of the screen, surrounded by generous outer margins (40px+) to emphasize the minimalist aesthetic. On Mobile, the layout collapses to a single column with 16px side margins. Horizontal spacing between related elements (like an icon and its label) should strictly follow the 8px or 16px increments.

## Elevation & Depth

To maintain the clean, bright aesthetic, depth is achieved through **Tonal Layering** and **Low-Contrast Outlines** rather than heavy shadows. 

1.  **Base Layer:** Pure white (#FFFFFF).
2.  **Surface Layer:** The secondary blue-gray (#EDF5FD) is used to define distinct content areas or sidebars.
3.  **Outlines:** Instead of drop shadows, use 1px borders in a very light gray (#E2E8F0) to define card boundaries.
4.  **Active Elevation:** Only use shadows for "floating" elements like dropdown menus or modals. These should be "Ambient Shadows"—highly diffused (20px-40px blur), low opacity (8-10%), and slightly tinted with the primary blue to feel integrated into the environment.

## Shapes

The design system adopts a **Pill-shaped** language for interactive elements to feel friendly and approachable. High-radius corners (16px and above) are used for buttons and tags to create a "soft-tech" vibe. 

Large containers like cards or image frames use a 24px (rounded-xl) radius. This organic rounding contrasts with the sharp, grid-based layout of the information, making the interface feel more human and less "industrial."

## Components

### Buttons
Primary buttons are pill-shaped, using the Primary Blue (#0088FF) with white text. Secondary buttons use the Light Blue accent (#EDF5FD) with Primary Blue text, omitting a border for a cleaner "ghost" appearance.

### Input Fields
Inputs should have a 1px light border and a subtle 8px corner radius (slightly sharper than buttons to indicate utility). On focus, the border should transition to Primary Blue with a soft 2px glow.

### Chips & Tags
Used for status indicators, these should be fully rounded (pill) and use high-transparency versions of the primary color or semantic colors (green/red) to keep the "light" look consistent.

### Cards
Cards are defined by their 24px corner radius and a 1px neutral-light border. They should not have shadows unless they are interactive (e.g., a hover state might trigger a soft blue-tinted shadow).

### Navigation
The top navigation bar is minimalist, utilizing a white background with a very thin bottom border. Active states are indicated by the Primary Blue color for the text rather than heavy underlines.