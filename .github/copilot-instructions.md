# Aaryan Singh Portfolio Website — Master Build Plan

## Goal

Build a modern, elegant, smooth-scrolling portfolio website inspired by charlesleclerc.com.

The experience should feel immersive.

User keeps scrolling horizontally + vertically through sections like storytelling.

Plain, minimal, premium, impactful.

---

# Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- GSAP ScrollTrigger (for advanced horizontal sections)
- Lenis (smooth scrolling)
- Magic UI components where useful
- Three.js only if needed (light usage)
- next/font for typography
- Responsive for mobile/tablet/desktop

---

# Design Language

## Keywords

Minimal  
Luxury  
Modern  
Confident  
Sharp  
Smooth  
Elegant  
Technical but Human

## Colors

Background: #0A0A0A  
Surface: #111111  
Primary Text: #FFFFFF  
Muted Text: #A1A1AA  
Accent: #38BDF8 or subtle gradient

## Typography

Use premium fonts:

- Geist
- Inter
- Satoshi
- General Sans

Use large bold headlines.

---

# Website Structure

## 1. Hero Landing Section

Full screen.

Animated background already added from 21st.dev.

Overlay content:

AARYAN SINGH

Full Stack Engineer  
Building performant products, immersive experiences & scalable systems.

CTA Buttons:

- View Work
- Resume
- Contact

Scroll indicator at bottom.

Animation:
Fade + Parallax entrance.

---

## 2. About Me (Vertical Section)

Split layout:

Left:
Large heading "Who I Am"

Right:
Short story:

Engineer focused on building products that merge design, speed and scale.

Experience across aerospace systems, analytics platforms, AI workflows and full stack development.

Worked with Next.js, FastAPI, MongoDB, Docker, cloud systems and data intensive applications.

Reference from resume: :contentReference[oaicite:0]{index=0}

---

## 3. Horizontal Scroll Experience — Skills Showcase

Pinned section.

As user scrolls vertically, cards move horizontally.

Cards:

- Frontend Engineering
- Backend Systems
- UI / UX Systems
- Performance Optimization
- Data Visualization
- Cloud + DevOps
- AI Integrations

Each card has icons + subtle motion.

Use GSAP ScrollTrigger pinning.

---

## 4. Projects Showcase (Premium Section)

Each project = fullscreen slide.

## Project 1: Sarla Aviation

Telemetry analysis platform.  
Grafana-like dashboards.  
Millions of time-series datapoints.  
M4 progressive rendering.

Stack:
Next.js, FastAPI, MongoDB, Docker, uPlot

Reference: :contentReference[oaicite:1]{index=1}

---

## Project 2: CoffeeTable.VC

AI research platform for investment analysis.

Pitch deck upload → AI memo generation → live editing.

Reference: :contentReference[oaicite:2]{index=2}

---

## Project 3: Makura World

Marketplace connecting creators with buyers.

Reference: :contentReference[oaicite:3]{index=3}

---

Each project page should include:

- Large title
- Tech stack chips
- Description
- Motion reveal
- "View Case Study" button
- Optional live preview

---

## 5. Experience Timeline

Vertical animated timeline.

- Sarla Aviation
- Okulo Aerospace

Smooth reveal on scroll.

Reference: :contentReference[oaicite:4]{index=4}

---

## 6. Metrics Section

Animated counters:

2+ Years Experience  
500+ DSA Problems Solved  
3+ Production Systems Built  
Millions of Data Points Processed

Reference: :contentReference[oaicite:5]{index=5}

---

## 7. Resume Download Section

Elegant card.

Headline:

Want the full story?

Button:

Download Resume

---

## 8. Contact Section

Minimal premium footer.

Email  
LinkedIn  
GitHub  
LeetCode

CTA:

Let's build something exceptional.

Reference: :contentReference[oaicite:6]{index=6}

---

# Motion Guidelines

## Use Framer Motion for:

- Fade in
- Slide up
- Stagger children
- Hover scale

## Use GSAP for:

- Horizontal pinned sections
- Scroll storytelling
- Parallax

## Use Lenis for:

- Smooth scroll

---

# Performance Rules

- Lazy load heavy sections
- Dynamic import GSAP
- Avoid unnecessary rerenders
- Optimize images
- Use next/image
- Use memoized components
- Prefer CSS transforms

---

# Folder Structure

/app
/page.tsx

/components
/navbar.tsx
/hero.tsx
/about.tsx
/skills-scroll.tsx
/projects.tsx
/timeline.tsx
/metrics.tsx
/resume.tsx
/contact.tsx

/lib
/animations.ts

/data
/projects.ts
/experience.ts

/docs
portfolio-master-plan.md

---

# Copilot Instructions

When generating code:

- Keep code modular
- Use reusable components
- Use clean TypeScript types
- Maintain premium minimal styling
- Ensure mobile responsiveness
- Add motion tastefully
- Avoid clutter
- Prioritize performance

---

# Build Order

1. Layout + Fonts
2. Hero
3. About
4. Horizontal Skills Scroll
5. Projects Slides
6. Timeline
7. Resume CTA
8. Contact
9. Mobile Optimization
10. Final polish animations

---

# Important UX Rule

User should feel like they are progressing through an experience, not reading a resume.

---

# Final Brand Statement

Aaryan Singh — Engineer crafting fast systems and beautiful digital experiences.
