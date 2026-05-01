# Visual Style Guide

## Theme: Cyberpunk Tech Aesthetic (dark, high-contrast)

### Color System (CSS custom properties in `globals.css`)
| Token | Value | Usage |
|---|---|---|
| `--bg-base` | `#0f1117` | Page background |
| `--bg-surface` | `#1a1d27` | Card/panel backgrounds |
| `--bg-elevated` | `#222536` | Elevated surfaces, node details |
| `--bg-panel` | `#161b22` | Code panel header |
| `--border` | `#2a2d3e` | Default borders |
| `--border-glow` | `#00d9b833` | Subtle teal border glow |
| `--text-primary` | `#e2e8f0` | Primary text |
| `--text-muted` | `#8892a4` | Secondary/muted text |
| `--text-dim` | `#4a5568` | Disabled/dim text |
| `--accent` | `#00d9b8` | Teal — active nodes, current step, highlights |
| `--accent-dim` | `rgba(0, 217, 184, 0.15)` | Teal background tint |
| `--accent-glow` | `rgba(0, 217, 184, 0.4)` | Hover glow shadows |
| `--amber` | `#f59e0b` | Warning/secondary highlight |
| `--danger` | `#ef4444` | Error/conflict states |
| `--success` | `#22c55e` | Success states |

## Typography
- Heading font: System sans (Geist Sans via Next.js)
- Code font: Geist Mono / JetBrains Mono (monospace)
- Body font: System sans

## Panel system (`.cyber-panel`)
- Background: `var(--bg-surface)`
- Border: 1px solid `var(--border)`, rounded 12px
- `::before` pseudo-element: gradient border overlay (135deg teal-to-transparent)
  using `mask-composite: exclude` for the glow-border effect
- Panel header (`.panel-header`): flex row with title + inline controls, bottom border, `flex-wrap` for responsive mobile scaling

## View toggle (`.view-toggle`)
- Container: `var(--bg-base)` background, rounded 8px, 3px padding, bordered
- Buttons: rounded 6px, 13px font, transition on hover
- Active state: surface background + subtle box-shadow

## Step controls (`.step-controls`)
- Container: elevated background, rounded 10px, bordered, `flex-wrap` and centered content to prevent crowding on small screens
- Icon buttons (`.step-btn`): 36×36px, rounded 8px, bordered
- Hover: teal border + teal text + glow shadow
- Play button (`.play-btn`): 40×40px, teal-tinted background
- Speed selector: nested button group (`.speed-selector` + `.speed-btn`)
- Step counter: tabular-nums variant, muted text, 80px min-width

## Code highlight overlay (`.code-highlight-overlay`)
- Semi-transparent teal background: `rgba(0, 217, 184, 0.08)`
- 3px left border in accent color
- Right side border-radius: 4px
- Smooth CSS transition: `top 0.3s ease, height 0.3s ease, opacity 0.3s ease`
- `pointer-events: none` — doesn't interfere with code selection

## ClassDiagram node style
- Rounded rect, border 1px `#2a2d3e`
- Header section: slightly lighter bg (`#222536`), class name in mono font
- Methods section: smaller font, dimmed color
- Active state: `border-color: #00d9b8`, `box-shadow: 0 0 12px rgba(0, 217, 184, 0.3)`
- Responsive: SVG features `minWidth` to enforce horizontal scrolling over illegible squishing on mobile devices.

## SequenceDiagram style
- First actor (subject/main): teal-tinted background (`#1a2d28`), teal border
- Other actors: default surface background, default border
- Lifelines: 1.5px dashed, `#2a2d3e`, 0.6 opacity
- Active step arrow: teal stroke, 2px width, `drop-shadow` glow
- Past steps: 0.6 opacity, muted colors
- Future steps: 0.25 opacity, dim colors
- Message labels: monospace font, centered on background rect with rounded corners
- Responsive: SVG sets `minWidth` equal to the total calculated width to trigger horizontal overflow rather than unreadable scaling on narrow screens.

## Difficulty badges
- 1 (easy): `bg-green-900/50 text-green-400 border-green-700`
- 2 (medium): `bg-amber-900/50 text-amber-400 border-amber-700`
- 3 (hard): `bg-red-900/50 text-red-400 border-red-700`

## Type badges
- Creational: `bg-blue-900/50 text-blue-400 border-blue-700`
- Structural: `bg-purple-900/50 text-purple-400 border-purple-700`
- Behavioral: `bg-teal-900/50 text-teal-400 border-teal-700`
- Dynamic: badge text changes per view mode (e.g., "Sequence Interaction" in sequence view)

## Animations
| Animation | Duration | Usage |
|---|---|---|
| `pulse-border` | 3s ease-in-out infinite | ComingSoon card border |
| `circuit-glow` | 4s ease-in-out infinite | Circuit decoration nodes |
| CSS transitions | 0.2s ease | Buttons, hover states |
| Code highlight | 0.3s ease | Highlight overlay position |

## Code tabs
- Dark background (`var(--bg-panel)`)
- Syntax theme: `github-dark` (via shiki)
- Active language tab: teal text + teal/10% background
- Font: 13px, line-height 1.6

## Scrollbar styling
- Width: 6px
- Track: transparent
- Thumb: `var(--border)`, rounded 3px
- Thumb hover: `var(--text-dim)`

## Home button (`.home-btn`)
- Inline-flex with SVG house icon + "Home" text
- 13px font, 8px border-radius, surface background
- Hover: teal text + teal border + glow shadow