# UI/UX Issues Fix — Phased Implementation Plan

Addressing all 5 issues from [ui_ux_issues.md](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/docs/debug/ui_ux_issues.md), one phase at a time. Each phase is independently verifiable.

---

## Phase 1 — Fix Messy UML Diagrams (Issue #1)

> **Problem:** Class diagram edges overlap, arrows are poorly routed, edge labels are illegible. The `ClassDiagram.tsx` always draws edges from the right side of `fromNode` to the left side of `toNode`, which causes overlapping and crossing when nodes are stacked vertically or side-by-side.

### Root Cause Analysis
- [ClassDiagram.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/ClassDiagram.tsx#L37-L104): Edge routing always connects `fromNode.x + width` → `toNode.x` (right→left), regardless of actual spatial relationship between nodes. When nodes are stacked vertically (e.g., `EmailAlert` at y:240 implementing `Observer` at y:80), the arrow goes horizontally instead of vertically.
- Edge label placement is a simple midpoint calculation that doesn't account for edge orientation, causing labels to overlap with nodes.
- SVG markers (arrowheads) use fixed dim colors (#2a2d3e, #4a4f5e) that are barely visible against the dark background.

### Proposed Changes

#### [MODIFY] [ClassDiagram.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/ClassDiagram.tsx)

1. **Smart edge routing** — Calculate the best connection points (top/bottom/left/right) based on relative positions of the two nodes. For vertical relationships, use top/bottom ports; for horizontal, use left/right.
2. **Edge label positioning** — Place labels with an offset perpendicular to the edge direction, with a small background rect for readability.
3. **Brighter marker colors** — Change arrowhead/marker fill/stroke to use `--text-muted` (#8892a4) instead of `#2a2d3e` so they're visible against the dark background.
4. **Add padding between edges** — When multiple edges connect to the same node, offset their connection points slightly to avoid overlap.

#### [MODIFY] Pattern data files (all 9)

Review and adjust `x, y, width, height` positions for cleaner spatial layout where needed. Specifically:
- Ensure enough horizontal/vertical spacing between nodes
- Adjust node heights to account for field/method count

**Files affected:**
- [observer.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/behavioral/observer.ts)
- [strategy.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/behavioral/strategy.ts)
- [command.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/behavioral/command.ts)
- [singleton.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/singleton.ts)
- [builder.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/builder.ts)
- [factory.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/factory.ts)
- [abstract-factory.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/creational/abstract-factory.ts)
- [adapter.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/structural/adapter.ts)
- [decorator.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/structural/decorator.ts)

### Verification
- Visual browser check of all 9 pattern Structure tabs
- No edge overlaps, all labels readable
- `npm run build` passes

---

## Phase 2 — Fix Scrollability & Container Heights (Issue #2)

> **Problem:** Code block is not vertically scrollable. User must scroll the entire page to see step controls, then back up to see code. Both panels are unconstrained in height.

### Root Cause Analysis
- [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx#L93-L327): The two-column layout uses `flex-1` for the left panel and `w-full lg:w-[45%]` for the right, but neither has a `max-height` or `overflow-y: auto` constraint. Both panels grow unbounded.
- The step controls + explanation card are placed **below** the sequence diagram (lines 196-305), so they get pushed offscreen when the diagram is tall.
- The code panel's inner container (`.flex-1.overflow-auto`) doesn't have a fixed height, so it expands to fit all code rather than scrolling.

### Proposed Changes

#### [MODIFY] [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx)

1. **Set viewport-relative max-height** on both columns — `max-h-[calc(100vh-220px)]` (accounting for header + padding). Both columns get independent scrollbars.
2. **Move step controls + explanation above the diagram** — In sequence view, render order becomes:
   - Panel header with ViewToggle
   - Step controls (media player) + speed selector
   - Explanation card
   - Sequence diagram (scrollable)
3. **Code panel sticky height** — Set the code panel to match the architecture panel height using `h-full` within the flex container, with `overflow-y: auto` on the code content area.

#### [MODIFY] [globals.css](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/app/globals.css)

- Add `.pattern-columns` layout class with viewport-constrained heights
- Add `.scrollable-panel` utility for internal scroll containers

### Verification
- Both panels scroll independently
- Step controls remain visible while browsing sequence diagram
- Code panel matches architecture panel height
- No content cut off

---

## Phase 3 — Fix Code Highlighting Accuracy & Auto-Scroll (Issue #3)

> **Problem:** Code highlighting targets wrong lines. No auto-scroll to bring highlighted code into view.

### Root Cause Analysis
- [CodeSandbox.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/CodeSandbox.tsx#L82-L83): The highlight position uses hardcoded `lineHeight = 20.8` and `codePaddingTop = 16`. However, shiki wraps code in `<pre><code>` elements that add their own padding/spacing. The actual line height may differ from the assumed 20.8px, and shiki's container padding is not accounted for.
- The `codePaddingTop` is set to `16` (p-4), but the actual rendered padding includes the `.shiki-code p-4` div padding **plus** any internal padding from the shiki `<pre>` element.
- No auto-scroll logic exists — the `.code-highlight-overlay` is positioned with absolute CSS, but the scroll container isn't adjusted.

### Proposed Changes

#### [MODIFY] [CodeSandbox.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/CodeSandbox.tsx)

1. **Measure actual line height dynamically** — After shiki renders, use a `useEffect` + ref to measure the actual height of a code line element from the rendered DOM, rather than using hardcoded values.
2. **Auto-scroll to highlighted lines** — When `highlightLines` changes, use `scrollIntoView()` or programmatic `scrollTop` adjustment on the code container to bring the highlighted region into view, with smooth scrolling.
3. **Account for shiki's padding** — Measure the actual offset of the first line of code relative to the scroll container to calculate the overlay position accurately.

#### [MODIFY] Pattern data files (all 9)

Audit and correct the `codeHighlight.startLine` / `endLine` values in every step of every pattern to ensure they reference the correct lines in the `codeExamples.typescript` string.

### Verification
- Step through Observer sequence: each step highlights the correct code block
- Highlighted code auto-scrolls into view when offscreen
- Repeat for all 9 patterns

---

## Phase 4 — Multi-Language Support & C++ (Issue #4)

> **Problem:** Patterns need code examples in 5 languages (Java, C++, Python, TypeScript, Go). Need a dropdown instead of tab buttons. Default language should be Java. Code highlighting must work per-language.

### Root Cause Analysis
- Current `CodeExamples` type only supports: `typescript`, `python`, `java`, `go` — **no C++ support**.
- Language selector is currently tab buttons — needs to become a dropdown.
- `codeHighlight` on each step only references one language at a time — needs to support per-language line mappings.
- Most patterns only have TypeScript code examples; some have 4 languages.

> [!IMPORTANT]
> **This is the largest phase.** It requires:
> 1. Type system changes (`CodeExamples`, `CodeHighlight`)
> 2. Writing 5-language code examples for all 9 existing patterns
> 3. UI changes (dropdown menu)
> 4. Per-language highlight line mappings for every step of every pattern

### Proposed Changes

#### [MODIFY] [types.ts](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/lib/patterns/types.ts)

1. Add `cpp` to `CodeExamples` type: `cpp?: string`
2. Change `CodeHighlight` from a single `{ language, startLine, endLine }` to a per-language map:
   ```typescript
   export interface CodeHighlight {
     typescript?: { startLine: number; endLine: number };
     python?: { startLine: number; endLine: number };
     java?: { startLine: number; endLine: number };
     cpp?: { startLine: number; endLine: number };
     go?: { startLine: number; endLine: number };
   }
   ```
   This lets each step highlight different lines per language.

#### [MODIFY] [CodeSandbox.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/CodeSandbox.tsx)

1. Replace language tab buttons with a **styled dropdown** (`<select>` or custom dropdown)
2. Default selected language: **Java** (instead of first available)
3. Update `highlightLines` logic to read from per-language highlight map based on currently selected language
4. Add the `cpp` language support (shiki uses `'cpp'` as the lang identifier)

#### [MODIFY] [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx)

- Update `codeHighlight` prop passing to account for the new per-language map structure
- Pass currently selected language down so highlights match

#### [MODIFY] All 9 pattern data files

For each pattern:
1. Add `java`, `cpp`, `python`, `go` code examples (with consistent explanatory comments)
2. Update every step's `codeHighlight` to be a per-language map with correct line numbers for each language

> [!WARNING]
> This phase is time-intensive. We'll implement one pattern at a time (starting with Observer as the reference), verify it works, then batch-apply the approach to the remaining 8 patterns.

#### [MODIFY] [globals.css](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/app/globals.css)

- Add dropdown styling (`.lang-dropdown`) to match cyberpunk aesthetic

### Verification
- Observer pattern: switch between all 5 languages, step through sequence, verify correct highlights in each language
- Dropdown defaults to Java
- All 9 patterns have 5 languages with correct highlighting

---

## Phase 5 — Full UI Responsiveness (Issue #5)

> **Problem:** The two-column layout doesn't adapt to mobile/tablet screens.

### Root Cause Analysis
- [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx#L93): Uses `flex-col lg:flex-row` but that's the only responsive breakpoint. No considerations for:
  - Medium screens (tablets ~768px) — columns may be too narrow side-by-side
  - Small screens (<768px) — columns stack but panels are still full-width with large padding
  - SVG diagrams don't scale down gracefully
  - Step controls may overflow on narrow screens
- [page.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/app/page.tsx) home page grid doesn't have mobile breakpoints beyond `md:grid-cols-2 lg:grid-cols-3`.

### Proposed Changes

#### [MODIFY] [PatternPage.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/PatternPage.tsx)

1. **Stacked layout on mobile** — Below `lg` breakpoint, stack columns vertically with code panel below architecture panel
2. **Reduced padding on mobile** — `p-4 md:p-6` instead of fixed `p-6`
3. **Title sizing** — `text-2xl md:text-4xl` for the pattern name
4. **Step controls wrap** — Allow flex-wrap so controls don't overflow on narrow screens

#### [MODIFY] [globals.css](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/app/globals.css)

1. Add responsive media queries for `.step-controls`, `.view-toggle`, `.panel-header`
2. Scale step control buttons on small screens
3. Make `.cyber-panel` use reduced border-radius on mobile

#### [MODIFY] [SequenceDiagram.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/SequenceDiagram.tsx)

- Reduce actor widths and gaps on smaller containers
- Scale fonts for mobile readability

#### [MODIFY] [ClassDiagram.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/components/ClassDiagram.tsx)

- Add responsive `viewBox` handling
- Scale down gracefully via CSS `max-width: 100%`

#### [MODIFY] [page.tsx](file:///c:/Users/sithu/My%20Works/My%20Softwares/Projects_in_Progress/algo_visualizer/design_pattern_visualizer/app/page.tsx) (Home page)

- Adjust grid breakpoints: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- Reduce header padding on mobile

### Verification
- Test at 375px (mobile), 768px (tablet), 1024px (small laptop), 1440px (desktop)
- No horizontal scrolling on any breakpoint
- Step controls usable on mobile
- Diagrams readable at all sizes

---

## Execution Order Summary

| Phase | Issue | Complexity | Est. Effort |
|-------|-------|------------|-------------|
| 1 | Messy UML Diagrams | Medium | ~2-3 hours |
| 2 | Scrollability & Heights | Medium | ~1-2 hours |
| 3 | Code Highlighting & Auto-Scroll | Medium | ~1-2 hours |
| 4 | Multi-Language + C++ | High | ~4-6 hours |
| 5 | UI Responsiveness | Medium | ~2-3 hours |

> [!NOTE]
> Phases 1-3 are foundational fixes that should be done first, as they improve the base UX. Phase 4 is the biggest chunk (content + code). Phase 5 polishes the responsive experience last.

## Open Questions

> [!IMPORTANT]
> 1. **C++ language key:** The `codeExamples` type currently uses `typescript | python | java | go`. For C++, should I use `cpp` as the key? (Shiki uses `'cpp'` as its language identifier.)
> 2. **CodeHighlight restructure:** The current `codeHighlight` per step references a single language. For multi-language support, I propose changing it to a per-language map (see Phase 4). This is a **breaking change** to the data schema for all 9 patterns. Are you okay with this?
> 3. **Default language Java:** The issue says "set default language to Java." Should this be a global default, or should it remember the user's last selection (e.g., via localStorage)?
> 4. **Dropdown vs tabs for language selector:** The issue says "dropdown menu." Should it be a native `<select>` styled to match, or a custom dropdown component? I'd recommend a custom styled dropdown for the cyberpunk aesthetic.
