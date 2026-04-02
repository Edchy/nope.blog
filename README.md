# Personal Portfolio & Learning Journal

A static portfolio site and learning journal built with Astro.

## Quick Start

```bash
npm install
npm run dev       # Start dev server at localhost:4321
```

**Requirements:** Node >= 22.12.0

## Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start dev server |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview production build |
| `npm run astro` | Run Astro CLI |

## Architecture

```
src/
├── components/       # Shared UI (Header, Footer, Nav)
├── content/          # Markdown content collections
│   ├── blog/         # Blog posts
│   ├── work/         # Portfolio pieces
│   └── learning-log/ # Weekly entries
├── layouts/          # Page layouts (Base, Blog, LearningLog)
├── pages/            # Routes
└── styles/           # Global CSS with design tokens
```

### Content Collections

Defined in `src/content.config.ts` with Zod validation:

- **blog** — `title`, `description?`, `date`, `draft`
- **work** — `title`, `description?`, `date`, `tags?`, `url?`
- **learning-log** — `title`, `week?`, `date`

Add a `.md` file to the appropriate folder to publish new content.

### Styling

Vanilla CSS with design tokens in `src/styles/global.css`. No Tailwind or preprocessors.

Key tokens:
- Colors: `--color-text-primary`, `--color-background`, `--color-border`
- Spacing: `--space-1` through `--space-16`
- Typography: `--font-size-sm` through `--font-size-3xl`
- Layout: `--max-width-content: 48rem`

### Site Sections

| Route | Description |
|-------|-------------|
| `/` | Home — hero, featured work, latest post |
| `/about` | Bio and expertise |
| `/work` | Portfolio grid |
| `/blog` | Post listing + individual posts |
| `/learning-log` | Weekly roundup listing + entries |
| `/resources` | Curated tools and references |

## Tech Stack

- **Astro** — Static site generation, zero JS by default
- **Vanilla CSS** — Design tokens, no framework
- **Markdown** — Content authoring via collections

## License

Private project.
