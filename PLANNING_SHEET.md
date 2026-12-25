# AuraBrandOS — Master Planning & Decision Sheet

> **Purpose:** This document lists every product, design, AI, and system-architecture choice you need to make before and during the build of **AuraBrandOS**—an AI-powered operating system that helps founders build clear, connected systems for:
> 1. **Brand Identity** (Purpose, Value Proposition, Target Audience, Visual & Verbal Identity)
> 2. **Content Creation System** (Strategy, Ideation, Scripting, Production SOPs, Editing Styles, Publishing Schedule & Platforms)
> 3. **Sales Funneling** (Lead Magnets, Landing Pages, Email Sequences, Monetization)
> 4. **Learning Loop** (Analytics Ingestion, AI Diagnosis, Strategy Adaptation, A/B Experiments)

Each section gives you **concrete options**, **trade-offs**, and a **recommended default** for an indie/V1 launch so you can check off decisions as you go.

---

## Decision Tracker Summary

| Area | Key Decisions to Lock In | Status |
| :--- | :--- | :--- |
| **1. Product Scope** | Target persona, MVP boundary, core UX paradigm, multi-project model | [ ] |
| **2. User Flow & IA** | `Aura Scan` lead-in, onboarding gate, dashboard navigation | [ ] |
| **3. UI / Visual Design** | Aesthetic direction, component library, key interactive views | [ ] |
| **4. Pillar Workflows** | Depth of AI vs. manual control across all 4 systems | [ ] |
| **5. AI Architecture** | Model routing, "Brand Brain" memory, structured outputs, cost caps | [ ] |
| **6. System Design & Stack** | Framework, DB/Vector, Auth, Async Jobs, Billing, Hosting | [ ] |
| **7. Data Model** | Core entities and how the 4 systems share context | [ ] |
| **8. Security & Ops** | Tenant isolation, OAuth token storage, observability | [ ] |

---

## 1. Product Scope & Positioning Choices

### 1.1 Target User (Who is the primary founder?)
- **Option A — Solo Creator / Indie Hacker:** Needs speed, personal brand voice, X/LinkedIn/YouTube Shorts + Gumroad/Stripe digital products.
- **Option B — Early-Stage SaaS / B2B Founder:** Needs positioning, ICP/buyer personas, LinkedIn/Newsletter/SEO + demo/trial funnel.
- **Option C — Small Brand / E-commerce / Agency:** Needs multi-brand workspaces, visual moodboards, team collaboration.
- **Decision:** `[ ]` *(Recommended: Start with **Option A**—it's the fastest to validate and matches the solo-founder tone in `README.md`.)*

### 1.2 Core Interaction Paradigm
How does the founder experience AuraBrandOS?
- **Option A — Guided Pipeline / Step-by-Step OS:** Structured modules (1 → 2 → 3 → 4) with forms, cards, and editable outputs.
- **Option B — Chat-First AI Copilot:** A conversational interface that updates a side-panel "Brand Bible".
- **Option C — Hybrid Workspace (Structured OS + Contextual AI):** Structured dashboards/tables/editors for each pillar, with an embedded AI assistant that reads/writes directly to your Brand Brain.
- **Decision:** `[ ]` *(Recommended: **Option C**—structured outputs are far more usable as a real "operating system" than pure chat.)*

### 1.3 MVP Boundary (What ships in v0.1?)
Look at your 4 pillars and decide what is **Interactive AI Generation + Export** vs. **Live Third-Party Integration** in v0.1:
- **MVP Lean (2–4 weeks):**
  - Pillar 1: AI intake → Editable Brand Bible (Purpose, Value Prop, AI Avatars, Voice Profile, Hex/Font Visual Kit).
  - Pillar 2: 30-day Content Matrix + Script/Post generator + Production/Editing SOPs + Internal Calendar (export CSV/ICS/copy).
  - Pillar 3: Lead magnet outline + Landing page copy + 4-day email sequence generator (copy/export HTML or Markdown).
  - Pillar 4: Manual weekly metric input → AI performance diagnosis + next-week strategy adjustments.
- **MVP Heavy (2–3+ months):**
  - Direct OAuth posting (X, LinkedIn, YouTube), hosted landing pages, built-in email sending, automated analytics sync.
- **Decision:** `[ ]` *(Recommended: **MVP Lean** first, then layer live integrations in v0.2+.)*

### 1.4 Multi-Project vs. Single Brand
Based on `AuraBrandOS_plan.md` (`[[Projects]]`, `New Project`):
- **Option A:** Multiple Brand Projects per account (e.g., Free = 1 project, Pro = unlimited).
- **Option B:** Single brand per account.
- **Decision:** `[ ]` *(Recommended: **Option A**—data model stays clean if `project_id` is scoped from day one.)*

---

## 2. User Flow & Information Architecture

In `AuraBrandOS_plan.md`, you outlined these core screens:
`Landing Page` → `Aura Scan` → `Aura Map` → `Sign up / Login` → `Dashboard` → `New Project` → `Analytics` / `Sales` / `Pricing`

### 2.1 Top-of-Funnel "Aha!" Flow (`Aura Scan` & `Aura Map`)
- **Choice 1 — What is `Aura Scan`?**
  - *Option A:* A free, no-signup 60-second brand audit (user enters website URL or 3-line pitch → AI scores clarity across Identity, Content, Funnel, Feedback).
  - *Option B:* An onboarding questionnaire inside the app after signup.
- **Choice 2 — What is `Aura Map`?**
  - *Option A:* A visual node/system map (like a mini-architecture diagram) showing the founder's 4 pillars, gaps, and generated roadmap—used as the conversion hook into Sign Up to "Save & Build Your OS."
  - *Option B:* A static summary page.
- **Decision:** `[ ]` *(Recommended: **Option A for both**—free `Aura Scan` → interactive `Aura Map` preview → "Sign up to unlock & execute your OS" is a high-converting PLG loop.)*

### 2.2 App Navigation Structure (Inside `Dashboard`)
- **Option A — Left Sidebar OS:**
  - `Overview (Aura Map)`
  - `1. Brand Identity` (Purpose & Offer, Audience Avatars, Verbal Voice, Visual Kit)
  - `2. Content System` (Strategy & Pillars, Idea Bank, Script Studio, Production & Editing SOPs, Calendar)
  - `3. Sales Funnel` (Lead Magnets, Landing Copy, Email Sequences, Offer & CTAs)
  - `4. Learning Loop` (Metrics Input, AI Insights, Experiments)
  - `Settings / Project Switcher / Pricing`
- **Option B — Top Stepper / Horizontal Tabs:** Better for linear wizards, worse for daily use.
- **Decision:** `[ ]` *(Recommended: **Option A**—fits an "OS" mental model and scales cleanly.)*

---

## 3. UI / UX & Visual Design Choices

### 3.1 Aesthetic Direction
- **Option A — Dark-Mode Creator Cockpit (Linear / Raycast / Vercel style):** Deep charcoal `#09090B`, subtle 1px borders, crisp typography, glowing accent for AI actions.
- **Option B — Clean Editorial / Notion-like Light Mode:** Warm paper/off-white `#FAFAFA`, high-contrast serif/sans pairing, calm and distraction-free for writing.
- **Option C — Light + Dark Theme Toggle:** System default with clean semantic CSS tokens.
- **Decision:** `[ ]` *(Recommended: **Option A** or **Option C**—founders associate dark cockpit UIs with "OS / command center" tools, and semantic tokens make light mode easy later.)*

### 3.2 Design System & Component Library
- **Option A — Tailwind CSS + shadcn/ui (Radix primitives):** Full code ownership, fast iteration, accessible modals/drawers/tables, easy to customize.
- **Option B — Mantine / Chakra UI:** Batteries-included components, slightly harder to make look bespoke.
- **Option C — Custom CSS (vanilla `style.css`):** Maximum control, slowest to build complex UIs (calendars, rich editors, charts).
- **Decision:** `[ ]` *(Recommended: **Option A**—Tailwind + shadcn/ui.)*

### 3.3 Specialized UI Components Needed
- **Visual Identity Kit:** Interactive color palette swatch picker (with contrast checker), font pairing previewer, moodboard grid.
- **Audience Avatar Simulator:** Chat-style drawer where the founder can "interview" their AI Target Audience Avatar ("Would you buy this offer? Why not?").
- **Content Calendar:** Month/Week grid (e.g., `@tanstack/react-table` + custom calendar grid or FullCalendar) with platform badges and status pills (`Idea` → `Scripted` → `Filmed` → `Edited` → `Scheduled`).
- **Analytics & Learning Loop:** Lightweight charts (`Recharts` or `Tremor`) + AI Insight cards with one-click "Apply to Next Week's Strategy" buttons.
- **Rich Text / Script Editor:** `Tiptap` or `BlockNote` (for editing scripts, SOPs, and email sequences cleanly).

---

## 4. Detailed Feature Choices Across the 4 Pillars

### Pillar 1: Brand Identity System
| Component | Choices to Make |
| :--- | :--- |
| **Intake Method** | `[ ]` Guided form vs. `[ ]` Conversational AI interview vs. `[ ]` URL/social scrape + form |
| **Purpose & Value Prop** | `[ ]` Generate 3 positioning angles & let founder pick/refine vs. `[ ]` Single output |
| **Target Audience** | `[ ]` Static persona cards vs. `[ ]` **Interactive AI Avatar Chat** (test hooks/offers against your ICP) |
| **Verbal Identity** | `[ ]` Structured Voice Profile (tone sliders, forbidden words, sample phrases, writing rules) saved as global AI context |
| **Visual Identity** | `[ ]` Hex palettes + Google Font pairings + CSS tokens export vs. `[ ]` Also integrate AI image generation (e.g., Flux / Gemini Imagen) for moodboards & logo concepts |

### Pillar 2: Content Creation System
| Component | Choices to Make |
| :--- | :--- |
| **Content Strategy** | `[ ]` Pillar ratio builder (e.g., 40% Educational, 30% Story, 20% Contrarian, 10% Offer) + 30-day rolling matrix |
| **Idea Generation** | `[ ]` Pure LLM ideation from Brand Brain vs. `[ ]` Web search / Reddit / YouTube trend scraping |
| **Writing & Scripting** | `[ ]` Platform-specific templates (X Thread, LinkedIn Post, 60s Reels/TikTok Hook-Value-CTA, YouTube Long-form, Newsletter) |
| **Production System** | `[ ]` Checklists & SOPs (gear/lighting presets, batching workflow, B-roll list auto-extracted from script) |
| **Editing Styles** | `[ ]` Style presets (e.g., *Hormozi-style fast captions*, *Minimalist talking head*, *Screen-record SaaS demo*) that output concrete cut/caption/music instructions |
| **Publishing & Platforms** | `[ ]` **v0.1:** Internal calendar + Export (CSV / Notion / Copy) vs. `[ ]` **v0.2:** OAuth scheduling APIs (X, LinkedIn, YouTube, Buffer/Typefully) |

### Pillar 3: Sales Funneling System
| Component | Choices to Make |
| :--- | :--- |
| **Lead Magnet Builder** | `[ ]` Outline & copy generator vs. `[ ]` Branded PDF export (HTML-to-PDF via Puppeteer/React-PDF) or Notion template generator |
| **Landing Page ("The Bridge")** | `[ ]` High-converting copy blocks (Hero, Pain, Agitation, Solution, Social Proof, CTA) + Export HTML/Tailwind vs. `[ ]` Hosted micro-landing pages (`brand.aurabrandos.com`) |
| **Email Sequences** | `[ ]` AI drafts 4–7 day welcome/nurture sequence (copy/export) vs. `[ ]` Direct sync to Resend / ConvertKit / Beehiiv |
| **Monetization Pathways** | `[ ]` Offer architecture planner (Lead Magnet → Tripwire → Core Offer → High-Ticket) + CTA mapper injected into Content Scripts |

### Pillar 4: Learning Loop (Optimization Engine)
| Component | Choices to Make |
| :--- | :--- |
| **Data Ingestion** | `[ ]` **v0.1:** Manual weekly metric entry or CSV upload vs. `[ ]` **v0.2:** API syncs (YouTube Data API, X API, GA4, Stripe) |
| **AI Diagnosis** | `[ ]` Weekly automated "Brand Retro" summarizing what hooks/formats/offers worked and why |
| **Strategy Auto-Adaptation** | `[ ]` **Human-in-the-loop** (AI proposes weight changes to Content Pillars & Voice rules; founder clicks "Approve") vs. `[ ]` Fully automatic |
| **A/B Testing Playbook** | `[ ]` Experiment tracker (Hypothesis → Variant A vs. B → Metric → Result → Learnings fed back into Brand Brain) |

---

## 5. AI & Prompt Architecture Choices

### 5.1 Model Strategy (Single vs. Multi-Model Router)
- **Fast / Cheap Tier** (Idea generation, tagging, formatting, `Aura Scan` initial pass): e.g., Gemini Flash / GPT-4o-mini / Claude Haiku.
- **Reasoning / Strategy Tier** (Brand positioning, deep script writing, Learning Loop diagnosis): e.g., Gemini Pro / Claude Sonnet / GPT-4o.
- **Image / Visual Tier** (Optional moodboards, thumbnails, brand visuals): e.g., Imagen / Flux / Nano Banana.
- **Decision:** `[ ]` *(Recommended: Abstract behind a lightweight `aiClient` wrapper or Vercel AI SDK so you can route per task and swap models without rewriting business logic.)*

### 5.2 "Brand Brain" Context Architecture (How AI remembers the brand)
The magic of AuraBrandOS is that **Pillar 2, 3, and 4 automatically inherit Pillar 1**.
- **Option A — Structured JSON Context Injection:** Store the Brand Identity (Purpose, ICP, Voice Profile, Offer, Recent Learnings) as a compact, structured JSON/Markdown summary (~1.5k–3k tokens) and inject it into the system prompt of every generation call.
- **Option B — Vector RAG (`pgvector`):** Embed past winning posts, customer research transcripts, and swipe files; retrieve top-K chunks per generation.
- **Option C — Hybrid (Structured Brand Brain + Vector Swipe File):** Always inject the core Brand Brain JSON, and use `pgvector` for large libraries (past scripts, audience research, experiment logs).
- **Decision:** `[ ]` *(Recommended: **Option A** for v0.1, evolving to **Option C** as users accumulate 50+ posts and metrics.)*

### 5.3 Output Format & Streaming
- Use **Structured Outputs (JSON Schema / Zod)** for multi-part UI cards (e.g., 30-day calendar, color palettes, `Aura Scan` scores).
- Use **Text Streaming (SSE)** for long-form scripts, emails, and AI Avatar chat so the app feels instant.

### 5.4 Cost Control & Usage Metering
- How will you prevent runaway AI costs?
  - Token/Credit budget per plan (e.g., Free = 1 Aura Scan + 10 generations/mo; Pro = 500 credits/mo).
  - Rate limiting per user/IP (especially on unauthenticated `Aura Scan` using Upstash Redis).
  - Caching identical/repeated requests.

---

## 6. System Design & Tech Stack Choices

| Layer | Option A (Recommended Indie Stack) | Option B (Alternative) | Your Choice |
| :--- | :--- | :--- | :--- |
| **Frontend + SSR** | **Next.js (App Router) + TypeScript** | Vite + React SPA + separate API | `[ ]` |
| **Styling / UI** | **Tailwind CSS + shadcn/ui** | Mantine / Chakra UI | `[ ]` |
| **AI SDK** | **Vercel AI SDK** (streaming + structured objects + multi-provider) | Official `@google/genai` / OpenAI SDKs directly | `[ ]` |
| **Database** | **PostgreSQL (Supabase or Neon)** + Drizzle/Prisma ORM | SQLite (Turso) / MongoDB | `[ ]` |
| **Vector Search** | **pgvector** (built into Supabase/Neon) | Pinecone / Qdrant | `[ ]` |
| **File Storage** | **Cloudflare R2** or **Supabase Storage** (PDFs, moodboards, exports) | AWS S3 | `[ ]` |
| **Auth** | **Clerk** (fastest UI + orgs) or **Supabase Auth** | Auth.js (NextAuth) | `[ ]` |
| **Async Jobs / Cron** | **Inngest** or **Trigger.dev** (weekly Learning Loop, scheduled syncs) | BullMQ + Redis | `[ ]` |
| **Payments** | **Stripe** (Subscriptions + Credit packs) | Lemon Squeezy / Polar.sh (Merchant of Record) | `[ ]` |
| **Rate Limiting** | **Upstash Redis** (for `Aura Scan` & API protection) | In-memory / DB-based | `[ ]` |
| **Hosting** | **Vercel** (web/API) + **Supabase/Neon** (DB) | Railway / Fly.io (all-in-one Docker) | `[ ]` |
| **Observability** | **Sentry** (errors) + **PostHog** (product analytics) + **Helicone/Langfuse** (LLM cost/latency) | Console logs + basic metrics | `[ ]` |

---

## 7. High-Level Data Model (Core Entities)

Designing the schema around these core tables keeps all 4 pillars connected:

1. **`users`** — `id`, `email`, `plan_tier`, `ai_credits_remaining`, `created_at`
2. **`projects` (Brands)** — `id`, `user_id`, `name`, `niche`, `website_url`, `aura_score`, `created_at`
3. **`brand_identities`** (1:1 with `projects`)
   - `purpose`, `value_proposition`, `mission`
   - `target_audience` (JSONB: pain points, desires, objections, avatar personas)
   - `verbal_identity` (JSONB: tone_traits, forbidden_words, writing_rules, sample_hooks)
   - `visual_identity` (JSONB: primary/secondary/accent hexes, font_pairings, aesthetic_keywords, moodboard_urls)
4. **`content_pillars`** — `id`, `project_id`, `name`, `description`, `target_percentage`
5. **`content_items`** — `id`, `project_id`, `pillar_id`, `platform` (`x`, `linkedin`, `shorts`, `youtube`, `newsletter`), `title`, `hook`, `script_body`, `production_sop` (JSONB), `editing_style`, `status` (`idea`, `draft`, `ready`, `published`), `scheduled_for`, `published_url`
6. **`funnels`** — `id`, `project_id`, `offer_name`, `offer_price`, `monetization_type`, `lead_magnet_spec` (JSONB), `landing_page_copy` (JSONB), `email_sequence` (JSONB array of days)
7. **`metric_snapshots`** — `id`, `project_id`, `content_item_id` (nullable), `period_start`, `period_end`, `impressions`, `clicks`, `leads`, `conversions`, `revenue`
8. **`learning_insights`** — `id`, `project_id`, `diagnosis_summary`, `recommended_changes` (JSONB), `applied_at`
9. **`experiments`** — `id`, `project_id`, `hypothesis`, `variant_a`, `variant_b`, `winner`, `status`

---

## 8. Security, Privacy & Legal Choices

- **Tenant Isolation:** Every query must filter by `user_id` / `project_id` (use Postgres Row-Level Security if using Supabase, or strict middleware checks in Drizzle/Prisma).
- **AI Data Privacy:** Ensure your LLM API tier does not train on user inputs; state this clearly in your Privacy Policy (founders are sensitive about proprietary brand/funnel data).
- **OAuth Token Storage (for v0.2 integrations):** Encrypt third-party access/refresh tokens at rest (AES-256-GCM) before storing in DB.
- **Public `Aura Scan` Abuse Prevention:** Add Cloudflare Turnstile + IP rate-limiting on the unauthenticated scan endpoint so bots don't drain your LLM credits.

---

## 9. Phased Build Roadmap

### Phase 0: Lock Decisions & Prototype (Days 1–3)
- [ ] Finalize choices in Sections 1–6 above.
- [ ] Build clickable wireframes / UI shell for `Landing` → `Aura Scan` → `Aura Map` → `Dashboard`.
- [ ] Define the exact JSON schema for the **Brand Brain**.

### Phase 1: MVP Core (Weeks 1–3)
- [ ] Auth, DB schema, and multi-project workspace.
- [ ] **Pillar 1 (Brand Identity):** Guided intake → Brand Bible generator + AI Avatar chat.
- [ ] **Pillar 2 (Content System):** 30-day matrix + Platform Script Writer + Production/Editing SOPs + Internal Calendar.
- [ ] **Pillar 3 (Sales Funnel):** Lead magnet outline + Landing page copy + 4-day email sequence + Export to Markdown/HTML.
- [ ] **Pillar 4 (Learning Loop v0.1):** Weekly metric input form → AI Retro + Strategy adjustment suggestions.

### Phase 2: Polish, Billing & Launch (Week 4)
- [ ] Free `Aura Scan` lead-magnet flow on the Landing Page.
- [ ] Stripe / Lemon Squeezy pricing & credit limits.
- [ ] Onboarding polish, empty states, export flows, and deploy.

### Phase 3: v0.2+ Integrations (Post-Launch)
- [ ] Direct publishing/scheduling (X, LinkedIn, Beehiiv/ConvertKit).
- [ ] Automated analytics sync (YouTube, GA4, Stripe) feeding the Learning Loop automatically.
- [ ] Branded PDF export for Lead Magnets & Brand Guidelines.
