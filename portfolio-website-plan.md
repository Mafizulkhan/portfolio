# Portfolio Website — Project Plan
**Mafizul Khan | Embedded Systems / IoT / Full Stack Developer**

---

## 1. Reality Check First

Your spec covers ~18 sections, an admin dashboard, blog, GitHub integration, analytics, and a full backend. That's genuinely a **6–10 week solo build**, not a weekend project. Trying to build all of it at once is the #1 reason portfolio projects stall.

So this plan splits everything into **3 tiers**:

- **Tier 1 — MVP (ship this first, 100% required)**
- **Tier 2 — Differentiators (build after MVP is live)**
- **Tier 3 — Nice-to-have / future** (admin panel, blog CMS, testimonials, analytics)

Ship Tier 1 live on a real domain in 2 weeks. Everything else gets added *after* it's already impressing recruiters — a live site with 5 sections beats a half-built site with 18.

---

## 2. Tier 1 — MVP Scope (Weeks 1–2)

| Section | Why it's MVP | Content needed from you |
|---|---|---|
| Hero | First impression, sets identity | Photo, role list, one-liner |
| About | Who you are, what you build | 3–4 sentence bio |
| Skills | Recruiters scan this first | Your existing lists (already done ✅) |
| Featured Projects (4–6) | This IS your resume | Images, GitHub links, 2–3 line description each |
| Experience | Oil India + NIELIT | Dates, role, 2 bullet outcomes each |
| Resume | Downloadable PDF | Your current resume PDF |
| Contact | So people can reach you | Email, LinkedIn, GitHub, working form |
| Footer | Basic links | — |

**No database, no backend, no admin panel yet.** All project/content data lives in a single `data/projects.js` (or `.json`) file. This is standard practice — even senior devs static-render portfolio content instead of over-engineering a CMS for 6 projects.

---

## 3. Tier 2 — Differentiators (Weeks 3–4, after MVP is live)

Add these once Tier 1 is deployed and you have a live link to share:

1. **Project detail pages** — each project gets its own route (`/projects/rfid-attendance`) with circuit diagrams, PDFs, demo video embed
2. **Category filtering** — Embedded / IoT / AI-ML / Web Dev toggle on the projects grid
3. **GitHub stats widget** — contribution graph + pinned repos via GitHub REST API (no auth needed for public data)
4. **Timeline component** — Class X → XII → B.Tech → Internships → Now
5. **Statistics counters** — animate-on-scroll numbers (projects, certs, techs)
6. **Certificates grid** — click-to-preview, download PDF
7. **Dark/light mode toggle**
8. **Services section** — for freelance inquiries

---

## 4. Tier 3 — Later / Optional

Only build these once Tier 1+2 are live and you actually need them:

- Blog (needs a CMS or MDX pipeline — real time investment)
- Admin dashboard (needs auth + database — real time investment)
- Analytics dashboard
- Testimonials
- Research & Publications
- Gallery

**Recommendation:** skip the custom admin panel entirely at first. Use a headless CMS (e.g. **Sanity** or **Contentful** free tier) if you eventually want to edit projects/blog without redeploying code. Building your own auth + admin CRUD from scratch is a 1–2 week project by itself.

---

## 5. Tech Stack (locked in, keep it simple)

| Layer | Choice | Notes |
|---|---|---|
| Frontend | **Next.js** (React) | SSG for speed + built-in SEO |
| Styling | **Tailwind CSS** | Matches your dark/glassmorphism theme fast |
| Animation | **Framer Motion** | Skip GSAP + Three.js for v1 — extra complexity, marginal payoff |
| Content (Tier 1) | Local JSON/JS files | No database needed yet |
| Contact form | **Resend** or **Formspree** | Email delivery without building a backend |
| Backend (Tier 2+) | Node/Express **only if** you build the admin panel later | Not needed for MVP |
| Database (Tier 2+) | MongoDB Atlas | Only when admin panel is built |
| Deployment | **Vercel** | Free, zero-config for Next.js |
| Domain | Buy a `.dev` or `.me` domain | e.g. `mafizulkhan.dev` — worth the ~$12/yr |

**Cut for now:** Firebase Auth, Three.js, custom admin dashboard, blog CMS. Add only when Tier 1 is live and you feel the actual need.

---

## 6. Design System (from your notes — already good)

```
Background:   #0F172A (dark navy)
Surface:      #1E293B
Primary:      #3B82F6 (blue)
Accent:       #06B6D4 (cyan)
Text light:   #F8FAFC
Pure white:   #FFFFFF
```

- Dark mode default, light mode optional toggle (Tier 2)
- Glassmorphism cards for project/skill tiles
- Circuit-line / particle background on Hero only — keep it light so it doesn't hurt load speed
- Animations: typing effect for role titles, scroll-fade for sections, animated skill/stat counters

---

## 7. Realistic Timeline

| Phase | Scope | Time |
|---|---|---|
| Day 1–2 | Content prep: photo, bio, project write-ups, resume PDF | 2 days |
| Day 3–4 | Next.js + Tailwind setup, design tokens, layout shell | 2 days |
| Day 5–8 | Build Tier 1 sections (Hero → Contact) | 4 days |
| Day 9 | Contact form + deploy to Vercel | 1 day |
| Day 10 | **MVP live** — share the link | — |
| Week 3 | Tier 2: project pages, filtering, GitHub widget, timeline | 5–7 days |
| Week 4+ | Tier 3 as needed | Ongoing |

---

## 8. What I'd Need From You to Start Building

To actually start writing code for the MVP, the fastest path is:
1. Your existing resume (PDF) or its content
2. 4–6 projects with: 1 image each, GitHub link, 2–3 sentence description, tech stack tags
3. A professional photo
4. Your real contact links (LinkedIn, GitHub, email)

---

**Next step:** want me to scaffold the actual Next.js + Tailwind project structure for Tier 1, or start with the Hero + Projects section as a working prototype you can preview?
