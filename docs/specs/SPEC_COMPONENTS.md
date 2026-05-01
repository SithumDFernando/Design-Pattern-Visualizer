# Component Architecture

## Page layout
PatternPage
├── PatternHeader (name, type badge, difficulty, intent)
├── Tabs: [Structure] [Runtime sequence] [Before / after]
│   ├── Structure tab
│   │   ├── ClassDiagram (SVG — receives nodes[], edges[], activeNodeIds[])
│   │   └── NodeDetailPanel (appears when a node is clicked)
│   ├── Runtime tab
│   │   ├── ClassDiagram (same component, activeNodeIds = step.highlightNodes)
│   │   ├── SequenceDiagram (actors[], steps[], currentStep)
│   │   └── StepControls (prev/next, "step N of M", explanation text)
│   └── Before/After tab
│       ├── ClassDiagram (before state)
│       └── ClassDiagram (after state)
├── CodeSandbox (language tabs + syntax-highlighted code)
└── RelatedPatterns (chips linking to other pattern pages)

## ClassDiagram props
interface ClassDiagramProps {
  nodes: ClassNode[]
  edges: ClassEdge[]
  activeNodeIds?: string[]    // highlighted in teal/amber
  onNodeClick?: (node: ClassNode) => void
}

## SVG rendering rules
- Nodes: <rect> + <text> stack (stereotype label, class name, divider line, methods)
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
interface SequenceDiagramProps {
  actors: Actor[]
  steps: Step[]
  currentStep: number
}
Renders as a vertical timeline. Active step's arrow is accent-colored.
Past steps are dimmed. Future steps are very faint.
- Arrow routing: Backward-flowing messages automatically rotate the `markerEnd` left (due to `orient="auto"`). `markerStart` is redundant and must not be used to avoid double arrowheads.
- Self-referencing: Rendered as a bezier curve loop with a standard `markerEnd` arrowhead.
- Accessibility: The `<svg>` root must include `role="img"` and `aria-label="Sequence Diagram"`.

## usePatternStepper hook
const { currentStep, next, prev, total, canNext, canPrev } = usePatternStepper(steps)
— just wraps useState(0) with boundary checks.

## CodeSandbox
- Uses `shiki` to generate syntax-highlighted HTML.
- Language keys (`availableLanguages`) derived from `codeExamples` must be memoized with `useMemo` to prevent `Maximum update depth exceeded` infinite loops when passed as dependencies to `useEffect`.