# Dynamic Product Plan

## Goal

Turn the current DSA site into a productized, dynamic learning workspace with:

- no user-facing `AlgoMaster` branding or imported placeholder copy
- clear navigation by problem, pattern, topic, and study path
- a runnable visualizer available on every problem page
- structured problem content with prompt, input/output, examples, and constraints
- code visible by default and secondary learning content collapsed until needed

## Current State

### What already exists

- The app already has route-level separation for `Problems`, `Patterns`, `Categories`, `Fast Track`, `Sections`, and `Groups`.
- The dynamic catalog loader already merges curated local problems with imported catalog problems from `public/catalog/v1`.
- The problem page already includes a workspace, starter code, approaches, algorithm flow, tips, ladders, and related problems.
- The studio registry already resolves runtime support in this order:
  1. custom problem studio
  2. pattern template studio
  3. visualizer-family fallback

### What is broken

- The user-facing product copy is still branded as `DSA AlgoMaster`.
- Imported catalog records are filled with placeholder statements, placeholder code, and direct `AlgoMaster` references.
- The site still exposes imported-roadmap structures (`Sections` and `Groups`) too close to the main product IA.
- The problem schema is too thin for a complete study experience. It guarantees a short `problemStatement`, but not structured input/output specs, examples, or constraints.
- The app still has split domain logic between the newer catalog layer and older seeded selectors.
- The runtime exists for all current visualizer families, but the UI does not present that as a first-class product promise.

## Verified Repo Facts

- Imported catalog size: `588` problems
- Imported sections: `27`
- Imported pattern groups: `111`
- Curated local problem records: `35`
- Bespoke interactive studios in the registry: `35`
- Imported catalog problems with `AlgoMaster` references: `588`
- Imported catalog problems with placeholder `contentStatus: "catalog"`: `588`
- Imported problems with unsupported `visualizerType`: `0`

## Product Direction

### Primary navigation

Use these as the user-facing top-level journeys:

- `Problems`
- `Patterns`
- `Topics`
- `Paths`

Implementation note:

- Keep `/categories` as the route if needed for stability, but present it in UI as `Topics`.
- Keep `/fast-track` as the route if needed, but present it in UI as `Paths` or `Study Paths`.
- Demote `/sections` and `/groups` into provenance/debug/import-lineage views, not main navigation.

### Core promise

Every problem page should open as a workspace, not a reference page.

That means:

- the visualizer is available immediately
- the code panel is visible immediately
- the first example is runnable immediately
- the rest of the explanation is structured and collapsible

## Canonical Information Architecture

### Problems

Purpose:

- search and filter across the full library
- enter directly into a runnable problem workspace

Required filters:

- topic
- pattern
- difficulty
- level
- search query
- optional imported section and pattern group as advanced filters only

### Patterns

Purpose:

- learn by solving technique
- see trigger cues, traps, ladders, and all mapped problems under a pattern

Required sections:

- pattern summary
- when to use
- trigger cues
- common mistakes
- problem ladder
- topic intersections
- problem list

### Topics

Purpose:

- learn by domain depth
- group related problems by pattern inside the topic

Required sections:

- topic summary
- prerequisites
- key patterns in this topic
- recommended order
- grouped problem list

### Paths

Purpose:

- give explicit sequencing for users who do not want to choose ad hoc

Required sections:

- weekly structure
- anchor problems
- topic coverage
- pattern coverage
- milestone checkpoints

### Problem page

Purpose:

- be the default execution and study surface

Above the fold layout:

- left: runnable visualizer
- right: read-only canonical code
- default example loaded into the runtime

Below the fold:

- collapsible `Problem statement`
- collapsible `Input / Output`
- collapsible `Examples`
- collapsible `Constraints`
- collapsible `Approaches`
- collapsible `Hints / traps`
- collapsible `Related problems`
- visible `previous / next` problem navigation

## Canonical Problem Record

Replace the current thin record contract with a normalized product record.

```ts
type ProblemRecord = {
  taxonomy: {
    id: string
    slug: string
    title: string
    topicId: string
    topicTitle: string
    patternId: string
    patternTitle: string
    difficulty: 'easy' | 'medium' | 'hard'
    level: string
    tags: string[]
    prerequisites: string[]
  }
  content: {
    summary: string
    statementMarkdown: string
    inputSpec: string
    outputSpec: string
    constraints: string[]
    notes: string[]
    whyItMatters: string
    practicalUse?: string
  }
  examples: Array<{
    id: string
    title?: string
    inputText: string
    outputText: string
    explanation?: string
    visualizerInput: string
    isDefault?: boolean
  }>
  solution: {
    starterCode: string
    canonicalCode: string
    approaches: ProblemApproach[]
    defaultApproachId: string
    complexity: {
      time: string
      space: string
    }
  }
  runtime: {
    visualizerType: string
    runtimeMode: 'interactive' | 'template' | 'family'
    hasStudio: boolean
    defaultPresetId?: string
  }
  navigation: {
    previousProblemSlug?: string
    nextProblemSlug?: string
    relatedProblemSlugs: string[]
    ladderIds: string[]
  }
  provenance: {
    importSource?: string
    sourceUrl?: string
    sourcePageUrl?: string
    sourceSection?: string
    sourcePatternGroup?: string
  }
}
```

### Critical rule

`examples[]` must drive both:

- the statement UI
- the visualizer preset loaded on first render

This is the key change that makes the site dynamic instead of copy-first.

## Content Strategy

### Remove imported placeholder language

Do not render this kind of copy to users:

- `imported from AlgoMaster`
- `will receive curated teaching content in later passes`
- `Curated optimized Python solution coming soon`
- `catalog`
- `reference`

Keep provenance internally for tooling and audits, but not as the main product voice.

### Replace generator behavior

The generator at `scripts/generate_algomaster_catalog.py` currently creates user-facing placeholders.

Change it so imported records produce:

- neutral summary fields
- empty structured fields where content is missing
- internal provenance fields
- no external brand in user-facing text

### Introduce content completeness levels

Keep completeness internal, but convert it into product-safe experience states:

- `Run visualizer`
- `Read solution`
- `Starter code available`
- `Examples available`

Do not expose raw internal states like `catalog` or `interactive-trace` in the UI.

## Visualizer Strategy

### Product requirement

Every problem should open with a runnable visualizer.

### Implementation reality

The repo already supports this through:

1. bespoke studio
2. pattern-template studio
3. visualizer-family studio

### Action

- Treat family-runtime coverage as the default guarantee for imported problems.
- Treat bespoke studios as premium upgrades for high-value problems.
- Align every problem's default example with the family/template/bespoke runtime input.

## UX Rules

### Problem page rules

- code is always visible and read-only by default
- visualizer is always visible by default
- examples are visible near the top
- explanation blocks below the fold are collapsible
- one primary CTA only: open or run the problem workspace

### Explorer card rules

- primary CTA: `Run visualizer`
- secondary CTAs: `Pattern`, `Topic`
- no `reference` or `catalog` labels
- show stable product metadata only

### Navigation rules

- users should understand the difference between `Pattern` and `Topic` immediately
- imported `Section` and `Group` vocabulary should not appear in the main entry path
- brand and product copy should come from one shared source instead of repeated hardcoded strings

## Least-Disruptive Migration Seams

Apply the rollout in this order to minimize breakage:

1. Replace hardcoded header and sidebar links with shared navigation metadata before changing routes.
2. Expose catalog manifest and section summaries from the loader layer so menus and landing counts can be data-driven.
3. Extend the normalized problem record with structured `input`, `output`, `constraints`, and `examples` before redesigning the problem page.
4. Map imported catalog fields into the richer schema during merge so curated slug overrides still win.
5. Add per-problem default example and preset metadata without changing the playback engine contract.
6. Redesign the problem page once the data contract is stable.
7. Consolidate remaining legacy selector usage only after the new normalized layer is proven in live pages.

## Phased Rollout

## Phase 1: Domain normalization

Outcome:

- one canonical problem record shape for all pages

Tasks:

- expand `ProblemSeed` into a normalized product-ready record
- add structured fields for statement, input, output, constraints, and examples
- build a normalization layer in the catalog loaders
- stop page-level ad hoc fallback logic

Primary files:

- `src/types/curriculum.ts`
- `src/lib/catalog/loaders.ts`
- `src/lib/catalog/curriculum.ts`
- `src/lib/catalog/study.ts`
- `src/lib/curriculum/selectors.ts`

Acceptance:

- every page reads from one normalized record contract
- no page depends on placeholder generator text to fill missing product fields

## Phase 2: Import pipeline cleanup

Outcome:

- imported problems become neutral, product-safe data

Tasks:

- update the catalog generator to stop writing user-facing `AlgoMaster` text
- preserve provenance separately from visible content
- define how missing structured fields are represented

Primary files:

- `scripts/generate_algomaster_catalog.py`
- `public/catalog/v1/*` regenerated output

Acceptance:

- imported JSON no longer contains brand-driven placeholder statement text
- missing content is explicit in structure, not hidden in prose

## Phase 3: Navigation and brand system

Outcome:

- one clear product IA

Tasks:

- remove `DSA AlgoMaster` from shared navigation and landing surfaces
- reframe `Categories` as `Topics` in UI copy
- reframe `Fast Track` as `Paths` or `Study Paths` in UI copy
- demote `Sections` and `Groups` out of the main nav
- centralize brand strings and route labels

Primary files:

- `src/App.tsx`
- `src/pages/AppRoutes.tsx`
- `src/components/navigation/SiteSidebar.tsx`
- `src/components/navigation/SiteHeader.tsx`
- route hero subtitles across `src/pages/*`

Acceptance:

- main nav contains only the intended product journeys
- no stale brand text remains in shared surfaces

## Phase 4: Problem workspace redesign

Outcome:

- every problem page behaves like a study workspace

Tasks:

- restructure the top of the problem page into a persistent two-column layout
- keep visualizer left and code right
- create collapsible study sections
- move low-priority explanation blocks below the workspace
- standardize primary/secondary CTAs

Primary files:

- `src/pages/ProblemPage.tsx`
- `src/components/problem/ProblemExecutionWorkspace.tsx`
- `src/components/problem/ProblemApproaches.tsx`
- `src/components/CodePanel.tsx`
- `src/components/StaticCodePanel.tsx`
- new collapsible section component(s)

Acceptance:

- visualizer and code are both visible by default
- statement and study content are structured, not one long scroll

## Phase 5: Example-driven runtime alignment

Outcome:

- the first example on a problem page is immediately runnable

Tasks:

- add structured examples to the normalized record
- map example data to runtime preset input
- set the runtime's default state from the default example
- surface example selection above or beside the visualizer

Primary files:

- `src/components/studios/StudioExecutionWorkspace.tsx`
- `src/components/studios/panels/ScenarioInputPanel.tsx`
- `src/lib/studios/registry.ts`
- normalization layer for problem examples

Acceptance:

- each problem page opens with one example already loaded into the runtime
- examples and runtime never drift apart

## Phase 6: Dynamic pattern and topic pages

Outcome:

- pattern and topic pages become fully data-driven product pages

Tasks:

- generate page sections from normalized content and taxonomy data
- add problem lists, ladders, intersections, prerequisites, and recommended order from selectors
- reduce hand-authored route copy

Primary files:

- `src/pages/PatternPage.tsx`
- `src/pages/PatternsPage.tsx`
- `src/pages/CategoryPage.tsx`
- `src/pages/CategoriesPage.tsx`
- `src/lib/catalog/study.ts`
- `src/lib/catalog/curriculum.ts`

Acceptance:

- pattern and topic pages are driven by data rather than page-local copy blocks

## Phase 7: Selector consolidation

Outcome:

- one domain layer instead of split selector systems

Tasks:

- remove or retire duplicated logic from `src/lib/curriculum/selectors.ts`
- keep the catalog-based domain as the single source of truth
- migrate consumers to the normalized layer

Primary files:

- `src/lib/curriculum/selectors.ts`
- all consumers still importing the legacy selector layer

Acceptance:

- there is one canonical domain API for pages and components

## Build Order Recommendation

Implement in this order:

1. domain normalization
2. generator cleanup
3. shared brand and navigation cleanup
4. problem page redesign
5. example-runtime alignment
6. dynamic topic and pattern pages
7. selector consolidation and cleanup

## Acceptance Criteria

- No primary navigation or landing copy uses `AlgoMaster`.
- The primary user journeys are `Problems`, `Patterns`, `Topics`, and `Paths`.
- `Sections` and `Groups` are not part of the main navigation story.
- Every problem page includes a runnable visualizer.
- Every problem page includes visible read-only code by default.
- Every problem page includes structured prompt content:
  - statement
  - input/output
  - examples
  - constraints
- The first example is loaded into the runtime on first render.
- Secondary learning content is collapsible.
- Pattern and topic pages are generated from data instead of hardcoded marketing copy.
- The app uses one normalized catalog/domain layer.

## Immediate Implementation Backlog

### First PR

- create normalized problem record types
- normalize imported and curated records in the loader layer
- stop rendering `catalog` / `reference` labels in user-facing cards and pages
- centralize shared brand and navigation labels

### Second PR

- redesign the problem page layout
- add collapsible study sections
- wire examples into runtime defaults

### Third PR

- convert topic and pattern pages to the new normalized content model
- demote imported `Sections` and `Groups`
- remove leftover legacy selector usage

## Open Decisions

- final product name
- whether `Paths` should replace `Fast Track` everywhere or remain the subtitle
- whether provenance pages should stay publicly routable or move behind a debug flag
- how much structured problem content will be authored manually versus generated mechanically
