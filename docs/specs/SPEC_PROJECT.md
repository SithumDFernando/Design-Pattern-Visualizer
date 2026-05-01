# Design Patterns Visualizer — Project Spec

## What this is
A standalone Next.js app that visualizes all 23 Gang-of-Four design patterns.
Each pattern page has a **two-column split layout**:
- **Left column (Architecture panel)**: toggleable views — Structure (class diagram) · Sequence · Before/After (coming soon)
- **Right column (Code panel)**: language-tabbed syntax-highlighted code examples (TypeScript, Python, Java, C++, Go) with line highlighting synced to sequence steps

Below both columns: related patterns footer.

## Stack
- Next.js 16 App Router + TypeScript
- Tailwind CSS
- shadcn/ui (Badge, Tooltip, Button)
- Hand-written SVG for class diagrams and sequence diagrams
- shiki for code syntax highlighting
- Custom CSS design system (cyberpunk/tech aesthetic in `globals.css`)
- useState for step index + auto-play interval — NO Zustand needed

## Routes
/                          → home grid of all 23 patterns grouped by type
/patterns/[type]/[slug]    → individual pattern page

## Key constraints
- Design patterns do NOT use the Frame Model (no frame[] array, no usePlayback hook).
- Each pattern page uses the `usePatternStepper` hook (step index + auto-play controls).
- No Framer Motion — animations are CSS-only.
- No global state management libraries.

## Current implementation status
- **9 of 23 patterns** implemented with full data (structure + sequence + code examples (5 languages) + synchronized codeHighlight)
- Implemented: Observer, Strategy, Command, Singleton, Builder, Factory Method, Abstract Factory, Adapter, Decorator
- Remaining 14 patterns: show on home grid as placeholders (links to not-yet-created pages)