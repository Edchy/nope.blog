# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Principles

- Simplicity first. Solve root causes, not symptoms.
- Verify before celebrating. Run tests, check logs, view the UI.
- Composability always. If used twice, make it a component.
- Iterate toward elegance. No hacks, no bandaids.

## Red Lines

These actions require explicit user approval. Never do them autonomously:

- `rm -rf` or any recursive delete
- Force push (`--force`, `-f`)
- Direct commits or merges to `main`/`master`
- Secrets in version control
- Bypassing pre-commit hooks (`--no-verify`)
- Repo-wide reformats or dependency updates

## Planning

- Plan before any task with 3+ steps or architectural impact.
- Write out the plan and confirm before executing.
- If something breaks: stop, re-plan, then continue.
- Log mistakes and lessons in `gotchas.md`.

## Quality

- Root-cause every bug. Symptoms are not solutions.
- Maintainability over speed. Use tokens, helpers, and components.
- Verify before done: tests pass, build succeeds, UI looks correct.

## Style

- No hardcoded style values. Use design tokens (CSS variables).
- Load `/sop-bootstrap` for kickoff. Load `/i-frontend-design` for UI work.
- Look up docs before implementing.

## Commands

```bash
npm run dev       # Start dev server at localhost:4321
npm run build     # Build production site to ./dist/
npm run preview   # Preview production build locally
npm run astro     # Run Astro CLI commands (e.g. astro add, astro check)
```

Node >= 22.12.0 required. No test runner is configured.

## Architecture

This is a personal portfolio/learning-journal static site built with Astro. Content is authored in Markdown and served as fully static HTML — no client-side JavaScript.

**Content Collections** (`src/content.config.ts`) defines three Zod-validated collections:
- `blog` — posts with `title`, `description?`, `date`, `draft`
- `work` — portfolio items with `title`, `description?`, `date`, `tags?`, `url?`
- `learning-log` — weekly entries with `title`, `week?`, `date`

Adding a Markdown file to `src/content/{blog,work,learning-log}/` is all that's needed to publish new content. Dynamic routes (`src/pages/{blog,learning-log}/[...slug].astro`) call `getStaticPaths()` to pre-render all entries at build time.

**Layout hierarchy:**
- `BaseLayout.astro` — wraps every page (Header, Nav, Footer, global styles)
- `BlogLayout.astro` / `LearningLogLayout.astro` — extend BaseLayout with per-entry metadata (date, week number)

**Styling:** Vanilla CSS only (`src/styles/global.css`). No Tailwind or preprocessors. Design tokens are inline: `#18181b` text, `#a1a1aa` secondary, `#f4f4f5` borders, max-width `48rem`, white background.

## Site Sections

| Route | Page |
|---|---|
| `/` | Home — hero, featured work, latest post |
| `/about` | Bio and expertise |
| `/work` | Portfolio grid |
| `/blog` | Post listing + individual posts |
| `/learning-log` | Weekly roundup listing + entries |
| `/resources` | Curated tools and references |
