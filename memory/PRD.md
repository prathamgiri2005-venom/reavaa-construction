# REVAA CONSTRUCTION — Product Requirements

## Original Problem
Build a masterpiece-level futuristic 3D website for "REVAA CONSTRUCTION" — a sports infrastructure
company. The experience must feel like a cinematic sci-fi sports universe (Apple launch + Nike +
Marvel intro + luxury architecture). Sections required: Opening / Basketball / Badminton / Pool /
Sports City / Project Showcase / Command-Center Contact.

## User Choices (initial ask_human)
- Full cinematic experience with ALL sections (heavier build)
- User has reference images but quality is low → using cinematic placeholders from design agent
- Contact form: agent's choice → backend persisted to MongoDB
- Tech: React SPA (React + R3F + GSAP + Framer Motion) — confirmed
- Audio: agent's choice → silent visual-first (audio can be added later)

## User Personas
- **Sports federations / governments** — exploring REVAA for arena/city builds
- **Architects & developers** — checking REVAA's signature & technical capabilities
- **Press / awards juries (Awwwards / FWA)** — judging cinematic quality

## Core Requirements (static)
1. Cinematic dark futuristic aesthetic (obsidian + neon blue + ember orange + silver)
2. Live 3D scenes for Basketball / Badminton / Pool / Sports City
3. Project showcase with luxury case-study imagery
4. Holographic command-center contact form (stored to MongoDB)
5. Glassmorphic floating navbar with magnetic buttons
6. Scroll-driven storytelling with sticky cinematic sections
7. Loader experience that primes the cinematic intent

## Implemented (2026-05-18)
- Backend `/api/contact` (POST + GET) saving `contact_submissions` in MongoDB
- Loader (REVAA SYSTEMS // INITIALIZING) with progress + HUD overlays
- Glass floating navbar (desktop + mobile) with magnetic CTA
- Hero with R3F 3D basketball arena (reflective floor, neon court lines, animated basketball,
  rim/backboard, particle ring, floating holograms, camera orbit)
- Basketball section — 3D arena with dunk arc, LED screens, stadium ring (sticky scroll)
- Badminton section — 3D shuttle with motion trail (sticky scroll)
- Pool section — animated water plane + caustics + rain particles (sticky scroll)
- Sports City — 3D city flythrough with stadium ring + buildings (sticky scroll)
- Project Showcase — bento grid w/ 4 cinematic project cards from design agent images
- Stats band — animated counters + marquee
- Contact / Command Center — holographic form with chips, geo-map, system log
- Footer with studios + practice info
- Scroll progress indicator + side rail HUD
- Fonts: Unbounded (display) + Manrope (body)
- Patched/disabled visual-edits babel plugin for /three/ files (R3F incompatible)

## Known Limitations
- `@emergentbase/visual-edits` is **disabled** (set `enableVisualEdits: false` in craco config)
  because its babel plugin injects `x-line-number` attributes that R3F's `applyProps` cannot
  consume, throwing runtime errors. Re-enabling requires path-based exclusion at the babel
  plugin level (a craco patch is in place but not effective due to read-only module exports).
- No audio yet (per user "you wish" preference — kept silent visual-first)
- No admin dashboard to view submissions (data available via `GET /api/contact`)

## Backlog
- P1: Audio toggle (basketball bounce + ambient) with mute control
- P1: Admin dashboard for contact submissions
- P2: Real project content (replace placeholders when user provides assets)
- P2: Internationalisation
- P3: Page transitions between routes (currently single-page)
- P3: Re-enable visual-edits using post-babel webpack loader exclusion
