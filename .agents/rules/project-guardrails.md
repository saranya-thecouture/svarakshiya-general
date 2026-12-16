---
trigger: always_on
---

# Project Guardrails (`svarakshiya-general`)

- Always use **Bun** (`bun install --frozen-lockfile`, `bun add`, `bunx`) for package management and **Node.js `22.23.5`** as the runtime — never use `bun --bun` or introduce `npm`/`yarn`/`pnpm` lockfiles.
- Enforce the official brand name **`Svarakshiya Institute of Fashion Technology`** everywhere; never reintroduce `Fashion Academy`.
- Follow exact color tokens, dual-tone split bars (`#E11D48` + `#F59E0B` on `#FAF7F2`; `#FCD34D` + `#E11D48` on `#02220E`), and font pairing (`Poppins` + `Montserrat` + mandatory `Noto Sans` for `₹`, `✦`, `✔`, and `★`) from `DESIGN_RULEBOOK.md` and `design-tokens.json`.
- **Never** expose _21-Day Kurti Mastery Challenge_ or _Learning Platform_ pricing anywhere on this public website; keep those fees strictly inside the signed-in Student Learning Platform.
- Keep `3-Hour Kurti Pattern Making Masterclass` copy evergreen (no hardcoded event dates/countdowns) and keep `PLATFORM_URL` centralized in `src/config/platform.ts`.
- Keep `/pricing`, `/privacy-policy`, `/terms`, `/cancellation-refund-policy`, `/contact-us`, and `/about-us` as full-page views with explicit per-route rewrites in `vercel.json` — never replace with a blanket `/(.*) -> /index.html` catch-all rewrite that could intercept `/3hours-kurtipatternmakingmastery`.
- Never commit `.env` files or secrets; keep only public `VITE_*` placeholders in `.env.example`.
- Run `bun run check` and `bun run build` before concluding any code change.
