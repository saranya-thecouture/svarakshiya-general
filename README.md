# Svarakshiya Institute of Fashion Technology — Main Website

Single-page academy gateway website built with **React + Vite + TypeScript + Tailwind CSS v4** (package manager: **Bun**, runtime: **Node.js `22.23.5`**), following [DESIGN_RULEBOOK.md](./DESIGN_RULEBOOK.md) and [design-tokens.json](./design-tokens.json).

## Agent Instructions, Design Rulebook & Skills

This repository is configured in an **agent-agnostic** layout compatible with Claude Code, Gemini / Antigravity, Codex, Cursor, Windsurf, and Copilot:

- [AGENTS.md](./AGENTS.md) — Single source of truth for stack, brand, privacy, compliance, and quality rules (`CLAUDE.md` and `GEMINI.md` point here).
- [DESIGN_RULEBOOK.md](./DESIGN_RULEBOOK.md) & [design-tokens.json](./design-tokens.json) — Visual identity, color tokens, typography (`Poppins` + `Montserrat` + `Noto Sans`), and layout rules.
- [.agents/rules/project-guardrails.md](./.agents/rules/project-guardrails.md) — Always-on repository guardrails.
- [.agents/skills/svarakshiya-design-system/SKILL.md](./.agents/skills/svarakshiya-design-system/SKILL.md) — Design system execution skill.
- [.agents/skills/code-quality-check/SKILL.md](./.agents/skills/code-quality-check/SKILL.md) — Format, lint, typecheck, and build verification skill.

## Scripts

```bash
bun install
bun run dev           # Local Vite dev server
bun run check         # Prettier check + ESLint + TypeScript typecheck
bun run build         # Production build into dist/
bun run preview       # Preview production build
```

## Environment Variables (`.env`)

Copy `.env.example` to `.env` when configuring production values:

- `VITE_PLATFORM_URL` — Base URL of the student learning platform (e.g., `https://svarakshiya-web.vercel.app` or your custom subdomain). Leave empty while launching soon: **Login**, **Sign Up**, and the **Svarakshiya Learning Platform** card will display a **Launching Soon** badge/modal instead of a broken link.
- `VITE_GA_MEASUREMENT_ID` — Optional Google Analytics 4 Measurement ID (e.g., `G-XXXXXXXXXX`). Loaded conditionally only when set.

## Razorpay Compliance & Business Placeholders

Update `src/config/legal.ts` before Razorpay KYC review to replace the marked placeholders (`[Registered Operating Address]`, `[Support Phone / WhatsApp Number]`, `[Grievance Officer Name]`).

Full-page compliance routes (each with a `← Back to Home` button):

- `/pricing`
- `/privacy-policy`
- `/terms`
- `/cancellation-refund-policy`
- `/contact-us`
- `/about-us`

## Production Cutover Note — Protecting `/3hours-kurtipatternmakingmastery`

`vercel.json` intentionally uses **explicit per-route rewrites** instead of a blanket `/(.*) -> /index.html` catch-all so it will not intercept `/3hours-kurtipatternmakingmastery` on `svarakshiya.com`.

If the main website and the separate masterclass landing page deployment both serve under `https://svarakshiya.com` at production cutover, add an explicit external proxy rewrite **above** your SPA routes in `vercel.json` (Vercel JSON does not allow `//` comments):

```json
{
  "rewrites": [
    {
      "source": "/3hours-kurtipatternmakingmastery",
      "destination": "https://<MASTERCLASS_DEPLOYMENT_HOST>/3hours-kurtipatternmakingmastery"
    },
    {
      "source": "/3hours-kurtipatternmakingmastery/:path*",
      "destination": "https://<MASTERCLASS_DEPLOYMENT_HOST>/3hours-kurtipatternmakingmastery/:path*"
    },
    { "source": "/pricing", "destination": "/index.html" },
    { "source": "/privacy-policy", "destination": "/index.html" },
    { "source": "/terms", "destination": "/index.html" },
    { "source": "/cancellation-refund-policy", "destination": "/index.html" },
    { "source": "/contact-us", "destination": "/index.html" },
    { "source": "/about-us", "destination": "/index.html" }
  ]
}
```
