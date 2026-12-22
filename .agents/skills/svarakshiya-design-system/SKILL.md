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
   - Mentor: `Saranya Rambhilash` (`@saranya_thecouture` / `Saranya_thecouture`), `10+ Years of Experience`, `140K+ Community`, `info@svarakshiya.com`.
   - Mission: _"Empowering 1 Million women to master pattern making and garment construction with confidence."_
   - Keep student testimonials verbatim (`src/data/testimonials.ts`); never fabricate quotes.

2. **Restrained 4-Color Heritage Palette (Derived From `public/images/logo.png`):**
   - **Warm Silk Cream (`#FAF5EE`, recessed `#F2E9DC`, raised cards `#FFFFFF`):** Continuous light canvas across Navbar, About, Journey, Spotlight, Testimonials, and compliance pages.
   - **Royal Burgundy (`#4D112A`, hover `#390C1E`):** Exact `logo.png` background — dramatic Hero canvas, Footer bookend, headings, nav links, active journey step, and Learning Platform VIP card.
   - **Antique Couture Gold (`#DEA144`):** Exact `logo.png` lettering — unified borders, hairline diamond rules (`HeritageRule`), Hero primary CTA fill (with `#1E1518` text), checkmarks, stars (`font-noto`), badges, and SVG pattern-drafting line art.
   - **Deep Espresso Ink (`#1E1518`, muted `#5E504B`):** Readable body copy and high-contrast text on `#DEA144` fills.
   - **Contrast & Restraint Rule:** Do **not** reintroduce Forest Green (`#02220E`), Teal (`#004748`), Mint (`#D1FAE5`), Blush Pink (`#FFE4E6` / `#FECDD3`), Rose (`#E11D48`), or bright Lemon Yellow (`#FCD34D`) on the website. On light surfaces, use `#DEA144` only for borders, icons, stars, rules, and badges with dark text.

3. **Typography & Indian Rupee (`₹`) Safety:**
   - Headings & Numerals: `Poppins` (`600`/`700`/`800`), two-tone `#1C1917` + `#701A35` on light canvases.
   - Body Copy & Handle Watermark (`Saranya_thecouture`): `Montserrat` (`400`/`500`/`600`/`700`).
   - **Critical Rule:** Every text run containing `₹`, `✦`, `✔`, or `★` **MUST** explicitly use **`Noto Sans`** (`font-noto` / `'Noto Sans', 'Poppins', sans-serif`) so glyphs never corrupt across browsers or exports.

4. **Website-Specific Product & Compliance Rules:**
   - **Public Pricing Rule:** Display _21 Day Kurti Mastery Challenge_ publicly as **`₹7,999/-`** (actual) and **`₹22,990/-`** (strikethrough). Never expose private webinar-attendee discount pricing (`₹1,999/-`) on the public website.
   - **Evergreen Masterclass Section:** Do not hardcode workshop dates or countdown timers on the Masterclass section.
   - **Authentic Heritage Motifs:** Use fine-line zari vector motifs (`RoyalElephantMotif`, `PeacockFlourishMotif`, `LotusMedallionDivider`, `PaisleyCorner` in `src/components/HeritageMotifs.tsx`) strictly in `#DEA144` / `#4D112A` without cheesy clipart.
   - **Full-Page Routes:** Maintain `/21-day-kurti-mastery-challenge`, `/pricing`, `/privacy-policy`, `/terms`, `/cancellation-refund-policy`, `/contact-us`, and `/about-us` as full-page views with `← Back to Home`.

5. **Imagery Direction:**
   - Warm daylight Indian couture and authentic mentor studio photography only (see `public/images/`). Never use cheesy clipart, sterile office stock, or neon tech gradients.
   - Use circular framing with `#FFFFFF` solid ring (`#4D112A` Royal Burgundy backing) + `#DEA144` dashed outer ring for the mentor portrait on `#FAF5EE`.
