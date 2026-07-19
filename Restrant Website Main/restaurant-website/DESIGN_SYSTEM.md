# Savoria Design System

## Overview

This design system is inspired by the visual language of world-class luxury restaurants and hospitality brands: Nobu, Four Seasons, Ritz-Carlton, Michelin Guide, Steak48, Catch, Gordon Ramsay Restaurants, and The Fat Duck.

The guiding principle is **restraint**. Luxury is communicated through precision, whitespace, typography, and photography — not decorative effects.

---

## Luxury Principles

1. **Restraint is the ultimate luxury.** Every element must earn its place.
2. **Imagery does the talking.** High-quality photography carries the emotional weight.
3. **Whitespace is not empty space.** It is breathing room that elevates content.
4. **Consistency creates trust.** Typography, spacing, and color behave predictably.
5. **Conversion must be effortless.** The path to reservation is always clear.
6. **No decorative clutter.** No gradients, no shadows for decoration, no grain, no watermarks.
7. **Precision in alignment.** Every pixel matters.
8. **Typography is the brand voice.** Elegant but readable; never shouty.

---

## Color System

### Primary Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg` | `#FFFFFF` | Page background |
| `--color-cream` | `#FAFAFA` | Section alternates, cards |
| `--color-charcoal` | `#1A1A1A` | Primary text, dark sections |
| `--color-gold` | `#C9A227` | Accent, dividers, CTAs, active states |
| `--color-text` | `#4A4A4A` | Body text |
| `--color-text-light` | `#8A8A8A` | Captions, labels, secondary text |
| `--color-border` | `#E5E5E5` | Card borders, dividers, input borders |

### Color Usage Rules

- **Backgrounds:** White (`#FFFFFF`) and cream (`#FAFAFA`) only. Dark sections use charcoal (`#1A1A1A`).
- **Text:** Charcoal for headings, medium gray for body, light gray for labels.
- **Accent:** Gold is used sparingly — for dividers, active nav states, primary CTAs, and subtle emphasis.
- **No gradients.** No colored shadows. No tinted overlays beyond the hero's 30% black overlay.

---

## Typography Scale

### Font Families

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Headings | Playfair Display | 400, 500, 600 | Headlines, section titles, logo |
| Body | Inter | 300, 400, 500, 600 | Body text, labels, buttons, navigation |

### Type Scale

| Element | Desktop | Tablet | Mobile | Line Height | Weight | Letter Spacing |
|---------|---------|--------|--------|-------------|--------|----------------|
| H1 (Hero) | 56px | 48px | 36px | 1.2 | 500 | -0.5px |
| H2 (Section) | 42px | 36px | 30px | 1.2 | 500 | -0.3px |
| H3 (Card Title) | 24px | 22px | 20px | 1.3 | 500 | 0 |
| H4 (Subsection) | 20px | 18px | 18px | 1.4 | 500 | 0 |
| Body Large | 18px | 17px | 16px | 1.7 | 400 | 0 |
| Body | 16px | 15px | 15px | 1.6 | 400 | 0 |
| Body Small | 14px | 14px | 14px | 1.5 | 400 | 0 |
| Label | 12px | 11px | 11px | 1.4 | 500 | 0.2em uppercase |
| Button | 12px | 11px | 11px | 1 | 500 | 0.15em uppercase |
| Nav Link | 12px | 11px | 11px | 1 | 500 | 0.2em uppercase |

### Typography Rules

- Headlines are **centered or left-aligned**. Never justified.
- Body text is **left-aligned** with a max-width of 60 characters for readability.
- Uppercase is reserved for **labels, buttons, and navigation** only.
- Italics may be used in a single word within a headline for editorial emphasis — no more than once per page.
- No headline larger than 56px on desktop. Real luxury sites do not shout.

---

## Spacing Scale

### Base Unit: 8px

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 8px | Tight gaps, icon margins |
| `space-2` | 16px | Component internal gaps |
| `space-3` | 24px | Card padding, small section gaps |
| `space-4` | 32px | Grid gaps, medium section gaps |
| `space-5` | 48px | Large section gaps |
| `space-6` | 64px | Section padding (mobile) |
| `space-7` | 96px | Section padding (tablet) |
| `space-8` | 128px | Section padding (desktop) |

### Section Spacing

- **Desktop:** `py-32` (128px) top and bottom
- **Tablet:** `py-24` (96px) top and bottom
- **Mobile:** `py-16` (64px) top and bottom

### Content Spacing

- Between section label and heading: 16px
- Between heading and description: 24px
- Between description and content: 48px
- Between cards in a grid: 32px (desktop), 24px (tablet), 16px (mobile)
- Inside cards: 24px padding

---

## Container Width

| Breakpoint | Container Max Width | Padding |
|------------|---------------------|---------|
| Mobile | 100% | 24px |
| Tablet | 100% | 40px |
| Desktop | 1200px | 64px |
| Large Desktop | 1320px | 80px |

- Container is always centered.
- On large screens, content never touches the edges.
- Full-bleed images are allowed inside sections but text content stays within the container.

---

## Grid System

### Base Grid: 12 Columns

- Desktop: 12 columns with 32px gutters
- Tablet: 6 columns with 24px gutters
- Mobile: 4 columns with 16px gutters

### Common Layouts

| Layout | Usage |
|--------|-------|
| 2-column (50/50) | About, Chef, Contact split sections |
| 3-column (33/33/33) | Experience cards, testimonials |
| 4-column (25/25/25/25) | Menu cards on homepage |
| 1-column centered | Hero, reservation CTA, section headers |
| Asymmetric (1:2) | Gallery feature with supporting images |

### Grid Rules

- No experimental broken grids.
- No overlapping elements.
- Columns align to the baseline grid.
- Images and text blocks share the same vertical rhythm.

---

## Button Styles

### Primary Button

- Background: `#1A1A1A`
- Text: `#FFFFFF`
- Padding: 14px 32px
- Font: 12px uppercase, 0.15em letter-spacing
- Border-radius: 0 (sharp corners)
- Hover: background `#C9A227`
- Transition: 300ms ease

### Secondary Button

- Background: transparent
- Border: 1px solid `#1A1A1A`
- Text: `#1A1A1A`
- Padding: 14px 32px
- Font: 12px uppercase, 0.15em letter-spacing
- Border-radius: 0
- Hover: background `#1A1A1A`, text `#FFFFFF`
- Transition: 300ms ease

### Text Link Button

- Text: `#1A1A1A`
- Underline: 1px solid `#C9A227`
- Font: 12px uppercase, 0.15em letter-spacing
- Padding-bottom: 4px
- Hover: text color `#C9A227`
- Transition: 300ms ease

### Button Rules

- All buttons are rectangular.
- Primary CTA is always the most prominent action.
- Two buttons side-by-side should have equal visual weight through contrast, not size.
- No rounded pill shapes. No shadows. No gradients.

---

## Card Styles

### Standard Card

- Background: `#FFFFFF`
- Border: 1px solid `#E5E5E5`
- Border-radius: 0
- Padding: 0 (image flush) + 24px (content area)
- Shadow: none
- Hover: subtle shadow `0 8px 30px rgba(0,0,0,0.08)`
- Transition: 300ms ease

### Card Image

- Aspect ratio: 4:5 or 1:1
- Images are full-bleed within the card top
- No border-radius on images

### Card Content

- Title: H3 (24px), Playfair Display
- Description: Body Small (14px), Inter, 1.5 line-height
- Price: 14px, gold, right-aligned

### Card Rules

- Cards never float or overlap.
- Cards in a grid are equal height in their row.
- Hover effect is minimal — a soft shadow lift only.
- No animated borders, no flipping, no glass effects.

---

## Border Radius

| Element | Radius |
|---------|--------|
| Buttons | 0 |
| Cards | 0 |
| Inputs | 0 |
| Images | 0 |
| Avatars | 50% (circular, only for testimonials) |

- Luxury is architectural. Sharp corners convey precision.
- The only rounded elements are small circular avatars.

---

## Animation Rules

### Purpose

Animations exist to **guide attention** and **confirm interaction**, not to entertain.

### Allowed Animations

1. **Fade In:** Opacity 0 → 1 on scroll into view. Duration 600ms. Easing: ease-out.
2. **Subtle Slide Up:** translateY(20px) → 0 on scroll. Duration 600ms. Easing: ease-out.
3. **Hover Lift:** Cards lift with soft shadow. Duration 300ms.
4. **Color Transitions:** Buttons and links change color. Duration 300ms.
5. **Image Scale:** Images scale to 1.03 on hover. Duration 700ms.

### Forbidden Animations

- No parallax on every element.
- No clip-path reveals.
- No horizontal scroll sections.
- No pinned scroll sections.
- No floating elements.
- No film grain or noise.
- No watermarks or giant background text.
- No staggered letter animations.
- No rotation effects.
- No bounce or spring physics.

### Animation Timing

- Standard duration: 300ms for hover, 600ms for entrance.
- Standard easing: `ease` or `ease-out`.
- No elastic or bouncy easing.
- Elements should animate only once on scroll (viewport: once).

---

## Icon Style

- Icon library: Lucide React
- Stroke width: 1.5
- Size: 16px for buttons, 18px for labels, 24px for hero accents
- Color: inherits text color or gold accent
- Icons are thin, elegant, and never decorative.

### Icon Usage

- Star ratings: 5 stars, 14px, filled gold
- Contact info: 18px, gold
- Scroll indicator: 24px ChevronDown, white
- Social icons: 18px, white on dark footer

---

## Image Style

### Photography Direction

- High-resolution, professional photography only.
- Lifestyle shots: dining rooms, tables set for service, guests enjoying food (no faces visible).
- Food shots: plated dishes in context, not isolated on white.
- Architectural shots: clean lines, warm lighting, elegant interiors.
- Color grading: warm, natural, slightly desaturated. No heavy filters.

### Image Treatment

- No CSS filters on images beyond slight brightness/contrast for consistency.
- Hero images receive a 30% black overlay for text legibility.
- Images are full-bleed where appropriate, contained within cards otherwise.
- Alt text is descriptive and concise.

### Aspect Ratios

- Hero: 16:9 or full viewport
- Menu cards: 4:5 or 1:1
- Gallery: mix of 16:9 and 1:1
- Chef portrait: 4:5
- About section: 4:5

---

## Section Structure

### Global Page Flow

1. **Navbar** — fixed, transparent, blur on scroll, white solid background when scrolled.
2. **Hero** — 100vh, centered content, headline, description, CTAs, ratings, scroll indicator.
3. **About** — two-column image + text, clean headline, paragraph, link.
4. **Signature Menu** — section header, 4-column card grid, "View Full Menu" button.
5. **Experience** — section header, 3-column feature cards with images.
6. **Chef** — two-column image + text, awards as subtle tags.
7. **Gallery** — section header, clean grid of images.
8. **Testimonials** — section header, 3-column bordered cards.
9. **Reservation** — dark full-width section, centered CTA.
10. **Contact** — two-column info + map, or form + info.
11. **Footer** — dark background, logo, nav links, social icons, copyright.

### Section Header Pattern

Every section header follows this structure:

```
[Label — 12px uppercase gold]
[Heading — H2]
[Optional Description — body text, max-width 600px, centered]
```

- Label and heading are centered for most sections.
- Description is optional and used only when needed.
- Spacing: 16px below label, 24px below heading.

---

## Component Guidelines

### Navigation

- **Position:** fixed at top.
- **Background:** transparent initially; white solid with subtle shadow on scroll.
- **Height:** 80px desktop, 64px mobile.
- **Logo:** left, Playfair Display, 28px desktop.
- **Links:** center, uppercase, 12px, spaced 40px apart.
- **CTA:** right, primary button style, "Reserve Table".
- **Mobile:** hamburger opens full-screen white menu with centered links.

### Hero

- **Height:** 100vh minimum.
- **Background:** full-bleed image, 30% black overlay.
- **Content:** vertically and horizontally centered.
- **Logo:** displayed above headline.
- **Divider:** 64px wide, 1px gold line, centered.
- **Headline:** H1, 56px desktop, centered.
- **Description:** 18px, max-width 600px, centered, white/80.
- **Buttons:** Primary + Secondary, centered, gap 16px.
- **Badges:** 5-star rating + "4.9", "Michelin Inspired", "Open Daily".
- **Scroll indicator:** centered at bottom.

### Cards

- See "Card Styles" above.
- All cards share the same border, padding, and hover behavior.
- No mixed card styles within a section.

### Forms

- Inputs: bottom border only, 1px `#E5E5E5`, no background.
- Focus: border color `#C9A227`.
- Labels: 12px uppercase, 0.2em letter-spacing, light gray.
- Submit: primary button style.
- No floating labels. No rounded inputs.

### Footer

- Background: `#1A1A1A`.
- Top row: logo left, nav center, social right.
- Bottom row: copyright left, legal links right.
- Text: white/60, hover white.
- No giant watermark. No newsletter unless essential.

---

## Responsive Behavior

### Mobile (< 640px)

- Container padding: 24px.
- Hero headline: 36px.
- Multi-column grids become single column.
- Section padding: 64px vertical.
- Navigation collapses to hamburger menu.
- Hero buttons stack vertically.

### Tablet (640px - 1024px)

- Container padding: 40px.
- Hero headline: 48px.
- 4-column grids become 2-column.
- 3-column grids become 2-column or single column.
- Section padding: 96px vertical.

### Desktop (> 1024px)

- Container max-width: 1200px.
- Hero headline: 56px.
- Full grid layouts as designed.
- Section padding: 128px vertical.

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text.
- Focus states visible on all interactive elements.
- Alt text on all images.
- Semantic HTML: `header`, `nav`, `main`, `section`, `footer`, `h1-h6`.
- Buttons are actual `<button>` elements or `<a>` tags with href.
- Reduced motion: respect `prefers-reduced-motion` media query.

---

## Implementation Notes

- Use Tailwind CSS for utility classes but avoid generic template classes.
- Every component should be custom-styled to this system.
- No pre-built UI kits (Material UI, Bootstrap, Chakra).
- Framer Motion is used only for the animations listed in this document.
- React functional components only. No class components.
- Mobile-first CSS approach.
