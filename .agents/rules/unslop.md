# Unslop UI Design Principles (Craft over Clutter)

Enforce strict craft standards across all UI components and pages in this project. Prevent generic, vibecoded AI slop.

### 1. Spacing & Grid (The 4px Standard)
- All margins, paddings, gaps, and component heights MUST sit on a 4px grid (e.g. 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px).
- NEVER use arbitrary one-off measurements like `mt-[13px]`, `px-[19px]`, `gap-[7px]`.
- Identical elements in a row/list MUST share exact identical dimensions, padding, and alignment.

### 2. Quiet Chrome & Color Palette
- Keep navigation, backgrounds, cards, and borders quiet. Do NOT spread color across chrome.
- Use a single cohesive neutral ramp (`slate`/`zinc`) with clean borders (`border-slate-200/80` in light, `border-slate-800` in dark).
- Single Intentional Accent: Use MGN brand clinical teal (`#168B78` / `#102D45`) for key callouts and primary actions. NEVER use rainbow gradient borders, neon text gradients, or multi-hue shadows.
- NO floating decorative glow blobs (`blur-3xl bg-purple-500/20`), no glowing button halos, no glossy glassy orbs.

### 3. Typography & Hierarchy
- Use bespoke studio typography (`Clash Display` for headings, `Satoshi` for body/interface).
- NEVER use ALL-CAPS tracked out body text or excessive uppercase tags.
- High contrast, legible typography. Secondary text should remain clear and readable (`text-slate-500` / `text-slate-400`).

### 4. Honest, Concrete Copywriting
- Strip out all generic AI buzzwords: *"10x faster"*, *"Revolutionary AI platform"*, *"Next-gen solution"*, fake counts (*"Trusted by 10,000+ doctors"* without data).
- Write clear, domain-accurate medical and institutional copy (Statutory Council registration, NMC verification, verified locum shifts, accredited CME).

### 5. Native Performance & Compositor Motion
- Keep scrolling native and lightweight (`scroll-behavior: smooth`).
- Never animate layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`). Animate only compositor properties (`transform`, `opacity`).
- Eliminate heavy `backdrop-filter: blur(24px)` repaints over scrolling areas.
