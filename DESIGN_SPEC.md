# Play Bae Cafe — Design Specification & Architecture Blueprint

Derived from a structural, typographic, chromatic, and motion audit of **Crav Burgers** (`cravburgers.shop`, Awwwards Site of the Day — June 13, 2026) and adapted for **Play Bae Cafe** (Besant Nagar & Thoraipakkam, Chennai).

---

## 1. Layout & Section Architecture
- **Spacing Scale & Rhythm**: Viewport-proportional editorial padding (`.self { padding: 8vw 2.5vw }` desktop, `16vw 4vw` below `1025px`) with generous breathing room and alternating surface blocks (`#f5e3cd` cream canvas ↔ `#ffd750` mustard stage separated by organic SVG waves).
- **Navigation**: Fixed full-width top bar (`z-999`) with 3 clean zones: single-line `PLAY BAE` wordmark left, 4 single-line links (`Games`, `Art`, `Menu`, `Locations`), and primary `Reserve` action + rolling-label `Menu` toggle opening a `#f91814` rounded dropdown (`rounded-[1.2vw]`) on mobile/toggle.
- **Section Order**:
  1. **Preloader**: Full-screen `#f91814` curtain stacking tabletop & art pieces, `#ffd750`/`#fff`/`#60a905` confetti burst, live status line, and bottom `#ffd750` progress bar.
  2. **Hero (`#hero`)**: Full-viewport centered composition with `22vw` red stroked headline (`PLAY BAE`), two tilted `Modak` kickers (`BOARD · ART` / `EAT · PLAY`), centered floating tabletop feast cutout with mouse parallax, overlapping mustard `CAFE` wordmark, dual corner narrative blurbs, and organic SVG blob CTA buttons (`Reserve a Table`, `Order Online`).
  3. **About & Concept (`#about`)**: Centered giant stacked `heading300` (`PUT PHONES DOWN / PLAY MORE. SCROLL LESS.`), peelable vinyl mascot sticker, and 3-card tilted polaroid photo fan (`-5deg`, `0deg`, `+5deg`).
  4. **Board Games (`#games`)**: Adapts the `#ingredients` parallax stage (`250+ TITLES` surrounded by floating SVG dice, meeples, cards, and hourglass) + 5 interactive category cards (`Party`, `Strategy`, `Classics`, `Couples`, `Family`) with checkered red/white hover ribbon and game explorer.
  5. **Art Studio & Occasions (`#art-studio`)**: Wavy cream-to-mustard `#ffd750` transition with animated dashed SVG winding journey path, scroll-linked traveling paintbrush, 5 real-photo studio/cafe stations, and `"Perfect For…"` occasion callouts (`Dates`, `Birthdays`, `Friends`, `Family`, `Corporate Teams`).
  6. **Menu Highlights (`#menu`)**: Filterable 3-column dish card grid (`rounded-[2vw] bg-white`) featuring the signature 12-column red/white checkerboard ribbon slide-out on hover, tabular `₹` pricing, and quick order/reserve trigger.
  7. **Reviews & Social Proof (`#reviews`)**: Highlighted `4.6★ Google · 360+ Reviews` strip and featured customer testimonials.
  8. **Instagram Gallery (`#gallery`)**: Interactive `@playbae.cafe` photo grid with full-resolution lightbox preview.
  9. **Locations & Contact (`#locations`)**: Signature `#cta` split (`Come Play With Us` + peelable sticker + tall sea-facing terrace visual) followed by Besant Nagar & Thoraipakkam branch cards with live Google Maps embeds, hours (`11 AM – 11 PM`), phone, email, and Zomato/Swiggy Dineout booking links.
  10. **Marquee Ticker & Animated Footer**: Continuous `"BOARD GAMES • ART • EAT • REPEAT"` kinetic ticker above the `cravburgers`-style footer with rolling link hovers, hairline rule, and `30vw` stroked `PLAY BAE` wordmark with scroll-triggered juggling props.

---

## 2. Typography
- **Display Accent & Badges**: `'Modak'` (Google Fonts, 400) — chunky bubbly retro display used for brand wordmark, tilted kickers, location labels, and giant footer accents.
- **Headings & Narrative Copy**: `'Mouse Memoirs'` (Google Fonts, 400) — tall, friendly hand-lettered condensed sans matching the `cravburgers.shop` characterful voice.
- **Tabular Details & Fine Print**: `'DM Sans'` (Google Fonts, 400–700) — crisp legibility for ₹ prices (`tabular-nums`), street addresses, hours, and modal forms.
- **Scale & Stroke**:
  - `.heading600`: `28vw` desktop / `26vw` mobile (footer brand mark)
  - `.heading300`: `clamp(3.2rem, 11vw, 12rem)` (section display titles)
  - `.heading180`: `clamp(2.2rem, 7vw, 7.5rem)`
  - `.text60`: `clamp(1.4rem, 2.6vw, 2.8rem)`
  - `.text40`: `clamp(1rem, 1.45vw, 1.75rem)`
  - Outlined type uses `-webkit-text-stroke` + `paint-order: stroke fill` in `#ffffff` (`.text-stroke`, `.text-stroke-180`, `.text-stroke-small`) and translucent amber (`#f4a8044d`) on mustard backgrounds.

---

## 3. Color Palette
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--beige` | `#f5e3cd` | Primary warm parchment canvas (60%) |
| `--red` | `#f91814` | Brand display headlines, primary blob CTAs, checkerboard accents |
| `--mustard` | `#ffd750` | Art Studio journey canvas, progress bar, confetti accents |
| `--mustard-dark` | `#f4a804` | Overlapping hero wordmark, tilted kickers, warm borders |
| `--black` | `#1b1b1b` | Primary readable ink & dark UI accents |
| `--maroon` | `#4c0016` | Deep contrast strokes & preloader accents |
| `--lime` | `#60a905` | Playful board-game meeple & veg indicator accent |
| `--white` | `#ffffff` | Text-stroke outlines, menu card surfaces, sticker borders |

---

## 4. Imagery Style
- Saturated, warm wood-and-terracotta editorial cafe photography paired with high-contrast cutout props (`rounded-[2vw]` / `rounded-[4%]` polaroid tilts).
- Real Play Bae Cafe photography (interiors, sea-facing Elliot's Beach balcony, ceramic painting, board game nights, pizzas, onion rings) bundled locally alongside studio food cutouts.

---

## 5. Animations & Interactions
- **Preloader**: Sequenced spring drop-ins (`cubic-bezier(0.22, 1, 0.36, 1)`) for 6 tabletop layers + particle burst + linear progress bar + smooth slide-up exit.
- **Rolling Nav & Footer Links**: Dual-span vertical `translateY(-100%)` hover swap (`300ms`).
- **Word Pop-In (`PopText`)**: Intersection-triggered staggered word reveal (`scale: 0.72 -> 1`, `y: 28 -> 0`, spring stiffness `240`, damping `18`).
- **Scroll Parallax**: Continuous `useScroll` + `useTransform` drift on hero centerpiece, floating game pieces, traveling paintbrush along the SVG path, and footer juggling props.
- **Interactive Hover Physics**: Organic SVG blob CTA scale (`1.05`), checkerboard ribbon slide-out (`cubic-bezier(0.4, 1.6, 0.7, 0.95)`), and CSS clip-path peelable vinyl sticker.
- **Reduced Motion**: Global `@media (prefers-reduced-motion: reduce)` and `MotionConfig reducedMotion="user"` compliance.

---

## 6. Responsive Breakpoints
- Primary responsive split at `1025px` (`max-lg` / `md`) matching `cravburgers.shop` (`vw` fluid scaling on desktop, readable `rem`/`vw` clamps on mobile):
  - Multi-column grids (`3-col` menu/polaroids, `2-col` locations/CTA) stack cleanly into `1-col` mobile cards with ≥44px touch targets.
  - Winding horizontal-offset desktop art journey swaps to a vertical central-spine trail on `<1025px`.
