# Design System — bracelet-shop.fr

## Aesthetic Direction
Quiet luxury. Typographie française. Beaucoup d'air.
Références : Milapoint, Agete Japan, Atelier Paulin Paris.
Pas de bling. Pas de Pandora. Joaillerie conceptuelle.

## Colors
```
--bg:         #FAF8F5   /* off-white base */
--white:      #FFFFFF   /* pure white for hero */
--text:       #1A1A1A   /* deep charcoal */
--text-light: #6B6B6B   /* secondary text */
--gold:       #C9A84C   /* accent — use sparingly */
--contrast:   #111111   /* manifesto section bg */
--border:     #E8E4DE   /* subtle dividers */
```

## Typography
- **Headlines**: Cormorant Garamond — tall, thin, italic. Font size 48–96px. Tracking normal. Line height tight.
- **Nav / Labels**: Cormorant Garamond small caps, letter-spacing 0.15em, 11–13px
- **Body / Prices**: Inter Light (300), 14–16px, line-height 1.7
- **Micro labels**: Inter Light, uppercase, 10–11px, tracking 0.2em

## Signature Element
Single `<hr>` — `1px solid #C9A84C`, full width, no margin variation. Sections breathe around it.

## Spacing
Generous. 80–120px vertical padding per section. Never crowded.

## Layout
- Max-width: 1200px centered
- Product grid: max 3 columns
- No rounded corners (0px border-radius on cards/buttons)
- Hover states: gold underline, never filled backgrounds on nav

## Motion
- Scroll reveal: fade-up, 0.6s ease, staggered
- Hover: color transitions 0.2s ease, no bounces

## Anti-patterns
- No shadows
- No gradients
- No pastel accents
- No rounded corners
- No emoji in copy
- No exclamation marks
