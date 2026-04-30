# Visual Style Guide

## Theme: dark, technical, high-contrast
Background: #0f1117 (near black)
Surface:    #1a1d27 (card backgrounds)
Border:     #2a2d3e
Text:       #e2e8f0 (primary), #8892a4 (muted)
Accent:     #00d9b8 (teal — active nodes, current step)
Amber:      #f59e0b (secondary highlight — warnings, compare states)
Danger:     #ef4444 (conflict edges in graph coloring etc.)

## Typography
Heading font:  JetBrains Mono or IBM Plex Mono (monospace — fits the code-first aesthetic)
Body font:     System sans (or Geist Sans if using Vercel)

## ClassDiagram node style
- Rounded rect, border 1px #2a2d3e
- Header section: slightly lighter bg (#222536), class name in mono font
- Methods section: smaller font, dimmed color
- Active state: border-color: #00d9b8, box-shadow: 0 0 12px rgba(0,217,184,0.3)

## Difficulty badges
1 (easy):   green
2 (medium): amber
3 (hard):   red

## Tab bar
Use shadcn Tabs component. Active tab has teal underline border.

## Code tabs
Dark background (#0d1117), line numbers on, syntax theme: "github-dark" or "one-dark-pro"