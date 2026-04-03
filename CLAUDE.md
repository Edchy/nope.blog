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

- Look up docs before implementing. you have an Astro MCP


## Architecture

This is a personal portfolio/learning-journal static site built with Astro. Content is authored in Markdown and served as fully static HTML — no client-side JavaScript.


**Layout hierarchy:**
- `BaseLayout.astro` — wraps every page (Header, Nav, Footer, global styles)
- `BlogLayout.astro` / `LearningLogLayout.astro` — extend BaseLayout with per-entry metadata (date, week number)


**ClientRouter (View Transitions):** The site uses `<ClientRouter />` from `astro:transitions` for SPA-like navigation. Astro module scripts only run once — any script that queries the DOM must wrap its logic in an `init()` function and register it with `document.addEventListener('astro:page-load', init)`. Cleanup of animation loops (RAF, Three.js renderers, etc.) must use `document.addEventListener('astro:before-swap', cleanup, { once: true })`.
