# Personal Knowledge Hub

## Product Requirements Document

---



## 1. Overview

A minimalist, personal website serving as a learning journal, portfolio, and knowledge hub for documenting growth in frontend development and AI-assisted coding. The site demonstrates consistent shipping and learning by example—proving that sustained daily practice yields tangible results.

---

## 2. Goals

- Establish a sustainable daily shipping habit (20–30 min/day) over 30 days
- Ship a live, publicly accessible site in Week 1 (structure only, no heavy polish)
- Document learning and reflection through weekly roundups and occasional blog posts
- Showcase past work and attract potential clients for design/dev/AI work
- Prove (to self and others) that consistency > intensity

---

## 3. Target Audience

### Primary
- **Self** — personal learning journal & growth documentation

### Secondary
- **Prospective clients** — interested in design/dev/AI services
- **Junior developers** — learning frontend and AI-assisted development

---

## 4. Core Value Proposition

> "This is a working example of what's possible when you build consistently."

The site itself is the proof. Not a polished landing page with no substance, but a living document of daily learning, shipped work, and honest reflection.

---

## 5. Information Architecture

### Site Structure

| Route | Purpose |
|-------|---------|
| `/` (home) | Landing page: hero + 3–4 selected projects + latest blog post + CTA |
| `/about` | Brief bio and what you do (dev + design + AI) |
| `/work` | Portfolio grid/list of all projects with individual case study pages |
| `/blog` | Blog listing + individual posts (reflections, tutorials, learnings) |
| `/learning-log` | Weekly roundup listing + individual weeks (tracking progress) |
| `/resources` | One big list of curated tools, docs, and resources |

### File Structure

```
src/
├── pages/
│   ├── index.astro (home)
│   ├── about.astro
│   ├── resources.astro
│   ├── blog/
│   │   ├── index.astro
│   │   └── [...slug].astro
│   └── learning-log/
│       ├── index.astro
│       └── [...slug].astro
├── layouts/
│   ├── BaseLayout.astro
│   ├── BlogLayout.astro
│   └── LearningLogLayout.astro
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── Nav.astro
│   └── (interactive components as needed)
└── content/
    ├── blog/
    │   └── *.md (blog posts)
    ├── work/
    │   └── *.md (project case studies)
    └── learning-log/
        └── *.md (weekly roundups)
```

---

## 6. Tech Stack

| Layer | Technology |
|-------|------------|
| Static Site Generator | Astro |
| Styling | Tailwind CSS (or vanilla CSS) |
| Content Management | Markdown + Astro Content Collections |
| Hosting | Netlify |
| Version Control | GitHub |

---

## 7. 4-Week Phased Approach

### Week 1: Skeleton & Structure

- Initialize Astro project
- Build page structure (all routes exist, minimal content)
- Style home page (hero, navigation, footer)
- Deploy to Netlify (live on public URL)

**Deliverable:** Working website with empty sections, live at public URL

### Week 2: Content & Showcase

- Add 3–4 selected projects to `/work`
- Write first blog post (Week 1 reflection)
- Write first learning log roundup
- Populate `/resources` with 10–15 curated links

**Deliverable:** Site with real content, proves shipping habit

### Week 3: Expansion

- Write Week 2 reflection post + learning log
- Add 2–3 more projects (if available)
- Begin tracking patterns in learning log (optional visualization)

**Deliverable:** Deeper content, clearer trajectory

### Week 4: Refinement

- Write Week 3 reflection + learning log
- Polish design/UX (based on what you've learned)
- Consider: Add favicon, improve animations, refine typography

**Deliverable:** Polished, production-ready site

---

## 8. Daily Habit (20–30 min)

- One small task per day (fix a component, write a paragraph, add a link)
- One sentence of documentation (commit message, or log entry)
- Git commit + push every single day
- Success metric: **consistency, not polish. Shipping > perfection.**

---

## 9. Success Criteria

### By Day 30

- ✅ Live, public site deployed to custom domain
- ✅ All core sections populated with real content
- ✅ 30 daily commits (one per day, minimum)
- ✅ At least 4 blog/reflection posts
- ✅ At least 4 learning log entries
- ✅ Portfolio shows past work + demonstrates capability

---

## 10. Out of Scope (Weeks 1–4)

- Backend/database (static site is intentional)
- Contact forms with submission handling
- SEO optimization (can add later)
- Advanced animations or micro-interactions
- Analytics/tracking

---

## 11. Rollout & Ownership

You own this end-to-end. You build, you ship, you reflect. This is how you break tutorial hell: by building something real that lives on the internet.

Claude can support with code review, debugging, and design questions—but you drive the pace and the commits.
