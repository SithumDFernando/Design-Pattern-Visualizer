# Pattern Implementation Inventory

## Status legend
- ✅ Complete: full data (structure + sequence + code examples + codeHighlight)
- 🚧 Pending: not yet implemented

## Behavioral Patterns (3/11)
| Pattern | File | Status |
|---|---|---|
| Observer | `lib/patterns/behavioral/observer.ts` | ✅ |
| Strategy | `lib/patterns/behavioral/strategy.ts` | ✅ |
| Command | `lib/patterns/behavioral/command.ts` | ✅ |
| Chain of Responsibility | — | 🚧 |
| Iterator | — | 🚧 |
| Mediator | — | 🚧 |
| Memento | — | 🚧 |
| State | — | 🚧 |
| Template Method | — | 🚧 |
| Visitor | — | 🚧 |
| Interpreter | — | 🚧 |

## Creational Patterns (4/5)
| Pattern | File | Status |
|---|---|---|
| Singleton | `lib/patterns/creational/singleton.ts` | ✅ |
| Builder | `lib/patterns/creational/builder.ts` | ✅ |
| Factory Method | `lib/patterns/creational/factory.ts` | ✅ |
| Abstract Factory | `lib/patterns/creational/abstract-factory.ts` | ✅ |
| Prototype | — | 🚧 |

## Structural Patterns (2/7)
| Pattern | File | Status |
|---|---|---|
| Adapter | `lib/patterns/structural/adapter.ts` | ✅ |
| Decorator | `lib/patterns/structural/decorator.ts` | ✅ |
| Bridge | — | 🚧 |
| Composite | — | 🚧 |
| Facade | — | 🚧 |
| Flyweight | — | 🚧 |
| Proxy | — | 🚧 |

## Requirements per pattern
Each pattern data file must include:
1. `metadata` — id, name, type, difficulty, intent, relatedPatterns
2. `structureDiagram` — nodes with manual SVG positions + edges
3. `runtimeSequence` — actors + steps (each step needs `codeHighlight`)
4. `codeExamples` — at minimum TypeScript; optionally Python, Java, Go
5. `codeHighlight` on every step — referencing TypeScript code line numbers

## Adding a new pattern checklist
1. Create `lib/patterns/[type]/[name].ts` exporting a `PatternDefinition`
2. Register in `lib/patterns/registry.ts`
3. Add `codeHighlight` to every step (count lines from line 1 of the TypeScript code string)
4. Verify with `npm run build` (should generate static page at `/patterns/[type]/[name]`)
5. Visual check: structure diagram, sequence diagram + auto-play, code highlight sync
