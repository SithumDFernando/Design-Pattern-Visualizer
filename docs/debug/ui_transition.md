# UI/UX Overhaul — Transition to Cyberpunk Tech Aesthetic

Transition the Design Pattern Visualizer from its current functional-but-plain dark UI to the premium cyberpunk/tech-inspired design shown in the mockup screenshots.

---

## Decisions (from user feedback)

| Question | Decision |
|---|---|
| Code highlight data scope | Add `codeHighlight` to **all 9 existing patterns** |
| Auto-play interval | **Configurable** — default 2s, user can adjust |
| Home page redesign | **Keep as-is** for now |
| Before/After tab | Keep as a tab option → shows a **"Coming Soon"** placeholder component |
| Home button | Add a **home button** component in the top-left corner of the pattern page |

---

## Proposed Changes

### 1. Type System Update

#### [MODIFY] [types.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/types.ts)

Add `codeHighlight` field to the `Step` interface:

```typescript
export interface CodeHighlight {
  language: 'typescript' | 'python' | 'java' | 'go';
  startLine: number;
  endLine: number;
}

export interface Step {
  // ... existing fields
  codeHighlight?: CodeHighlight;
}
```

---

### 2. Global Styles & Ambient Decoration

#### [MODIFY] [globals.css](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/app/globals.css)

- Add CSS custom properties for the cyberpunk design system
- Add utility classes for panel glow effects, cyberpunk borders
- Style the media-player step controls
- Add code highlight animation/glow classes
- Add ambient background styles

#### [NEW] [CircuitDecoration.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/CircuitDecoration.tsx)

- SVG-based circuit board decoration component
- Positioned as a subtle background element in the top-right corner
- Uses teal/cyan accent lines with glowing connection nodes
- Purely decorative, no interactivity

---

### 3. Home Button Component

#### [NEW] [HomeButton.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/HomeButton.tsx)

- Small icon button (house icon or ← arrow) in the top-left corner of every pattern page
- Links to `/` (home page)
- Subtle hover glow matching the cyberpunk theme
- Uses a simple SVG icon — no icon library needed

---

### 4. Layout Restructuring (Core Change)

#### [MODIFY] [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx)

Restructure from stacked layout → **two-column split**:

```
┌── HomeButton ─────────────────────────────────────────────────┐
│  Observer  [Behavioral]                                        │
│  Define a one-to-many dependency so all dependents...          │
├────────────────────────────────┬───────────────────────────────┤
│  Architecture                  │  Code Examples                │
│  ┌─────────┬──────────┬──────┐│  ┌──────┬──────┬────┬───┐    │
│  │Structure│ Sequence │B / A ││  │  TS  │  Py  │Java│ Go│    │
│  └─────────┴──────────┴──────┘│  └──────┴──────┴────┴───┘    │
│                                │                               │
│  ┌──────────────────────┐     │  ┌───────────────────────┐    │
│  │                      │     │  │  from abc import ABC   │    │
│  │   Class Diagram      │     │  │  class Observer(ABC):  │    │
│  │   or                 │     │  │    @abstractmethod     │    │
│  │   Sequence Diagram   │     │  │    def update(self):   │    │
│  │   or                 │     │  │      pass              │    │
│  │   "Coming Soon"      │     │  │                        │    │
│  └──────────────────────┘     │  │  ┌─ highlight ──────┐  │    │
│                                │  │  │ def notify(self):│  │    │
│  ┌─ Step Controls (seq only)─┐│  │  │   ...            │  │    │
│  │ ⏮ ◀ ▶/⏸ ▶▶ ⏭ ⏹ 4 of 6  ││  │  └─────────────────┘  │    │
│  └───────────────────────────┘│  └───────────────────────┘    │
└────────────────────────────────┴───────────────────────────────┘
```

**Specific changes:**
- Remove the top-level `<Tabs>` component (Structure / Runtime Sequence tabs)
- Add a `viewMode` state: `'structure' | 'sequence' | 'before-after'`
- Render inline toggle buttons ("Structure" / "Sequence" / "B / A") **inside** the Architecture panel header
- Architecture panel (left ~55%) + Code panel (right ~45%) sit side-by-side in a `flex` row
- In **Structure mode**: render `<ClassDiagram>` with node click → detail panel
- In **Sequence mode**: render `<SequenceDiagram>` full-width + step controls at bottom + explanation card
- In **Before/After mode**: render a `ComingSoon` placeholder component
- Header badge text changes: "Behavioral" in structure mode → "Sequence Interaction" in sequence mode
- Add `<HomeButton />` to the top-left before the header
- Pass `highlightLines` and `activeLanguage` down to `<CodeSandbox>` from the current step's `codeHighlight`

---

### 5. "Coming Soon" Placeholder

#### [NEW] [ComingSoon.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/ComingSoon.tsx)

- Centered card with an icon (🚧 or construction-style SVG)
- "This feature is coming soon" message text
- Subtle pulsing animation on the accent border
- Styled to fit within the Architecture panel area

---

### 6. Step Controls Redesign

#### Within [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx)

Replace "Previous / Step N of M / Next" with **media-player-style icon controls**:

| Button | Icon | Action |
|---|---|---|
| Skip to start | ⏮ | Reset to step 0 |
| Previous | ◀▎ | Go back one step |
| Play/Pause | ▶ / ⏸ | Auto-advance on timer (configurable) |
| Next | ▎▶ | Go forward one step |
| Skip to end | ⏭ | Jump to last step |
| Stop | ⏹ | Reset to step 0 and stop auto-play |

- "Step N of M" text counter in the center
- Dark rounded panel with border, icon buttons with hover glow
- Auto-play speed defaults to 2s, with a small speed selector (1s / 2s / 3s)

---

### 7. Auto-play in usePatternStepper

#### [MODIFY] [usePatternStepper.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/hooks/usePatternStepper.ts)

Extend with auto-play capability:

```typescript
interface UsePatternStepperResult {
  // ... existing fields
  isPlaying: boolean;
  playbackSpeed: number;       // in ms (default 2000)
  play: () => void;
  pause: () => void;
  stop: () => void;            // pause + reset to 0
  skipToStart: () => void;
  skipToEnd: () => void;
  setPlaybackSpeed: (ms: number) => void;
}
```

- `useEffect` with `setInterval` that auto-advances when `isPlaying === true`
- Auto-pause when reaching the last step
- Cleanup interval on unmount

---

### 8. Code Highlight Sync

#### [MODIFY] [CodeSandbox.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/CodeSandbox.tsx)

- Accept new optional props: `highlightLines?: { startLine: number; endLine: number }` and `activeLanguage?: string`
- When `activeLanguage` is provided, auto-switch to that language tab
- When `highlightLines` is provided, render a teal glow overlay on the specified line range
- The highlight is a semi-transparent teal box positioned over the relevant lines using calculated offsets (line height × line number)
- Smooth CSS transition when highlight changes between steps

---

### 9. Sequence Diagram Full-Width Upgrade

#### [MODIFY] [SequenceDiagram.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/SequenceDiagram.tsx)

- Diagram takes **full width** of the Architecture panel (not squeezed into a sidebar anymore)
- Actor header boxes get distinct colored backgrounds:
  - Subject/main actor: darker teal-tinted background
  - Observers/secondary actors: slightly different shade
- Actor labels include role subtitle where available (e.g., "Observer\nEmailAlert")
- More prominent vertical lifelines (slightly thicker, more visible dashes)
- Active step arrow has a stronger teal glow effect
- Better spacing between steps for readability
- Make the SVG responsive — use `viewBox` + percentage-based width

---

### 10. Add codeHighlight Data to All 9 Patterns

#### [MODIFY] All 9 pattern data files:

| File | Pattern |
|---|---|
| [observer.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/behavioral/observer.ts) | Observer |
| [strategy.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/behavioral/strategy.ts) | Strategy |
| [command.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/behavioral/command.ts) | Command |
| [singleton.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/singleton.ts) | Singleton |
| [builder.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/builder.ts) | Builder |
| [factory.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/factory.ts) | Factory Method |
| [abstract-factory.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/abstract-factory.ts) | Abstract Factory |
| [adapter.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/structural/adapter.ts) | Adapter |
| [decorator.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/structural/decorator.ts) | Decorator |

For each pattern, add `codeHighlight` to every step, referencing the **TypeScript** code example line numbers (since that's the most consistently available language). For patterns that only have TypeScript code, `language` will be `'typescript'`. 

Example for Observer step 4 (Subject notifies EmailAlert):
```typescript
{
  id: 'step4',
  from: 'subject',
  to: 'emailAlert',
  message: 'update()',
  explanation: 'Subject notifies EmailAlert — it runs update()',
  highlightNodes: ['subject', 'emailAlert'],
  codeHighlight: {
    language: 'typescript',
    startLine: 12,  // notify(data: unknown) {
    endLine: 14,    // }
  },
}
```

> [!NOTE]
> Line numbers reference the code as stored in the `codeExamples.typescript` string, counting from line 1 at the top of that string. These will need to be calculated per pattern by examining the code example content.

---

## Execution Order

1. **Types** — Add `CodeHighlight` to `Step` interface
2. **Styles** — Update `globals.css` with cyberpunk design tokens
3. **New components** — `CircuitDecoration`, `HomeButton`, `ComingSoon`
4. **Hook** — Extend `usePatternStepper` with auto-play
5. **CodeSandbox** — Add highlight overlay support
6. **SequenceDiagram** — Full-width upgrade with better styling
7. **PatternPage** — Major layout restructure (two-column, inline tabs, media controls)
8. **Pattern data** — Add `codeHighlight` to all 9 patterns

---

## Verification Plan

### Automated Tests
- `npm run build` — verify TypeScript compilation passes with new types
- All 9 pattern routes still generate static pages correctly

### Manual Verification (Browser)
- Visual comparison with mockup screenshots on Observer pattern page
- Structure ↔ Sequence ↔ Before/After toggle transitions
- Media-player controls: play, pause, skip, reset, stop
- Auto-play speed selector (1s / 2s / 3s)
- Code highlight sync during sequence stepping
- Home button navigation works
- "Coming Soon" placeholder renders in Before/After tab
- Circuit decoration visible in background
- Responsive behavior at 1024px+ viewport
- No regressions on home page grid
