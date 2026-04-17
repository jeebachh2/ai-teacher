# Design Brief — AI Teacher Platform

## Aesthetic Direction
Educational tech: accessible, energetic, trustworthy. Premium digital learning environment with clean depth and visual progress indicators.

## Color Palette
| Role | OKLCH | Light | Dark | Purpose |
|------|-------|-------|------|---------|
| Primary | 0.52 0.10 262 | Indigo | Bright Indigo | Knowledge, primary actions, course navigation |
| Secondary | 0.60 0.08 190 | Teal | Bright Teal | AI insights, tech signals, lesson hints |
| Accent | 0.78 0.13 80 | Gold | Warm Gold | Achievement, progress completion, unlocked state |
| Neutral | 0.99/0.12 | White | Dark Charcoal | Backgrounds, content areas |
| Muted | 0.94/0.25 | Light Grey | Dark Grey | Secondary content, disabled states |
| Destructive | 0.55 0.22 25 | Red-orange | Coral | Errors, warnings |

## Typography
| Use | Font | Weight | Scale |
|-----|------|--------|-------|
| Display (headings, course titles) | General Sans | 700, 600 | 32px, 24px, 20px |
| Body (lesson content, chat) | DM Sans | 400, 500 | 16px, 14px |
| Mono (code, timestamps) | System mono | 400 | 12px, 13px |

## Structural Zones
| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card` with `border-b` | Navigation, course search, auth |
| Sidebar | `bg-sidebar` with teal highlights | Course list, progress, enrollment status |
| Main Content | `bg-background` | Lesson player, video placeholder |
| Chat Panel | `bg-card` with rounded bubbles | AI doubt solver, conversation flow |
| Progress Indicator | Gold badges with checkmarks | Visual reward, course milestone |
| Footer | `bg-muted/30` with `border-t` | Copyright, links |

## Component Patterns
- **Course Cards**: Elevated shadow, rounded corners, progress circle overlay (gold badge)
- **Lesson Player**: Dark card with centered play icon; seamless video embed area
- **Chat Messages**: User (indigo, right-aligned, rounded-br-none), AI (teal, left-aligned, rounded-bl-none)
- **Buttons**: Primary (indigo), Secondary (teal outline), Destructive (red)
- **Input Fields**: Soft rounded, teal ring on focus
- **Progress Indicators**: Circular badge (accent gold), percentage text, checkmark on complete

## Shape Language
- Border radius: 0.75rem (12px) default; 1.5rem (24px) for chat bubbles; 0 for edges
- Spacing: 8px grid, consistent 24px/32px section padding
- Shadows: Subtle (0.06 alpha) for depth, medium (0.08 alpha) for floating cards

## Motion & Interaction
- Smooth transitions: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- Button hover: Primary indigo → slightly brighter indigo with elevated shadow
- Chat messages: Fade-in on arrival, subtle slide-up
- Progress badges: Pulse animation on completion

## Signature Detail
Gold accent badges with checkmarks represent achievement milestones. Each course section shows circular progress (indigo ring, gold fill). Completed lessons show teal checkmark with warm glow — the app feels rewarding, not just informative.

## Constraints
- No full-page gradients; depth via layered cards only
- Teal secondary used sparingly — only for AI-specific elements and lesson hints
- Chart colors map to primary/secondary/accent for data viz consistency
- Dark mode: raised lightness on foreground to protect readability at small sizes
