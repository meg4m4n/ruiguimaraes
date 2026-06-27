# Rui Guimarães — Personal Site (ruiguimaraes.dev)

## Original Problem Statement
World-class, premium, highly-animated single-page personal website for AI business consultant Rui Guimarães. NOT a portfolio — positions him as someone Fortune 500s hire to solve impossible operational problems with AI + custom software. Reference bar: Apple, Linear, Vercel, Stripe, Nothing, Framer Awards. Dark mode (#050505) + electric orange (#FF6A00).

## User Choices
- Bilingual EN/PT with language toggle.
- "Book a Discovery Call" + contact links open email client (mailto).
- Fictional-but-realistic project/testimonial content.
- Pure design/animation focus — NO AI features, NO backend/auth.
- Contact: real LinkedIn/email to be provided (currently placeholders).

## Architecture
- Frontend-only React SPA (CRA + Tailwind + shadcn). No backend/DB used.
- Smooth scroll: Lenis (bypass with `?nolenis=1`). Animations: Framer Motion + custom canvas neural network.
- i18n via React context in `src/i18n.js` (EN/PT). Contact constants there too.
- Components in `src/components/site/`: Loader, CustomCursor, NeuralBackground, Logo, Nav, Hero, About, Approach, WhatIBuild, Transformation, FeaturedProjects, Different, Technology, Stats, Testimonials, Contact, Footer. Motion primitives + scroll helpers in `src/lib/ui-motion.jsx`.

## Implemented (2026-06-27)
- Intro loader (rAF + safety timeout), animated RG logo, custom cursor, magnetic buttons, tilt cards, mouse-reactive neural background, scroll progress bar.
- All sections: Hero, How I Think timeline, Approach flow, What I Build bento + integrations marquee, interactive Chaos→AI Transformation slider, Featured Projects with animated modals + fake UI mockups, What Makes Me Different, Technology cloud, animated Stats counters, Testimonials slider, Contact (mailto), minimal Footer.
- Bilingual EN/PT toggle across all content.
- SEO meta/OG/keywords + canonical in index.html.
- Edits: Stats = 36 Projects / 11 Businesses / 80+ Odoo modules / 210+ Processes / 3 Countries / 7 Industries. First bento card = "Project Management for Developers & Constructors". Email = me@ruiguimaraes.dev. GitHub removed from footer.
- Verified end-to-end by testing agent: frontend 100%, scrollable (12002px), no console errors.

## Backlog / Next
- P1: Replace placeholder contact details (LinkedIn URL) with real ones once provided.
- P2: Optional real Calendly/Cal.com booking link for the Discovery Call CTA.
- P2: OG share image asset; favicon with RG logo.
- P2: Optional blog/case-study deep pages.
