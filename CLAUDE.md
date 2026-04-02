# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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
