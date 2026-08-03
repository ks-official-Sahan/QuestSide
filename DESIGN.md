# Design System

## Visual Theme
- **Style:** Ethereal Glass / Luxury Architecture
- **Base Canvas:** OLED Vantablack (`#050505`) with deep navy undertones (`#0A0F1D`).
- **Primary Accent:** Ethereal Gold (`#C5A059`, hover `#D4AF37`, glow `rgba(197, 160, 89, 0.25)`).
- **Secondary Accent:** Deep Navy (`#1B2A4A`, hover `#253B66`).
- **Text & Ink:** Pure White (`#FFFFFF`, opacity tiers `0.95`, `0.70`, `0.45`).
- **Containers:** Double-bezel concentric squircles with translucent glass backdrop (`backdrop-blur-xl bg-white/[0.03] border border-white/[0.08]`).

## Typography
- **Display Font:** `Outfit` (sans-serif), bold & medium weights.
- **Body Font:** `Inter` (sans-serif), regular & medium weights.
- **Monospace Font:** `JetBrains Mono` / `Geist Mono` for stats, RERA ORN badges, and technical specs.
- **Display Heading Rules:** Max size clamp ≤ 5.5rem, letter-spacing ≥ -0.03em, `text-wrap: balance`.
- **Body Copy Rules:** Max line length 65-75ch, line-height 1.625 (`leading-relaxed`), opacity 0.85+.

## Components & Micro-Interactions
- **Buttons:** Fully rounded pill buttons (`rounded-full`) with nested arrow indicators (`↗`) in circular icon badges. Active press physics: `scale(0.97)` over 200ms cubic-bezier transition.
- **Cards:** Double-bezel rounded containers (`rounded-[2rem] p-2 bg-white/5 border border-white/10` outer, `rounded-[calc(2rem-0.5rem)]` inner).
- **Navigation:** Blur-backed floating glass header with active indicator springs.
- **Accessibility:** Minimum contrast 4.5:1 on all text, focus rings `focus-visible:ring-2 focus-visible:ring-[#C5A059]`.
