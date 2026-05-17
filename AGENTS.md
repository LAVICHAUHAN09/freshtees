# AGENTS.md

## Project Overview

FreshTees is a Stripe-integrated e-commerce storefront for funny and motivational t-shirts. Built on TanStack Start (file-based routing, SSR-capable), deployed on Netlify.

## Directory Structure

```
src/
  components/
    BuyButton.tsx         # Stripe checkout trigger; disables itself if STRIPE_SECRET_KEY is absent
  data/
    products.ts           # Product catalog — single source of truth for all 20 tees
  lib/
    stripe.ts             # Server functions: getStripeEnabled, createCheckoutSession
  routes/
    __root.tsx            # Root layout: sticky header, footer, global fonts/meta
    index.tsx             # Homepage: hero, category filter pills, alternating product grid
    products/
      $productId.tsx      # Product detail: large tee preview, description, buy button
    checkout/
      success.tsx         # Post-payment success page
      cancel.tsx          # Cancelled checkout page
  styles.css              # Tailwind + Google Fonts import + CSS custom properties
```

## Data Model

Products are defined in `src/data/products.ts`. Each product has:

- `id` — unique integer
- `name` — display name
- `slogan` — newline-separated text shown in the tee preview card (rendered as bold display type)
- `color` / `textColor` — background and text color for the tee preview (no external images needed)
- `category` — `'funny' | 'motivational' | 'relatable'` (used for filter pills on homepage)
- `price` — in USD dollars (Stripe receives `price * 100` for cents)
- `image` — kept as `/placeholder.png` for Stripe product image metadata

## Design System

- **Fonts**: Bebas Neue (display/headings, loaded from Google Fonts), Instrument Sans (body)
- **Colors** (CSS variables in `styles.css`):
  - `--cream: #f5f0e8` — page background
  - `--ink: #1c1c1c` — primary text and borders
  - `--orange: #ff4b1f` — brand accent
  - `--yellow: #ffe135` — secondary accent
- **Tee preview cards**: colored `<div>` with the slogan text in Bebas Neue — no external image dependency
- **Button classes**: `.btn-primary`, `.btn-outline` — defined in `styles.css`
- **Filter pills**: `.filter-pill` with category modifiers `.pill-funny`, `.pill-motivational`, `.pill-relatable`

## Key Patterns

### Adding Products
Add entries to the `products` array in `src/data/products.ts`. All pages derive from this file — no other changes needed.

### Stripe Checkout Flow
1. `BuyButton` calls the `createCheckoutSession` server function with a `productId`
2. Server creates a Stripe Checkout session and returns the session URL
3. Client redirects to Stripe; on completion redirects to `/checkout/success` or `/checkout/cancel`
4. If `STRIPE_SECRET_KEY` is not set, `getStripeEnabled` returns `false` and `BuyButton` renders disabled

### Category Filtering
Filtering is client-side state in `index.tsx`. The `activeCategory` state filters the `products` array before rendering. No route changes or server calls needed.

## Coding Conventions

- TypeScript strict mode; use `type` keyword for type-only imports
- Path alias `@/` maps to `src/`
- Inline styles used for design-system-aware values that reference CSS variables
- Tailwind utility classes used for layout helpers where CSS variables aren't needed
- No comments unless the reason is non-obvious
- `createServerFn` from `@tanstack/react-start` for any server-side logic

## Environment Variables

| Variable | Purpose |
|---|---|
| `STRIPE_SECRET_KEY` | Enables Stripe Checkout |
| `SITE_URL` | Stripe redirect base URL (defaults to localhost:3000) |

---

## Original Template Overview (preserved for reference)

An interactive resume/portfolio application with an AI-powered assistant. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| AI | TanStack AI with multi-provider support |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   ├── favicon.ico
│   ├── logo.png
│   ├── tanstack-circle-logo.png
│   └── tanstack-word-logo-white.svg  # TanStack wordmark logo (white) used in header/nav.
├── src
│   ├── components
│   │   ├── BuyButton.tsx  # Stripe checkout button component.
│   │   ├── Header.tsx  # Header with nav.
│   │   ├── HeaderNav.tsx  # Navigation sidebar template: mobile menu, Home link, add-on routes; EJS-driven for dynamic route generation.
│   │   ├── ProductAIAssistant.tsx  # AI shopping assistant component.
│   │   └── ProductRecommendation.tsx  # Product recommendation card display.
│   ├── data
│   │   └── products.ts  # Product catalog data.
│   ├── lib
│   │   ├── product-ai-hook.ts  # useProductChat hook for /api/product-chat.
│   │   ├── product-tools.ts  # AI tools: getProducts, recommendProduct.
│   │   └── stripe.server.ts  # Stripe server utilities for checkout.
│   ├── routes
│   │   ├── checkout
│   │   │   ├── cancel.tsx  # Stripe checkout cancel page.
│   │   │   └── success.tsx  # Stripe checkout success page.
│   │   ├── products
│   │   │   └── $productId.tsx  # Product detail page with BuyButton, recommendation.
│   │   ├── __root.tsx  # Root layout: Header, styles.
│   │   ├── api.product-chat.ts  # POST handler for product AI chat.
│   │   └── index.tsx  # Product catalog home with ProductAIAssistant.
│   ├── store
│   │   └── product-assistant.ts  # Zustand store for assistant open state.
│   ├── router.tsx  # TanStack Router setup: creates router from generated routeTree with scroll restoration.
│   └── styles.css  # Global styles: Tailwind, prose.
├── .gitignore  # Template for .gitignore: node_modules, dist, .env, .netlify, .tanstack, etc.
├── AGENTS.md  # This document provides an overview of the project structure for developers and AI agents working on this codebase.
├── netlify.toml  # Netlify deployment config: build command (vite build), publish directory (dist/client), and dev server settings (port 8888, target 3000).
├── package.json  # Project manifest with TanStack Start, React 19, Vite 7, Tailwind CSS 4, and Netlify plugin dependencies; defines dev and build scripts.
├── pnpm-lock.yaml
├── tsconfig.json  # TypeScript config: ES2022 target, strict mode, @/* path alias for src/*, bundler module resolution.
└── vite.config.ts  # Vite config template: TanStack Start, React, Tailwind, Netlify plugin, and optional add-on integrations; processed by EJS.
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `api.*.ts` - Server API endpoints (e.g., `api.resume-chat.ts` → `/api/resume-chat`)

### Component Architecture

**UI Primitives** (`src/components/ui/`):
- Radix UI-based, Tailwind-styled
- Card, Badge, Checkbox, Separator, HoverCard

**Feature Components** (`src/components/`):
- Header, HeaderNav, ResumeAssistant

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs and education frontmatter |
| `styles.css` | Tailwind imports + CSS custom properties (oklch colors) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- `cn()` helper for conditional class merging
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation
- Type-only imports with `type` keyword

### State Management
- React hooks for local state
- Zustand if you need it for global state
### Ecommerce Integration

Ecommerce site with Stripe checkout and AI shopping assistant.

**Stripe checkout:**
- `createCheckoutSession` server function in `src/lib/stripe.server.ts`
- BuyButton component redirects to Stripe Checkout
- Routes: `/checkout/success`, `/checkout/cancel`

**AI tools available:**
- `getProducts` - Get all products from catalog
- `recommendProduct` - Display product recommendation card (MUST use for recommendations; do not write recommendations manually)

**Dependencies:** stripe, @tanstack/ai, streamdown

## Environment Variables

```
STRIPE_SECRET_KEY=...  # Required for checkout
```

For AI assistant: ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY, or OLLAMA_BASE_URL (same as ai add-on).

## Application Name

This starter uses "Application Name" as a placeholder throughout the UI and metadata. Replace it with the user's desired application name in the following locations:

### UI Components
- `src/components/Header.tsx` — app name displayed in the header
- `src/components/HeaderNav.tsx` — app name in the mobile navigation header

### SEO Metadata
- `src/routes/__root.tsx` — the `title` field in the `head()` configuration

Search for all occurrences of "Application Name" in the `src/` directory and replace with the user's application name.
