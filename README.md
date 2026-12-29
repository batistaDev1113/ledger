# Ledger

A React dashboard project built step by step while working through the Ledger workbook. The goal is practice with modern front-end tooling and component-driven UI, not production finance features.

Built with React 19 + TypeScript on Vite, styled with Tailwind CSS v4 and shadcn/ui. The Ledger theme is defined as `--ld-*` design tokens in `src/styles/ledger-theme.css` and mapped into Tailwind's theme from `src/index.css`.

## Status

Session 01 (Vite, Tailwind and shadcn/ui) — tooling configured, theme wired, Lab 01 (Sponsorship tracker) in progress.

## Stack

- Vite 8 + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- shadcn/ui components (Radix primitives, `class-variance-authority`, `lucide-react`)
- Inter Variable via `@fontsource-variable/inter`

## Getting started

```bash
npm install
npm run dev
```

Scripts: `npm run build` (type-check + build), `npm run lint`, `npm run preview`.

## Layout

- `src/styles/ledger-theme.css` — Ledger design tokens (`--ld-*`); `--ld-radius` feeds Tailwind's radius scale through `--radius`
- `src/index.css` — Tailwind imports, dark variant, token-to-theme mapping (`@theme inline`)
- `src/components/ui/` — shadcn components (`Button`, `Card`)
- `src/lib/utils.ts` — `cn()` class-name helper
- `src/practice/` — workbook lab exercises (temporary, not part of the app)
