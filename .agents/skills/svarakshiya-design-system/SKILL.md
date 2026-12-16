---
name: svarakshiya-design-system
description: Enforce the exact visual identity, color tokens, typography rules, layout blueprints, imagery taste, and brand voice of Svarakshiya Institute of Fashion Technology (Saranya_thecouture) across the website, pages, components, and branded deliverables. Trigger whenever creating or editing any Svarakshiya-branded UI or copy.
---

# Svarakshiya Design System Skill

Before designing, writing HTML/CSS/TSX, editing components, or drafting copy for **Svarakshiya Institute of Fashion Technology** (`Saranya_thecouture` / `svarakshiya.com`), **always read** the repository rulebook and tokens:

- [DESIGN_RULEBOOK.md](../../../DESIGN_RULEBOOK.md)
- [design-tokens.json](../../../design-tokens.json)

## Mandatory Execution Rules

1. **Brand Naming & Voice (`svarakshiya-general` Alignment):**
   - Official name: **`Svarakshiya Institute of Fashion Technology`** (always use this consistently across titles, meta, navbar, hero, legal pages, modals, and footer — do not use `Fashion Academy`).
   - Mentor: `Saranya Rambhilash` (`@saranya_thecouture` / `Saranya_thecouture`), `10+ Years of Experience`, `100K+ Community`, `info@svarakshiya.com`.
   - Mission: _"Empowering 1 Million women to master pattern making and garment construction with confidence."_
   - Keep student testimonials verbatim (`src/data/testimonials.ts`); never fabricate quotes.

2. **Exact Color Fidelity (Never Substitute Generic Defaults):**
   - Light Canvas: `#FAF7F2` (Cards: `#FFFFFF`, mentor card: `#FAF8F5`, Borders: `#FECDD3` Blush Rose or `#E7E5E4` Warm Stone).
   - Dark / Focal Canvases: Deep Forest Green `#02220E` (Mentor Authority & Testimonials) and Deep Burgundy `#701A35` (Top stripe, focal card, CTAs; `#4E122B` footer).
   - Accents: Bright Gold `#FCD34D` (`Launching Soon` pills, focal borders, dashed portrait ring, dark-surface checks/eyebrows), Split Accent Bars (`#E11D48` + `#F59E0B` on light; `#FCD34D` + `#E11D48` on dark), Deep Berry `#831843` (subheads/eyebrows), Crimson `#800D34` (hero eyebrow pill).

3. **Typography & Indian Rupee (`₹`) Safety:**
   - Headings & Numerals: `Poppins` (`600`/`700`/`800`), two-tone `#1C1917` + `#701A35` on light canvases.
   - Body Copy & Handle Watermark (`Saranya_thecouture`): `Montserrat` (`400`/`500`/`600`/`700`).
   - **Critical Rule:** Every text run containing `₹`, `✦`, `✔`, or `★` **MUST** explicitly use **`Noto Sans`** (`font-noto` / `'Noto Sans', 'Poppins', sans-serif`) so glyphs never corrupt across browsers or exports.

4. **Website-Specific Product & Compliance Rules:**
   - **No Public Platform Pricing:** Never expose _21-Day Kurti Mastery Challenge_ or _Learning Platform_ pricing anywhere on the public website. Show **Members-Only Access** (signed-in portal only) on `/pricing`.
   - **Evergreen Masterclass Card:** Do not hardcode workshop dates or countdown timers on the Hero or Spotlight cards.
   - **Full-Page Compliance Routes:** Maintain `/pricing`, `/privacy-policy`, `/terms`, `/cancellation-refund-policy`, `/contact-us`, and `/about-us` as full-page views with `← Back to Home`.

5. **Imagery Direction:**
   - Warm daylight Indian couture and authentic mentor studio photography only (see `public/images/`). Never use cheesy clipart, sterile office stock, or neon tech gradients.
   - Use circular framing with `#FFFFFF` solid ring (`#004748` backing) + `#FCD34D` dashed outer ring for the mentor portrait on `#02220E`.
