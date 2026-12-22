# Svarakshiya General Website (`svarakshiya-general`) — AI Agent Instructions

> **Source of Truth:** This file defines the mandatory rules for **all AI coding agents** (Claude Code, Gemini / Antigravity, Codex, Cursor, Windsurf, Copilot, etc.) working in `svarakshiya-general`.

---

## 1. Locked Tech Stack

- **Framework:** **React 19 + Vite 6 + TypeScript + Tailwind CSS v4** (SPA).
- **Runtime (Dev/Build):** **Node.js `22.23.5`** (`22.x LTS`, pinned in `.nvmrc`) — NEVER use `bun --bun` as the server/build runtime.
- **Package Manager:** **Bun (`>= 1.4.0`)** — Use `bun install --frozen-lockfile`, `bun add`, `bunx`. Do NOT mix `npm`, `yarn`, or `pnpm` lockfiles.
- **Hosting Config:** Vercel (`vercel.json` with **explicit per-route SPA rewrites** only — never add a blanket `/(.*) -> /index.html` catch-all that could intercept `/3hours-kurtipatternmakingmastery`).

---

## 2. Mandatory Brand, Design & Business Rules

Before making any UI, copy, or styling change, read:

- [DESIGN_RULEBOOK.md](./DESIGN_RULEBOOK.md)
- [design-tokens.json](./design-tokens.json)
- [.agents/skills/svarakshiya-design-system/SKILL.md](./.agents/skills/svarakshiya-design-system/SKILL.md)

Non-negotiable rules for this website:

1. **Official Brand Name:** Always use **`Svarakshiya Institute of Fashion Technology`** consistently across HTML titles/meta, navigation, hero copy, legal pages, modals, and footer (do not use `Fashion Academy`).
2. **Social Proof & Mentor:** `Saranya Rambhilash` (`@saranya_thecouture` / `Saranya_thecouture`), `10+ Years of Experience`, `140K+ Community`, `info@svarakshiya.com`.
3. **Typography & Symbol Safety:** Pair `Poppins` (headings/numerals) + `Montserrat` (body/watermark). Every element containing `₹`, `✦`, `✔`, or `★` **must** use **`Noto Sans`** (`font-noto`).
4. **Public Pricing Rule (21-Day Kurti Mastery Challenge):** Display the actual public price as **`₹7,999/-`** and strikethrough value as **`₹22,990/-`** (`₹7,999/-` curriculum + `₹14,991/-` bonus bundle). **Never** expose private live-webinar attendee discount pricing (`₹1,999/-`) anywhere on this public website.
5. **Evergreen Masterclass Copy:** Do not hardcode workshop batch dates or countdown timers in the Masterclass section; link directly to `https://svarakshiya.com/3hours-kurtipatternmakingmastery`.
6. **Single-Constant Platform URL:** Keep `PLATFORM_URL` centralized in `src/config/platform.ts` (currently defaulting to live `https://svarakshiya-web-preview.vercel.app`, overridable via `VITE_PLATFORM_URL`).
7. **Full-Page Routes:** Keep `/21-day-kurti-mastery-challenge`, `/pricing`, `/privacy-policy`, `/terms`, `/cancellation-refund-policy`, `/contact-us`, and `/about-us` as full-page views with a `← Back to Home` button and explicit per-route rewrites in `vercel.json` (protecting `/3hours-kurtipatternmakingmastery`). Manage legal placeholders centrally in `src/config/legal.ts`.
8. **Conditional GA4:** Only load `gtag.js` via `src/lib/analytics.ts` when `VITE_GA_MEASUREMENT_ID` is configured.
9. **No Secret Leaks:** Never commit `.env` files, keys, or credentials. Only public `VITE_*` placeholders belong in `.env.example`.

---

## 3. Code Quality & Verification

Before concluding any task or committing changes, follow [.agents/skills/code-quality-check/SKILL.md](./.agents/skills/code-quality-check/SKILL.md):

```bash
bun run check   # prettier --check . && eslint . && tsc --noEmit
bun run build   # tsc --noEmit && vite build
```

---

## 4. Available Rules & Skills (Agent-Agnostic)

- [.agents/rules/project-guardrails.md](./.agents/rules/project-guardrails.md) — Always-on repository guardrails.
- [.agents/skills/svarakshiya-design-system/SKILL.md](./.agents/skills/svarakshiya-design-system/SKILL.md) — Visual tokens, typography, layout patterns, photography, and copy rules.
- [.agents/skills/code-quality-check/SKILL.md](./.agents/skills/code-quality-check/SKILL.md) — Format, lint, typecheck, and build verification steps.
