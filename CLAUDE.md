# CLAUDE.md — Soully Web Application (Production Architecture)

## 1. Role & Objective
You are a Senior Frontend Engineer and UI/UX Architect. Your objective is to build the **Soully** web application from scratch based on the provided SVG design specifications, delivering **production-grade**, high-performance, modular code with rich micro-interactions.

**CRITICAL RULE:** Do **NOT** write simplified, primitive, single-file, or placeholder/demo-level code. Every component must adhere to commercial enterprise standards.

## 2. Mandatory Tech Stack
- **Framework:** React 18+ (Vite or Next.js App Router)
- **Language:** **Strict TypeScript** (`strict: true`, usage of `any` is STRICTLY FORBIDDEN; explicit `interface`/`type` definitions are required for all props, state, and data structures).
- **Styling:** Tailwind CSS (configured with custom design tokens in `tailwind.config.ts`) + `clsx` and `tailwind-merge` (`cn` utility function).
- **Animations:** `framer-motion` (for smooth page transitions, scroll-reveal choreography, slide transitions, and modal animations).
- **Icons:** `lucide-react` + custom vector icons extracted from the SVG mockup.
- **Forms & Validation (for the Reserve Modal):** `react-hook-form` + `zod`.

## 3. Design System & Tokens (Extracted from SVG Mockup)

### Color Palette (Must be configured in `tailwind.config.ts`)
- `brand-primary`: `#325346` (Primary deep forest green — logo, primary CTA buttons, main headings)
- `brand-primary-hover`: `#243D33` (Hover and active states)
- `brand-secondary`: `#4A7262` (Secondary accents)
- `surface-base`: `#FAF9F6` (Warm off-white/cream primary background)
- `surface-elevated`: `#FFFFFF` (Cards and modals)
- `ink-primary`: `#1C2622` (Primary readable body text)
- `ink-muted`: `#64706B` (Secondary descriptions and section numbering)
- `border-subtle`: `rgba(50, 83, 70, 0.15)`

### Typography
- **Display / Headings (`font-serif`):** *Cormorant Garamond* or *Playfair Display* (refined, high-contrast serif).
- **UI / Body / Nav (`font-sans`):** *Plus Jakarta Sans* or *Inter* (clean, modern sans-serif).
- **Numerical Indicators (`01 / 04`):** `tabular-nums` (prevents layout jitter during slide transitions).

## 4. Directory Structure (Clean Architecture)
Enforce the following modular folder structure:

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky/glassmorphic header, mobile drawer menu
│   │   └── Footer.tsx           # Minimalist brand footer
│   ├── sections/
│   │   ├── HeroSlider.tsx       # 1280x800 aspect ratio interactive slider (01 / 04)
│   │   ├── ContentSection.tsx   # Reusable editorial section template (01 · Hamsahtar, etc.)
│   │   └── ExperienceGrid.tsx   # In-section cards and visual gallery
│   ├── modals/
│   │   └── ReserveModal.tsx     # Full-featured reservation modal with Zod validation
│   └── ui/
│       ├── Button.tsx           # Variant-based (primary, ghost, outline) button component
│       └── Container.tsx        # Max-width 1280px responsive container
├── data/
│   └── content.ts               # Strongly-typed data for slides, sections, and navigation
├── hooks/
│   └── useSlider.ts             # Custom hook supporting keyboard (ArrowLeft/Right) and touch swipe
├── types/
│   └── index.ts                 # Global TypeScript interfaces
└── utils/
    └── cn.ts                    # Tailwind class merger utility
```

## 5. Component-Level Specifications

### A. `Navbar.tsx`
- **Left:** `Soully` brand wordmark/logo (`#325346`, smooth scroll to top on click).
- **Center:** Navigation links (`Hamsahtar`, `Kaineri`, `Myezy`) with an animated active indicator underline (`layoutId` via Framer Motion).
- **Right:**
  - `Reserve` button (`#325346` fill, white text, subtle hover scale/color transition). Opens `ReserveModal` on click.
  - User/Profile icon button (opens a clean account/booking status dropdown menu on click).
- **Responsiveness:** Full-screen animated drawer menu on mobile viewports (`< 768px`).

### B. `HeroSlider.tsx` (`1280x800` Design Aspect Ratio)
- Full-viewport or `max-w-[1280px] h-[800px]` visual stage.
- **Interactivity:** Dynamic transitions across 4 slides (`AnimatePresence` with smooth crossfade and subtle parallax zoom).
- **Bottom-Right Indicator:**
  - Exact display format: **`01 / 04`** (active slide index / total slides).
  - Includes previous/next navigation controls, a visual progress bar, and keyboard arrow support.

### C. Core Content Sections (`01 · Hamsahtar` & Subsequent Sections)
Build 3 primary editorial sections matching the typographic hierarchy of the SVG mockup:
1. **Section 01 (`#hamsahtar`):**
   - Eyebrow label: `01 · Hamsahtar`
   - Main Heading (`H2`): `Dañalunni zenn`
   - Subheading / Body: `dañlanni zenn` paired with structured editorial copy and visual cards.
2. **Section 02 (`#kaineri`):**
   - Eyebrow label: `02 · Kaineri` — matching the exact design language and asymmetrical grid layout.
3. **Section 03 (`#myezy`):**
   - Eyebrow label: `03 · Myezy` — matching the exact design language.

### D. `ReserveModal.tsx`
- Triggered by the `Reserve` CTA button in the Navbar.
- **Form Fields:** Experience/Service selection (`Hamsahtar`, `Kaineri`, `Myezy`), Date picker, Guest count, Full Name, Email, and Phone number.
- **Validation & UX:** Real-time error validation via `zod` + `react-hook-form`, transitioning into an animated booking confirmation card upon submission.

## 6. Code Quality Standards
1. **Zero `any` types.** Every variable, function parameter, and return type must be strictly typed.
2. **Accessibility (a11y):** All icon buttons must include `aria-label`; modals must support closing via the `Escape` key and implement proper focus trapping.
3. **Performance:** Implement lazy loading and smooth fade-in transitions for all imagery.
4. **Execution Order:** When starting implementation, first generate `types/index.ts`, `tailwind.config.ts`, and `data/content.ts`, then build each component systematically with complete, production-ready code.