# Component Architecture

## Page layout (two-column split)
```
PatternPage
├── HomeButton (links to /)
├── CircuitDecoration (ambient SVG background, top-right corner)
├── PatternHeader (name, dynamic type badge, intent)
├── Two-column flex row
│   ├── Left: Architecture Panel (cyber-panel)
│   │   ├── Panel header with inline view-toggle
│   │   │   └── ViewToggle: [Structure] [Sequence] [B / A]
│   │   ├── Structure view
│   │   │   ├── ClassDiagram (SVG — receives nodes[], edges[], onNodeClick)
│   │   │   └── NodeDetailPanel (appears when a node is clicked)
│   │   ├── Sequence view
│   │   │   ├── SequenceDiagram (actors[], steps[], currentStep)
│   │   │   ├── StepControls (media-player: ⏮ ◀ ▶/⏸ ▶▶ ⏭ ⏹ + speed selector)
│   │   │   └── ExplanationCard (current step explanation text)
│   │   └── Before/After view
│   │       └── ComingSoon (placeholder component)
│   └── Right: Code Panel
│       └── CodeSandbox (language tabs + syntax-highlighted code + line highlight overlay)
└── RelatedPatterns (chips linking to other pattern pages)
```

## HomeButton
- SVG house icon + "Home" text
- Links to `/` via Next.js `<Link>`
- CSS class: `.home-btn` with hover glow effect

## CircuitDecoration
- Purely decorative SVG circuit board pattern
- Positioned `absolute top-0 right-0`, opacity 0.4
- Animated junction nodes with staggered `circuit-glow` keyframes
- `aria-hidden="true"` — not accessible content

## ComingSoon
- Centered card with construction icon SVG
- "Coming Soon" heading + descriptive text
- Pulsing border animation (`.coming-soon-card`)
- Used as placeholder for the Before/After tab

## ClassDiagram props
```typescript
interface ClassDiagramProps {
  nodes: ClassNode[]
  edges: ClassEdge[]
  activeNodeIds?: string[]    // highlighted in teal/amber
  onNodeClick?: (node: ClassNode) => void
}
```

## SVG rendering rules
- Nodes: `<rect>` + `<text>` stack (stereotype label, class name, divider line, methods)
- Edge types:
    extends      → hollow triangle arrowhead
    implements   → dashed line + hollow triangle
    uses         → open arrowhead
    creates      → dashed + open arrowhead
    association  → simple arrow
- Active nodes: stroke switches to accent color, subtle glow filter applied
- Layout: positions are manually specified in each PatternDefinition (x, y on node)
- Accessibility: The `<svg>` root must include `role="img"` and `aria-label="Class Diagram"`.

## SequenceDiagram props
```typescript
interface SequenceDiagramProps {
  actors: Actor[]
  steps: Step[]
  currentStep: number
}
```
- Full-width responsive SVG with `viewBox` + `preserveAspectRatio="xMidYMin meet"`
- Actor header boxes: first actor gets teal-tinted background, others get default surface color
- Actor labels include role subtitle (smaller text above the name)
- Vertical lifelines: dashed lines, 1.5px width, 0.6 opacity
- Active step arrow: teal colored with `drop-shadow` glow filter
- Past steps: dimmed to 0.6 opacity
- Future steps: faint at 0.25 opacity
- Each step gets a unique SVG `<marker>` for proper per-step coloring
- Self-referencing arrows: rendered as bezier curve loops with `markerEnd`
- Message labels: monospace font, centered with background rect
- **Auto-scrolling**: The container automatically scrolls so the active step arrow is vertically centered.
- Accessibility: `role="img"` and `aria-label="Sequence Diagram"`

## StepControls (media-player style)
| Button | Icon | Action |
|---|---|---|
| Skip to start | ⏮ | Reset to step 0 |
| Previous | ◀▎ | Go back one step |
| Play/Pause | ▶ / ⏸ | Auto-advance on timer |
| Next | ▎▶ | Go forward one step |
| Skip to end | ⏭ | Jump to last step |
| Stop | ⏹ | Reset to step 0 + stop auto-play |

- Speed selector: 1s / 2s (default) / 3s buttons
- Step counter: "Step N of M" (tabular-nums font variant)
- CSS class: `.step-controls`
- All icons are inline SVGs — no icon library dependency

## usePatternStepper hook
```typescript
const {
  currentStep, total, canNext, canPrev,
  isPlaying, playbackSpeed,
  next, prev, goToStep,
  play, pause, stop,
  skipToStart, skipToEnd,
  setPlaybackSpeed
} = usePatternStepper(steps)
```
- `play()`: starts `setInterval` auto-advancing steps; restarts from 0 if at end
- `pause()`: stops interval
- `stop()`: stops interval + resets to step 0
- Auto-pauses when reaching the last step
- `setPlaybackSpeed(ms)`: updates interval duration (default 2000ms)
- Interval cleanup on unmount via `useRef` + `useEffect`

## CodeSandbox props
```typescript
interface CodeSandboxProps {
  codeExamples: CodeExamples
  codeHighlight?: CodeHighlight
}
```
- Uses `shiki` with theme `github-dark` for syntax highlighting
- Auto-detects available languages from `codeExamples` keys, rendering a custom dropdown menu for language selection.
- Remembers user's selected language using `localStorage`.
- When `codeHighlight` provides a line range for the active language, renders a `.code-highlight-overlay` div:
  - Semi-transparent teal background + 3px left border
  - Dynamic DOM sizing calculates exact `top` and `height` based on line elements.
  - Smooth CSS transition on `top` and `height` (0.3s ease)
  - **Auto-scrolling**: Container automatically scrolls so the active highlighted code remains visible.
- Line height constant: ~20.8px (13px font × 1.6 line-height)