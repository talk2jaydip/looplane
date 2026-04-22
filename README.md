# DSA Animator

Python-first DSA visualizer and interview prep app built with `Vite + React + TypeScript`.

The current MVP is a static-friendly learning app with:
- a bold landing page and curriculum atlas
- a Google-style interview roadmap
- a seeded problem library
- a step-by-step Bubble Sort visualizer
- a browser-side Python lab that lazy-loads Pyodide in a worker

## Local development

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deploying to Vercel

This repo is configured for a simple static Vercel deployment.

Recommended settings:
- Build command: `npm run build`
- Output directory: `dist`

If you connect the repo in Vercel, those values should already match `vercel.json`.

## Python runtime note

The Python lab lazy-loads Pyodide from a CDN the first time a user wakes the runtime. That keeps the app fast and static-host friendly, but it also means:
- the visualizer shell works without a backend
- the Python lab needs network access the first time Pyodide is fetched
- if you want a fully offline build later, you should self-host the matching Pyodide assets and update `src/lib/python/pyWorker.ts`

## Project shape

- `src/App.tsx`: main landing experience
- `src/data/landing.ts`: product copy and landing-page content
- `src/data/*.ts`: structured curriculum data for future route-based expansion
- `src/components/BubbleSortStudio.tsx`: first interactive visualizer
- `src/lib/traces/bubbleSort.ts`: curated trace engine for Bubble Sort
- `src/components/PythonLab.tsx`: browser-side Python execution surface
- `src/lib/python/*`: worker bridge for Pyodide

## Next expansion path

1. Add `Binary Search` and `Longest Substring Without Repeating Characters` as the next interactive studios.
2. Split the single-page MVP into route-based category/problem pages.
3. Add tree, graph, and DP visualizer families on top of the same trace contract.
