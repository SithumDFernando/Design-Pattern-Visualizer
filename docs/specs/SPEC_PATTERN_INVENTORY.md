# Pattern Implementation Inventory

## Status legend
- ✅ Complete: full data (structure + sequence + code examples + codeHighlight)
- 🚧 Pending: not yet implemented

## Behavioral Patterns (11/11)
| Pattern | File | Status |
|---|---|---|
| Observer | `lib/patterns/behavioral/observer.ts` | ✅ |
| Strategy | `lib/patterns/behavioral/strategy.ts` | ✅ |
| Command | `lib/patterns/behavioral/command.ts` | ✅ |
| Chain of Responsibility | `lib/patterns/behavioral/chain-of-responsibility.ts` | ✅ |
| Iterator | `lib/patterns/behavioral/iterator.ts` | ✅ |
| Mediator | `lib/patterns/behavioral/mediator.ts` | ✅ |
| Memento | `lib/patterns/behavioral/memento.ts` | ✅ |
| State | `lib/patterns/behavioral/state.ts` | ✅ |
| Template Method | `lib/patterns/behavioral/template-method.ts` | ✅ |
| Visitor | `lib/patterns/behavioral/visitor.ts` | ✅ |
| Interpreter | `lib/patterns/behavioral/interpreter.ts` | ✅ |

## Creational Patterns (5/5)
| Pattern | File | Status |
|---|---|---|
| Singleton | `lib/patterns/creational/singleton.ts` | ✅ |
| Builder | `lib/patterns/creational/builder.ts` | ✅ |
| Factory Method | `lib/patterns/creational/factory.ts` | ✅ |
| Abstract Factory | `lib/patterns/creational/abstract-factory.ts` | ✅ |
| Prototype | `lib/patterns/creational/prototype.ts` | ✅ |

## Structural Patterns (7/7)
| Pattern | File | Status |
|---|---|---|
| Adapter | `lib/patterns/structural/adapter.ts` | ✅ |
| Decorator | `lib/patterns/structural/decorator.ts` | ✅ |
| Bridge | `lib/patterns/structural/bridge.ts` | ✅ |
| Composite | `lib/patterns/structural/composite.ts` | ✅ |
| Facade | `lib/patterns/structural/facade.ts` | ✅ |
| Flyweight | `lib/patterns/structural/flyweight.ts` | ✅ |
| Proxy | `lib/patterns/structural/proxy.ts` | ✅ |

## Requirements per pattern
Each pattern data file must include:
1. `metadata` — id, name, type, difficulty, intent, relatedPatterns
2. `structureDiagram` — nodes with manual SVG positions + edges
3. `runtimeSequence` — actors + steps (each step needs `codeHighlight`)
4. `codeExamples` — fully implemented in TypeScript, Python, Java, C++, and Go
5. `codeHighlight` on every step — a map referencing line numbers for each of the 5 languages

## Adding a new pattern checklist

**Crucial Reference Files:**
Before starting a new pattern, ensure you review the following files:
- `lib/patterns/types.ts` (for exact TypeScript interface definitions)
- `lib/patterns/index.ts` (for understanding the pattern registry structure)
- `lib/patterns/behavioral/observer.ts` (or any other completed pattern, to use as a structural template)

1. Create `lib/patterns/[type]/[name].ts` exporting a `PatternDefinition`
2. Register in `lib/patterns/index.ts`
3. Add `codeHighlight` to every step (map containing startLine and endLine for all 5 languages)
4. Verify with `npm run build` (should generate static page at `/patterns/[type]/[name]`)
5. Visual check: structure diagram, sequence diagram + auto-play, code highlight sync
