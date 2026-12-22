---
trigger: always_on
---

# Project Guardrails (`svarakshiya-general`)

- Always use **Bun** (`bun install --frozen-lockfile`, `bun add`, `bunx`) for package management and **Node.js `22.23.5`** as the runtime — never use `bun --bun` or introduce `npm`/`yarn`/`pnpm` lockfiles.
- Enforce the official brand name **`Svarakshiya Institute of Fashion Technology`** everywhere; never reintroduce `Fashion Academy`.
- Follow the restrained **4-color logo-derived website palette** (`#FAF5EE` / `#F2E9DC` Warm Silk Cream, `#4D112A` / `#390C1E` Royal Burgundy, `#DEA144` Antique Gold, `#1E1518` / `#5E504B` Deep Espresso Ink, `#FFFFFF` raised cards) and font pairing (`Poppins` + `Montserrat` + mandatory `Noto Sans` for `₹`, `✦`, `✔`, and `★`). Do not reintroduce Forest Green, Blush Pink, Rose, Teal, Mint, or Lemon Yellow on `svarakshiya-general`.
- Display public pricing for _21 Day Kurti Mastery Challenge_ strictly as **`₹7,999/-`** (actual) and **`₹22,990/-`** (strikethrough). **Never** expose private live-webinar attendee discount pricing (`₹1,999/-`) anywhere in `src/`, `public/`, or `dist/`.
- Keep `3-Hour Kurti Pattern Making Masterclass` copy evergreen (no hardcoded event dates/countdowns) and keep `PLATFORM_URL` centralized in `src/config/platform.ts` (live default: `https://svarakshiya-web-preview.vercel.app`).
- Keep `/21-day-kurti-mastery-challenge`, `/pricing`, `/privacy-policy`, `/terms`, `/cancellation-refund-policy`, `/contact-us`, and `/about-us` as full-page views with explicit per-route rewrites in `vercel.json` — never replace with a blanket `/(.*) -> /index.html` catch-all rewrite that could intercept `/3hours-kurtipatternmakingmastery`.
- Never commit `.env` files or secrets; keep only public `VITE_*` placeholders in `.env.example`.
- Run `bun run check` and `bun run build` before concluding any code change.
