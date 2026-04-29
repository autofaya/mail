---
name: Efficient Productivity System
colors:
  surface: '#f7f9fd'
  surface-dim: '#d8dade'
  surface-bright: '#f7f9fd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f8'
  surface-container: '#eceef2'
  surface-container-high: '#e6e8ec'
  surface-container-highest: '#e0e3e6'
  on-surface: '#181c1f'
  on-surface-variant: '#424654'
  inverse-surface: '#2d3134'
  inverse-on-surface: '#eff1f5'
  outline: '#737785'
  outline-variant: '#c3c6d6'
  surface-tint: '#0856cf'
  primary: '#0041a2'
  on-primary: '#ffffff'
  primary-container: '#0b57d0'
  on-primary-container: '#ced9ff'
  inverse-primary: '#b2c5ff'
  secondary: '#3f6377'
  on-secondary: '#ffffff'
  secondary-container: '#c0e5fd'
  on-secondary-container: '#43677b'
  tertiary: '#802b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#a83b00'
  on-tertiary-container: '#ffcfbe'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001847'
  on-primary-fixed-variant: '#0040a1'
  secondary-fixed: '#c3e7ff'
  secondary-fixed-dim: '#a7cbe3'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#264b5e'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb599'
  on-tertiary-fixed: '#370e00'
  on-tertiary-fixed-variant: '#7f2b00'
  background: '#f7f9fd'
  on-background: '#181c1f'
  surface-variant: '#e0e3e6'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
  title-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.5px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 24px
---

## Brand & Style

This design system is anchored in the **Corporate / Modern** aesthetic, focusing on utility, clarity, and rapid information processing. It draws inspiration from the evolution of Material Design, prioritizing a "content-first" approach where the interface recedes to let the user's data—the emails—take center stage. 

The brand personality is professional, reliable, and unobtrusive. It aims to evoke a sense of organized calm, reducing cognitive load through generous whitespace and a disciplined color application. The visual language utilizes subtle tonal shifts rather than heavy decorative elements to define structure, ensuring the application feels lightweight and responsive.

## Colors

The palette is dominated by a range of functional neutrals. The background utilizes a very soft "Off-White" (`#F6F8FC`) to distinguish the application frame from the pure white (`#FFFFFF`) of individual email threads or compose windows.

- **Primary Blue:** A deep, authoritative blue used for high-emphasis actions like "Compose" and active navigation states.
- **Surface Tiers:** Use varying shades of grey to create containment. Sidebars and search bars sit on the primary background, while the main content area utilizes a white surface to maximize readability.
- **Functional Accents:** A soft secondary blue is used for low-priority selections or hover backgrounds to provide feedback without visual noise.

## Typography

This design system uses **Inter** for its exceptional readability and systematic weights. The hierarchy is tight; most interface text lives within the 12px to 16px range to maximize the amount of information visible on screen.

- **Email Subjects:** Use `title-sm` with a medium weight for unread messages and a regular weight for read messages.
- **Labels:** Use `label-sm` in all-caps or with increased tracking for metadata, tags, and footer information.
- **Readability:** Line heights are kept tight for list items but expanded for "Body" styles to ensure long-form emails remain comfortable to read.

## Layout & Spacing

The layout utilizes a **Fluid Grid** system that responds to three primary breakpoints: Mobile (0-600px), Tablet (601-1024px), and Desktop (1025px+).

- **Sidebar Behavior:** On desktop, the navigation is a persistent column (256px). On tablet, it collapses to a rail of icons. On mobile, it becomes a hidden drawer.
- **Content Area:** The main email list spans the remaining width. On ultra-wide screens, the content area can be capped at 1440px or utilize a three-pane view (Folders | List | Preview).
- **Footer Integration:** The "made by autofaya.com" attribution is placed in the bottom-left of the side navigation on desktop, or at the bottom of the settings/account menu on mobile, styled in `label-sm` with subtle opacity.

## Elevation & Depth

This design system uses **Tonal Layers** as the primary method for indicating depth. 

- **Level 0 (Base):** The app background (`#F6F8FC`).
- **Level 1 (Surface):** The main content container and cards, using pure white with a 1px border (`#E0E2E0`) rather than a shadow.
- **Level 2 (Interaction):** Hover states on list items use a slight darken or a tint of the primary color (`#C2E7FF` at low opacity).
- **Level 3 (Overlays):** Modals, dropdowns, and the "Compose" window use a soft, large-radius ambient shadow (0px 4px 20px rgba(0,0,0,0.08)) to appear floating above the workspace.

## Shapes

The shape language is **Rounded**, conveying a modern and approachable feel.

- **Standard Elements:** Buttons, input fields, and list item hover states use a 0.5rem (8px) radius.
- **Large Elements:** The "Compose" button and floating action buttons use `rounded-xl` (1.5rem/24px) or a full pill shape to stand out as primary entry points.
- **Containers:** Cards for login or settings use `rounded-lg` (1rem/16px) to softly frame the content.

## Components

- **Buttons:**
    - *Primary:* Filled with Primary Blue, white text. Highly rounded.
    - *Secondary:* Outlined or tonal (light blue background). 
    - *Icon Buttons:* Circular ghost buttons that reveal a subtle grey fill on hover.
- **Search Bar:** A wide, centered input with `rounded-lg` corners, a light grey surface, and a magnifying glass icon. It expands slightly on focus.
- **List Items:** Emails are represented as horizontal rows. On hover, the row background changes to a very light grey/blue, and quick actions (Archive, Delete, Mark as Read) appear on the far right.
- **Side Navigation:** Vertical list of icons and text. The active state is indicated by a pill-shaped background highlight in the secondary color.
- **Cards (Login/Auth):** Centered, white background, `rounded-lg` corners, with a subtle border. These are the only elements that might use a soft shadow to indicate a focused task environment.
- **Footer:** The "made by autofaya.com" text should be integrated into the navigation rail or the bottom of the email list view, rendered in a subtle grey to remain present but non-distractive.