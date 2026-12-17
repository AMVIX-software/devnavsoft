# Design System

## Visual Direction

The visual language is rooted in **Tactile Architectural Minimalism**—drawn directly from the primary visual reference:

- Warm alabaster/stone canvas (`#f3f2ef`) paired with a subtle `32px` architectural engineering grid.
- High-contrast warm charcoal ink (`#1f1e1c`) and muted slate secondary text (`#4e4c47`).
- Restrained, surgical hardware-inspired accents: Cobalt (`#1d44b8`) and Warm Amber (`#e48a17`), harmonized with the company logo.
- Generous vertical breathing room, clear editorial hierarchy, and hairline neutral dividers (`#e4e1d9`, `#d6d2c8`).

## Centralized Tokens (`src/app/globals.css`)

| Token                    | Value     | Purpose                                          |
| :----------------------- | :-------- | :----------------------------------------------- |
| `--color-bg-canvas`      | `#f3f2ef` | Primary page canvas                              |
| `--color-bg-surface`     | `#faf9f6` | Elevated card & section surface                  |
| `--color-bg-subtle`      | `#eceae5` | Secondary band & footer surface                  |
| `--color-bg-elevated`    | `#ffffff` | Dropdown panels & form inputs                    |
| `--color-text-primary`   | `#1f1e1c` | Primary headings & high-contrast ink             |
| `--color-text-secondary` | `#4e4c47` | Body paragraphs & descriptions                   |
| `--color-text-muted`     | `#76736d` | Monospace eyebrows, captions, metadata           |
| `--color-accent-primary` | `#242220` | Primary pill CTA buttons                         |
| `--color-accent-cobalt`  | `#1d44b8` | Focus rings, status dots, interactive highlights |
| `--color-accent-amber`   | `#e48a17` | Secondary status & architectural highlights      |
| `--color-border-subtle`  | `#e4e1d9` | Default card borders & row rules                 |
| `--color-border-default` | `#d6d2c8` | Input & interactive borders                      |

## Typography

- **Primary Sans (`Inter` via `next/font/google`)**: Regular (`400`) editorial display headings with tight negative tracking (`-0.025em` to `-0.03em`) and clean readable body copy (`16px–17px`, `1.6` line-height).
- **Technical Mono (`JetBrains Mono` via `next/font/google`)**: Uppercase tracked eyebrows (`0.12em`–`0.14em`), numbered process steps, and technical labels.

## Components & Interaction Rules

- **Buttons**: Full-pill (`rounded-full`) dark charcoal primary buttons (`180ms` smooth transition), hairline bordered secondary pill buttons.
- **Motion**: Minimal, purposeful transitions (`150ms–450ms`). All animations respect `prefers-reduced-motion` and never block access to content.
- **Accessibility**: WCAG 2.2 AA aligned—skip-to-content link, visible `#1d44b8` focus rings, semantic landmarks, keyboard-navigable dropdowns/drawers, and Escape-key support.
