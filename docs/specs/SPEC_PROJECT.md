# Design Patterns Visualizer — Project Spec

## What this is
A standalone Next.js app that visualizes all 23 Gang-of-Four design patterns.
Each pattern has 3 views: Structure (class diagram) · Runtime sequence · Before/after.
Below the views: language-tabbed code examples + related patterns footer.

## Stack
- Next.js 15 App Router + TypeScript
- Tailwind CSS
- shadcn/ui (Tabs, Badge, Tooltip, Button)
- Hand-written SVG for class diagrams
- react-syntax-highlighter (or shiki) for code tabs
- useState for step index — NO Zustand needed

## Routes
/                          → home grid of all 23 patterns grouped by type
/patterns/[type]/[slug]    → individual pattern page

## Key constraint
Design patterns do NOT use the Frame Model (no frame[] array, no usePlayback hook).
Each pattern page has its own simple usePatternStepper hook (just a step index).