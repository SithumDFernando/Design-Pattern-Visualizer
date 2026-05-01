# Design Patterns Visualizer — Prototype Spec

> **Scope:** Standalone prototype for all 23 Gang-of-Four design patterns.
> Architecturally separate from the main algorithm visualization platform.
> **Status:** Implementation in progress — UI/UX Overhaul, Multi-Language, and Responsiveness complete. 9 patterns implemented.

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
| Framework | **Next.js 16 App Router + TypeScript** | File-based routing maps cleanly to `/patterns/[type]/[slug]`. `generateStaticParams` makes all 23 pages static at build time — no server needed at runtime. |
| Styling | **Tailwind CSS + Custom Variables** | Dark mode utility classes, custom CSS variables for a cyberpunk theme. |
| UI components | **shadcn/ui (partial) + Custom** | Used for base components, but heavily customized for the premium tech aesthetic. |
| Diagrams | **Hand-written SVG** | Full control over per-node highlight state during runtime sequence steps. No library fighting the render loop. |
| Step state | **`useState` + Intervals** | `usePatternStepper` hook handles step index, auto-play functionality, and playback speed. |
| Syntax highlighting | **`shiki`** | Used for high-quality syntax highlighting with the `github-dark` theme. |
| Animation | **CSS transitions/keyframes only** | Node highlight transitions, step arrow glows, circuit background animations. No Framer Motion. |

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
│   ├── CircuitDecoration.tsx             # SVG circuit board background decoration
│   ├── ClassDiagram.tsx                  # SVG renderer — nodes, edges, active highlights
│   ├── CodeSandbox.tsx                   # Language tabs + shiki + highlight overlay
│   ├── ComingSoon.tsx                    # "Coming Soon" placeholder for B/A tab
│   ├── HomeButton.tsx                    # Home navigation button
│   ├── NodeDetailPanel.tsx               # Sidebar panel on node click (Structure tab)
│   ├── PatternHeader.tsx                 # Name, type badge, difficulty badge, intent text
│   ├── PatternPage.tsx                   # Main layout container for the two-column split
│   ├── RelatedPatterns.tsx               # Footer chips linking to other pattern pages
│   ├── SequenceDiagram.tsx               # Vertical timeline of steps, active arrow
│   └── ui/                               # shadcn/ui generated components
│
├── hooks/
│   └── usePatternStepper.ts             # Stepper with auto-play interval management
│
├── lib/
│   ├── patterns/
│   │   ├── types.ts                     # All shared TypeScript types
│   │   ├── index.ts                     # Exports all 23 PatternDefinitions as a flat array
│   │   ├── registry.ts                  # Registry API for pattern lookup
│   │   ├── creational/                  # Factory, Abstract Factory, Builder, Singleton (Done)
│   │   ├── structural/                  # Adapter, Decorator (Done)
│   │   └── behavioral/                  # Observer, Strategy, Command (Done)
│   └── utils.ts                        
│
├── docs/                                 # Spec files and walkthroughs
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
2. **Runtime sequence view** — a stepped sequence diagram with auto-play. "State" is the current step number.

### Data flow & Two-Column Layout

```
PatternPage
├── HomeButton (links to /)
├── CircuitDecoration (ambient SVG background)
├── PatternHeader (name, dynamic type badge, intent)
├── Two-column flex row
│   ├── Left: Architecture Panel
│   │   ├── Panel header with inline ViewToggle [Structure] [Sequence] [B / A]
│   │   ├── Structure view (ClassDiagram)
│   │   ├── Sequence view (SequenceDiagram + media controls)
│   │   └── Before/After view (ComingSoon placeholder)
│   └── Right: Code Panel
│       └── CodeSandbox (shiki + highlight overlay synced to sequence step)
└── RelatedPatterns (chips)
```

### Static generation

`generateStaticParams` in `app/patterns/[type]/[slug]/page.tsx` calls `getAllSlugs()` and returns all 23 `{ type, slug }` pairs. All pages are built at compile time — no server needed.

---

## 4. Data Schema

See `docs/specs/SPEC_DATA_SCHEMA.md` for full types.

**Key features:**
- Every step in the `runtimeSequence` includes an optional `codeHighlight: { language, startLine, endLine }` field.
- This highlights the relevant code block during that step, providing synchronized visual feedback between the diagram and the code.

---

## 5. Component Responsibilities

### `PatternPage.tsx`
Handles the two-column split layout and holds the `ViewMode` state (`structure`, `sequence`, `compare`). Passes the pattern data down to the panels.

### `ClassDiagram.tsx`
Renders a hand-written SVG. Nodes render as `<rect>` + `<text>` stacks. Active nodes (during runtime sequence) have their `stroke` switch to teal accent and get a subtle `drop-shadow` glow.

### `SequenceDiagram.tsx`
Renders a full-width vertical timeline. The current step arrow is teal-highlighted with full opacity and glow. Past steps are dimmed. Supports unique marker definitions per step for correct coloring.

### `usePatternStepper.ts`
Manages step index state and an auto-play interval (`setInterval`). Supports play, pause, stop, skip, and configurable playback speed (1s, 2s, 3s).

### `CodeSandbox.tsx`
Language tab bar. Renders syntax highlighted code via `shiki`. If a `highlightLines` prop is passed, renders a `.code-highlight-overlay` div positioned via CSS calculations over the specific lines.

---

## 6. Visual Design System

### Theme: Cyberpunk Tech Aesthetic
See `docs/specs/SPEC_VISUAL_STYLE.md` for complete design tokens.

- **Background:** `#0f1117`
- **Surface:** `#1a1d27` (elevated panels use gradient borders)
- **Accent:** `#00d9b8` (teal for active states, highlights, glows)
- **Typography:** Geist Sans (body), Geist Mono / JetBrains Mono (code/diagrams)

Panels utilize a custom `.cyber-panel` CSS class with masked gradient borders. Animations include `pulse-border` for the Coming Soon card and `circuit-glow` for the background decoration.

---

## 7. Execution Plan & To-Do List

### Phase 0 & 1 — Scaffold & Core Systems (✅ DONE)
- Framework setup, dark mode, custom Cyberpunk CSS variables.
- Implemented `PatternPage` two-column layout.
- Created `ClassDiagram`, `SequenceDiagram`, `CodeSandbox`, and `usePatternStepper`.
- Observer pattern data populated end-to-end.

### Phase 2 — Remaining Patterns (🚧 IN PROGRESS)
- **9 patterns complete** with full data and `codeHighlight` support:
  - Behavioral: Observer, Strategy, Command
  - Creational: Singleton, Builder, Factory Method, Abstract Factory
  - Structural: Adapter, Decorator
- **14 patterns remaining:** Show on home grid as placeholders. Need to generate their `.ts` definition files.

### Phase 3 — Home page & navigation (✅ DONE)
- Home grid groups patterns by type.
- `RelatedPatterns` implemented.
- `HomeButton` implemented for easy navigation.

### Phase 4 — Polish & QA (🚧 IN PROGRESS)
- [x] Accessible SVG diagrams (`aria-label`, `role="img"`).
- [x] Code highlight overlay syncs with sequence steps.
- [x] Responsive layout and scaling for smaller viewports.
- [x] Multi-language support (TypeScript, Python, Java, C++, Go) with mapped code highlight overlays.
- [x] Auto-scrolling synchronization for active states in CodeSandbox and SequenceDiagram.
- [ ] Add real `beforeAfter` data for patterns (currently shows "Coming Soon" placeholder).

---

## Pattern count summary

| Type | Count | Implemented | Remaining |
|---|---|---|---|
| Creational | 6 | 4 | 2 |
| Structural | 7 | 2 | 5 |
| Behavioral | 10 | 3 | 7 |
| **Total** | **23** | **9** | **14** |

---

*Spec version 2.0 — Design Patterns Prototype (Updated for Cyberpunk UI/UX).*
