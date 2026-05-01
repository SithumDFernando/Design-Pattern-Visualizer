# PatternDefinition Data Schema

Every pattern is one TypeScript file in `lib/patterns/[type]/[name].ts`
exporting a `PatternDefinition` object.

## Types

```typescript
type PatternDefinition = {
  metadata: {
    id: string
    name: string
    type: 'creational' | 'structural' | 'behavioral'
    difficulty: 1 | 2 | 3
    intent: string
    relatedPatterns: string[]   // array of pattern ids
  }
  structureDiagram: {
    nodes: ClassNode[]
    edges: ClassEdge[]
  }
  runtimeSequence: {
    actors: Actor[]
    steps: Step[]
  }
  beforeAfter?: {
    before: { description: string; nodes: ClassNode[]; edges: ClassEdge[] }
    after:  { description: string; nodes: ClassNode[]; edges: ClassEdge[] }
  }
  codeExamples: {
    typescript?: string
    python?: string
    java?: string
    cpp?: string
    go?: string
  }
}

type ClassNode = {
  id: string
  label: string
  role: 'abstract' | 'concrete' | 'client' | 'interface'
  methods: string[]
  fields?: string[]
  x: number        // SVG layout position
  y: number
  width?: number   // defaults to 160
  height?: number  // defaults to auto
}

type ClassEdge = {
  id: string
  from: string     // node id
  to: string       // node id
  type: 'extends' | 'implements' | 'uses' | 'creates' | 'association'
  label?: string
}

type Actor = {
  id: string
  label: string
  role: string
}

type LineRange = {
  startLine: number    // 1-indexed line in codeExamples[language] string
  endLine: number      // inclusive
}

type CodeHighlight = {
  typescript?: LineRange
  python?: LineRange
  java?: LineRange
  cpp?: LineRange
  go?: LineRange
}

type Step = {
  id: string
  from: string              // actor id
  to: string                // actor id
  message: string           // method call e.g. "notify()"
  explanation: string       // plain English
  highlightNodes: string[]  // class diagram node ids to highlight during this step
  codeHighlight?: CodeHighlight  // optional code panel sync data
}
```

## CodeHighlight line numbering convention

Line numbers in `codeHighlight` reference lines within the `codeExamples[language]` string,
counting from **line 1** at the top of that string. They do NOT reference the line numbers
in the source `.ts` file.

Example: If `codeExamples.typescript` starts with:
```
interface Observer {          // line 1
  update(data: unknown): void; // line 2
}                              // line 3
```

Then `{ startLine: 1, endLine: 3 }` highlights the entire `Observer` interface.

## Pattern registry

All patterns are registered in `lib/patterns/registry.ts` via a `Map<string, PatternDefinition>`.
The registry exports:
- `getPatternBySlug(type, slug)` — returns a single pattern
- `getAllPatterns()` — returns all patterns for the home grid
- `getPatternsByType(type)` — returns patterns filtered by category