# AGENTS.md

## Commands

```bash
npm run dev       # Start dev server at localhost:4321
npm run build     # Build production site to ./dist/
npm run preview   # Preview production build locally
npm run astro     # Run Astro CLI commands (e.g. astro add, astro check)
```

**Requirements:** Node >= 22.12.0

**No test runner configured.** If adding tests, prefer Playwright for browser automation.

## Architecture

Personal portfolio/learning-journal static site built with Astro. Content is Markdown → static HTML, no client-side JavaScript.

### Content Collections

Three Zod-validated collections in `src/content.config.ts`:

| Collection | Schema Fields |
|------------|---------------|
| `blog` | title, description?, date, draft |
| `work` | title, description?, date, tags?, url? |
| `learning-log` | title, week?, date |

Add a Markdown file to `src/content/{blog,work,learning-log}/` → publishes automatically.

### Layout Hierarchy

- `src/layouts/BaseLayout.astro` — wraps every page (Header, Nav, Footer, global styles)
- `src/layouts/BlogLayout.astro` / `LearningLogLayout.astro` — extend BaseLayout with per-entry metadata

### Routes

| Route | Page |
|-------|------|
| `/` | Home — hero, featured work, latest post |
| `/about` | Bio and expertise |
| `/work` | Portfolio grid |
| `/blog` | Post listing + individual posts |
| `/learning-log` | Weekly roundup listing + entries |
| `/resources` | Curated tools and references |

## Code Style

### TypeScript

- Strict mode via `astro/tsconfigs/strict`
- Explicit types for component props (`interface Props`)
- Zod schemas for content validation

### Astro Components

```astro
---
interface Props {
  title: string;
  description?: string;
}

const { title, description = 'Default' } = Astro.props;
---

<element data-attr={value}>
  <slot />
</element>

<style>
  .class { /* component-scoped styles */ }
</style>
```

### CSS Conventions

- Vanilla CSS only — no Tailwind or preprocessors
- Scoped `<style>` blocks in `.astro` components
- Global styles in `src/styles/global.css`
- Never hardcode visual values — use CSS custom properties

## Design Guidelines

### Design Tokens

```css
--color-text: #18181b;
--color-secondary: #a1a1aa;
--color-border: #f4f4f5;
--color-bg: #fff;
--max-width: 48rem;
```

### Styling Rules

1. Never hardcode visual properties — use variables/tokens
2. Use scoped styles in components
3. Global styles in `src/styles/global.css`

### Frontend Design

- Use `i-frontend-design` skill: `/i-frontend-design`
- Simplicity first
- Verify UI with browser automation before declaring done

## Git Workflow

1. `main` is always deployable — never commit directly to it
2. Branch naming: `feat/short-description`, `fix/short-description`
3. Before tasks: `git checkout -b feat/task-name`
4. Commit frequently, push, open PR
5. After merge: delete branch
6. Never force push to `main`

## Quality Standards

- Verify before declaring done — run build, check errors
- Solve root causes — not symptoms
- Avoid hacky fixes — optimize for maintainability

## Content Authoring

### Frontmatter Schema

**Blog** (`src/content/blog/*.md`):
```markdown
---
title: "Post Title"
description: "Optional excerpt"
date: 2024-01-15
draft: false
---
```

**Work** (`src/content/work/*.md`):
```markdown
---
title: "Project Name"
date: 2024-01-15
tags: ["tag1"]
url: "https://example.com"
---
```

**Learning log** (`src/content/learning-log/*.md`):
```markdown
---
title: "Week Title"
week: 1
date: 2024-01-15
---
```

### Writing Rules

- No emojis
- No em-dashes

## File Locations

| Purpose | Path |
|---------|------|
| Content config | `src/content.config.ts` |
| Global styles | `src/styles/global.css` |
| Base layout | `src/layouts/BaseLayout.astro` |
| Components | `src/components/` |
| Pages | `src/pages/` |
| Content | `src/content/{blog,work,learning-log}/` |
