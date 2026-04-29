# Design Patterns Visualizer — Prototype Spec

> **Scope:** Standalone prototype for all 23 Gang-of-Four design patterns.
> Architecturally separate from the main algorithm visualization platform.
> **Status:** Pre-build — ready to hand to a code editor agent.

---

## Table of Contents

1. [Tech Stack](#1-tech-stack)
2. [Folder & File Structure](#2-folder--file-structure)
3. [Overall Architecture](#3-overall-architecture)
4. [Data Schema](#4-data-schema)
5. [Component Responsibilities](#5-component-responsibilities)
6. [Visual Design System](#6-visual-design-system)
7. [Execution Plan & To-Do List](#7-execution-plan--to-do-list)

---

## 1. Tech Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | **Next.js 15 App Router + TypeScript** | File-based routing maps cleanly to `/patterns/[type]/[slug]`. `generateStaticParams` makes all 23 pages static at build time — no server needed at runtime. |
| Styling | **Tailwind CSS** | Dark mode utility classes, consistent spacing, co-located styles. |
| UI components | **shadcn/ui** | Tabs, Badge, Tooltip, Button — headless and well-styled. No reinventing wheels. |
| Diagrams | **Hand-written SVG** | Full control over per-node highlight state during runtime sequence steps. No library fighting the render loop. |
| Step state | **`useState`** | Each pattern page is self-contained. No global state needed. A `usePatternStepper` hook wrapping `useState(0)` is sufficient. |
| Syntax highlighting | **`shiki`** | Used by shadcn itself. Better output, smaller footprint than `react-syntax-highlighter`. |
| Animation | **CSS transitions only** | Node highlight transitions, step arrow fades. No Framer Motion needed for this prototype. |

### What is deliberately excluded

- **Zustand** — no shared state across pages; not needed.
- **Canvas2D / Recharts / D3** — no bar charts, no ML plots, no animated arrays.
- **Framer Motion** — CSS transitions are sufficient here.
- **Frame Model / `usePlayback`** — that engine is for the main algorithm platform. Patterns use a simple step index, not a pre-computed frame array.

---

## 2. Folder & File Structure

```
design-patterns/
├── app/
│   ├── layout.tsx                        # Root layout — dark theme, font setup
│   ├── page.tsx                          # Home: grid of all 23 patterns by type
│   └── patterns/
│       └── [type]/
│           └── [slug]/
│               └── page.tsx              # Individual pattern page
│
├── components/
│   ├── ClassDiagram.tsx                  # SVG renderer — nodes, edges, active highlights
│   ├── SequenceDiagram.tsx               # Vertical timeline of steps, active arrow
│   ├── NodeDetailPanel.tsx               # Sidebar panel on node click (Structure tab)
│   ├── StepControls.tsx                  # Prev / Next buttons, "step N of M", explanation
│   ├── CodeSandbox.tsx                   # Language tabs + shiki syntax highlighting
│   ├── PatternHeader.tsx                 # Name, type badge, difficulty badge, intent text
│   ├── RelatedPatterns.tsx               # Footer chips linking to other pattern pages
│   └── ui/                              # shadcn/ui generated components (do not edit)
│
├── hooks/
│   └── usePatternStepper.ts             # useState(0) wrapper with boundary checks
│
├── lib/
│   ├── patterns/
│   │   ├── types.ts                     # All shared TypeScript types
│   │   ├── index.ts                     # Exports all 23 PatternDefinitions as a flat array
│   │   ├── creational/
│   │   │   ├── singleton.ts
│   │   │   ├── factory-method.ts
│   │   │   ├── abstract-factory.ts
│   │   │   ├── builder.ts
│   │   │   ├── prototype.ts
│   │   │   └── object-pool.ts
│   │   ├── structural/
│   │   │   ├── adapter.ts
│   │   │   ├── bridge.ts
│   │   │   ├── composite.ts
│   │   │   ├── decorator.ts
│   │   │   ├── facade.ts
│   │   │   ├── flyweight.ts
│   │   │   └── proxy.ts
│   │   └── behavioral/
│   │       ├── observer.ts              # ← BUILD THIS FIRST
│   │       ├── strategy.ts
│   │       ├── command.ts
│   │       ├── iterator.ts
│   │       ├── chain-of-responsibility.ts
│   │       ├── mediator.ts
│   │       ├── memento.ts
│   │       ├── state.ts
│   │       ├── template-method.ts
│   │       ├── visitor.ts
│   │       └── interpreter.ts
│   └── utils.ts                        # getPatternBySlug(), getAllSlugs(), groupByType()
│
├── public/
│   └── og/                             # Open Graph images (optional, post-MVP)
│
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 3. Overall Architecture

### The key architectural difference from the main platform

The main algorithm platform uses a **Frame Model**: the algorithm runs once, returns a `Frame[]` array, and React renders whichever frame index is currently active. This handles BFS, Dijkstra, sorting, etc.

Design patterns **do not use the Frame Model**. There is no algorithm running. Instead, each pattern has two entirely separate things to visualize:

1. **Structural view** — a static class diagram rendered once from data. No steps, no playback.
2. **Runtime sequence view** — a stepped sequence diagram. "State" is just which step number is currently highlighted. A `useState(0)` is all that's needed.

### Data flow

```
lib/patterns/behavioral/observer.ts
        │
        │  exports PatternDefinition
        ▼
lib/patterns/index.ts
        │
        │  re-exports all 23 as allPatterns[]
        ▼
app/patterns/[type]/[slug]/page.tsx
        │
        │  calls getPatternBySlug(slug)
        ▼
┌───────────────────────────────────────────┐
│  PatternPage                              │
│  ├── PatternHeader                        │
│  ├── Tabs                                 │
│  │   ├── Structure tab                   │
│  │   │   ├── ClassDiagram                │
│  │   │   │   (nodes[], edges[],          │
│  │   │   │    no activeNodeIds)          │
│  │   │   └── NodeDetailPanel             │
│  │   │       (on node click)             │
│  │   ├── Runtime sequence tab            │
│  │   │   ├── ClassDiagram                │
│  │   │   │   (activeNodeIds =            │
│  │   │   │    steps[currentStep]         │
│  │   │   │    .highlightNodes)           │
│  │   │   ├── SequenceDiagram             │
│  │   │   │   (actors[], steps[],         │
│  │   │   │    currentStep)               │
│  │   │   └── StepControls                │
│  │   │       (prev/next/explanation)     │
│  │   └── Before/After tab                │
│  │       ├── ClassDiagram (before)       │
│  │       └── ClassDiagram (after)        │
│  ├── CodeSandbox                         │
│  │   (TS / Python / Java / Go tabs)      │
│  └── RelatedPatterns                     │
└───────────────────────────────────────────┘
```

### Static generation

`generateStaticParams` in `app/patterns/[type]/[slug]/page.tsx` calls `getAllSlugs()` and returns all 23 `{ type, slug }` pairs. All pages are built at compile time — no server needed.

### SVG class diagram rendering rules

- Nodes render as `<rect>` + `<text>` stacks: stereotype row (`«interface»`), class name row, horizontal rule, methods rows.
- Each node's `x` and `y` position is manually specified in the `PatternDefinition` data (no auto-layout library).
- Edge types map to specific SVG marker arrowheads:
  - `extends` → solid line + hollow triangle tip
  - `implements` → dashed line + hollow triangle tip
  - `uses` / `association` → solid line + open arrow tip
  - `creates` → dashed line + open arrow tip
- Active nodes (during runtime sequence): `stroke` switches to teal accent, subtle `filter: drop-shadow` glow applied via CSS class.

---

## 4. Data Schema

```typescript
// lib/patterns/types.ts

export type PatternType = 'creational' | 'structural' | 'behavioral'
export type Difficulty = 1 | 2 | 3   // 1=easy, 2=medium, 3=hard

export type ClassNode = {
  id: string
  label: string
  stereotype?: string           // e.g. "«interface»", "«abstract»"
  role: 'abstract' | 'concrete' | 'client' | 'interface'
  methods: string[]
  fields?: string[]
  x: number                    // SVG x position
  y: number                    // SVG y position
  width?: number               // default: 160
}

export type EdgeType = 'extends' | 'implements' | 'uses' | 'creates' | 'association'

export type ClassEdge = {
  id: string
  from: string                 // ClassNode id
  to: string                   // ClassNode id
  type: EdgeType
  label?: string
}

export type Actor = {
  id: string
  label: string
}

export type Step = {
  id: string
  from: string                 // Actor id
  to: string                   // Actor id
  message: string              // e.g. "notify()"
  explanation: string          // plain English description
  highlightNodes: string[]     // ClassNode ids to activate in class diagram
}

export type DiagramData = {
  nodes: ClassNode[]
  edges: ClassEdge[]
}

export type PatternDefinition = {
  metadata: {
    id: string
    name: string
    type: PatternType
    difficulty: Difficulty
    intent: string
    relatedPatterns: string[]  // pattern ids
  }
  structureDiagram: DiagramData
  runtimeSequence: {
    actors: Actor[]
    steps: Step[]
  }
  beforeAfter?: {
    before: DiagramData & { description: string }
    after: DiagramData & { description: string }
  }
  codeExamples: {
    typescript?: string
    python?: string
    java?: string
    go?: string
  }
}
```

---

## 5. Component Responsibilities

### `ClassDiagram.tsx`

```typescript
interface ClassDiagramProps {
  nodes: ClassNode[]
  edges: ClassEdge[]
  activeNodeIds?: string[]      // nodes to highlight (teal glow)
  onNodeClick?: (node: ClassNode) => void
}
```

Renders a hand-written SVG. Width/height derived from the max x+width and max y+height across all nodes. Re-renders only when `activeNodeIds` changes (use `useMemo` for edge paths).

### `SequenceDiagram.tsx`

```typescript
interface SequenceDiagramProps {
  actors: Actor[]
  steps: Step[]
  currentStep: number
}
```

Renders a vertical timeline. Each row is one step. The current step row is teal-highlighted with full opacity. Past steps are at 60% opacity. Future steps are at 20% opacity.

### `usePatternStepper.ts`

```typescript
function usePatternStepper(steps: Step[]) {
  const [currentStep, setCurrentStep] = useState(0)
  return {
    currentStep,
    total: steps.length,
    canNext: currentStep < steps.length - 1,
    canPrev: currentStep > 0,
    next: () => setCurrentStep(s => Math.min(s + 1, steps.length - 1)),
    prev: () => setCurrentStep(s => Math.max(s - 1, 0)),
    reset: () => setCurrentStep(0),
  }
}
```

### `StepControls.tsx`

Receives `{ stepper, explanation }`. Renders:
- `◄ Prev` / `Next ►` buttons (disabled at boundaries)
- `step N of M` counter
- Explanation text in a card below

### `CodeSandbox.tsx`

Language tab bar (TypeScript | Python | Java | Go). Renders only the tabs for which the pattern has code. Uses `shiki` for syntax highlighting with `github-dark` theme.

### `PatternHeader.tsx`

Renders: pattern name (large mono heading) · type badge · difficulty badge (green/amber/red) · one-line intent.

---

## 6. Visual Design System

```css
/* CSS variables — set in app/layout.tsx or globals.css */

--bg-base:     #0f1117;   /* page background */
--bg-surface:  #1a1d27;   /* card / panel background */
--bg-elevated: #222536;   /* node header, code block bg */
--border:      #2a2d3e;   /* all borders */

--text-primary: #e2e8f0;
--text-muted:   #8892a4;
--text-dim:     #4a5568;

--accent:  #00d9b8;       /* teal — active node, current step, links */
--amber:   #f59e0b;       /* secondary highlight */
--danger:  #ef4444;       /* error / conflict states */
--success: #22c55e;       /* easy difficulty badge */
```

**Typography**
- Headings / class names in diagrams: `JetBrains Mono` or `IBM Plex Mono`
- Body text: `Geist Sans` (or system sans fallback)

**Difficulty badges**
- `1` easy → green (`bg-green-900/40 text-green-400 border-green-700`)
- `2` medium → amber (`bg-amber-900/40 text-amber-400 border-amber-700`)
- `3` hard → red (`bg-red-900/40 text-red-400 border-red-700`)

**Active node style** (SVG)
```svg
stroke="#00d9b8"
filter="drop-shadow(0 0 6px rgba(0, 217, 184, 0.4))"
```

---

## 7. Execution Plan & To-Do List

### Phase 0 — Scaffold (do this before any pattern data)

- [ ] `npx create-next-app@latest design-patterns --typescript --tailwind --app`
- [ ] Install shadcn/ui: `npx shadcn@latest init`
- [ ] Add shadcn components: `npx shadcn@latest add tabs badge button tooltip`
- [ ] Install shiki: `npm install shiki`
- [ ] Set up `globals.css` with CSS variables from Section 6
- [ ] Set up `app/layout.tsx` with dark background, font imports (JetBrains Mono + Geist Sans via `next/font`)
- [ ] Create `lib/patterns/types.ts` with all types from Section 4
- [ ] Create `lib/utils.ts` with `getPatternBySlug`, `getAllSlugs`, `groupByType` stubs
- [ ] Create `app/patterns/[type]/[slug]/page.tsx` shell with `generateStaticParams`

---

### Phase 1 — Observer pattern end-to-end (validate the full pipeline)

#### 1A — Data file
- [ ] Create `lib/patterns/behavioral/observer.ts`
  - [ ] Fill `metadata` (id, name, type, difficulty, intent, relatedPatterns)
  - [ ] Fill `structureDiagram.nodes`: Observer (interface), Subject, EmailAlert, SMSAlert — with x/y positions
  - [ ] Fill `structureDiagram.edges`: Subject→Observer (association), EmailAlert→Observer (implements), SMSAlert→Observer (implements)
  - [ ] Fill `runtimeSequence.actors`: Client, Subject, EmailAlert, SMSAlert
  - [ ] Fill `runtimeSequence.steps` (6 steps — see Step Data below)
  - [ ] Fill `codeExamples.typescript` (full Observer implementation)
  - [ ] Fill `codeExamples.python` and `codeExamples.java`

**Observer runtime steps (reference):**

| # | From | To | Message | Explanation | Highlight nodes |
|---|---|---|---|---|---|
| 1 | Client | Subject | `subscribe(emailAlert)` | Client registers EmailAlert as observer | Subject, EmailAlert |
| 2 | Client | Subject | `subscribe(smsAlert)` | Client registers SMSAlert as observer | Subject, SMSAlert |
| 3 | Client | Subject | `setState(newData)` | Client triggers a state change | Subject |
| 4 | Subject | EmailAlert | `update()` | Subject notifies EmailAlert | Subject, EmailAlert |
| 5 | Subject | SMSAlert | `update()` | Subject notifies SMSAlert | Subject, SMSAlert |
| 6 | EmailAlert | EmailAlert | `send()` | EmailAlert reacts by sending an email | EmailAlert |

#### 1B — Hook
- [ ] Create `hooks/usePatternStepper.ts`

#### 1C — Components (build in this order)
- [ ] `components/ClassDiagram.tsx` — SVG renderer, node boxes, edge arrows, activeNodeIds support
- [ ] `components/SequenceDiagram.tsx` — vertical step timeline
- [ ] `components/StepControls.tsx` — prev/next, step counter, explanation card
- [ ] `components/PatternHeader.tsx` — name, badges, intent
- [ ] `components/CodeSandbox.tsx` — shiki-powered language tabs
- [ ] `components/NodeDetailPanel.tsx` — click-to-inspect node sidebar
- [ ] `components/RelatedPatterns.tsx` — footer chips

#### 1D — Page assembly
- [ ] Wire all components into `app/patterns/[type]/[slug]/page.tsx`
- [ ] Test all three tabs (Structure, Runtime sequence, Before/After) with Observer data
- [ ] Test `generateStaticParams` resolves the Observer page correctly

#### 1E — Home page stub
- [ ] `app/page.tsx` — minimal grid showing Observer card, grouped under "Behavioral"

---

### Phase 2 — Remaining 22 patterns (data files only)

Once Observer works, the components don't change — just add data files.

#### Behavioral (9 remaining)
- [ ] `strategy.ts`
- [ ] `command.ts`
- [ ] `iterator.ts`
- [ ] `chain-of-responsibility.ts`
- [ ] `mediator.ts`
- [ ] `memento.ts`
- [ ] `state.ts`
- [ ] `template-method.ts`
- [ ] `visitor.ts`
- [ ] `interpreter.ts`

#### Creational (6)
- [ ] `singleton.ts`
- [ ] `factory-method.ts`
- [ ] `abstract-factory.ts`
- [ ] `builder.ts`
- [ ] `prototype.ts`
- [ ] `object-pool.ts`

#### Structural (7)
- [ ] `adapter.ts`
- [ ] `bridge.ts`
- [ ] `composite.ts`
- [ ] `decorator.ts`
- [ ] `facade.ts`
- [ ] `flyweight.ts`
- [ ] `proxy.ts`

#### Registry
- [ ] `lib/patterns/index.ts` — import and re-export all 23 `PatternDefinition` objects as `allPatterns[]`
- [ ] Update `lib/utils.ts` — implement `getPatternBySlug`, `getAllSlugs`, `groupByType` using `allPatterns`

---

### Phase 3 — Home page & navigation

- [ ] `app/page.tsx` — full grid of all 23 patterns, grouped by type (Creational / Structural / Behavioral)
- [ ] Each card shows: pattern name, difficulty badge, one-line intent, link to pattern page
- [ ] Add "All patterns" quick-jump grid to the bottom of every pattern page (`RelatedPatterns` full mode)
- [ ] Add site header with breadcrumb: `Design Patterns › Behavioral › Observer`

---

### Phase 4 — Polish & QA

- [ ] Verify `generateStaticParams` produces all 23 static pages (`next build` + check output)
- [ ] Keyboard navigation for step controls (arrow keys)
- [ ] Accessible SVG diagrams (`aria-label` on nodes, `role="img"` on diagram container)
- [ ] Responsive check — minimum viable on tablet (1024px+); desktop-first is acceptable for prototype
- [ ] Add `beforeAfter` data for patterns where it adds real value: Mediator, Facade, Adapter, Decorator
- [ ] Verify all `relatedPatterns` ids resolve to real pattern pages (no dead links)
- [ ] Dark mode is the only mode — verify no white flash on page load (`color-scheme: dark` in `<html>`)

---

### Deferred (post-prototype)

- [ ] Search / filter bar on home page
- [ ] Mobile layout for SVG diagrams (pan/zoom on touch)
- [ ] User persistence (favourite patterns, progress tracking)
- [ ] Animation on sequence diagram step transitions (slide-in arrow)
- [ ] Integration with the main algorithm platform (shared nav, shared design tokens)
- [ ] OG images for social sharing per pattern page

---

## Pattern count summary

| Type | Count | Patterns |
|---|---|---|
| Creational | 6 | Singleton, Factory Method, Abstract Factory, Builder, Prototype, Object Pool |
| Structural | 7 | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
| Behavioral | 10 | Chain of Responsibility, Command, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor, Interpreter |
| **Total** | **23** | |

---

*Spec version 1.0 — Design Patterns Prototype. For the full 188-visualization platform architecture, see `algo-viz-platform-memory.md`.*
