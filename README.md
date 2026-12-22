# MeraMart — Smart Grocery Marketplace & Delivery System (Client)

MeraMart is a full-featured, multi-store online grocery marketplace and delivery platform built with **Next.js App Router (JavaScript)**, **Tailwind CSS v4**, **Better Auth**, and **TanStack Query**. Shoppers browse real-time neighbourhood store catalogues, place Cash on Delivery or Stripe Checkout orders, track deliveries live, and get shopping recommendations from an AI Grocery Assistant — while Store Managers and Administrators run full analytics and operations dashboards.

## Live URL

- **Production:** `https://meramart.vercel.app` *(update with your deployed Vercel URL)*

## Key Features

- **Editorial "Fresh Local Market" UI & Theme System**
  - Custom semantic colour tokens (`#14532d` deep green, `#f97316` tangerine, `#fafaf5` cream) with WCAG AA contrast across light and dark modes (`next-themes`, class-based Tailwind v4 dark mode, zero flash on reload).
  - Hand-written inline SVG **MeraMart** logo (Concept A — Leaf M tile) with default, light (footer), icon-only, favicon, app icon, and animated initial loading screen variants.
  - Shared `Button`, `ProductCard`, `SectionHeading`, `Badge`, `StatusBadge`, `Skeleton`, `Modal`, `ConfirmDialog`, `Drawer`, `ImageUpload`, and state components reused across every screen.
  - Full `prefers-reduced-motion` support (automatically disables Lenis smooth scrolling, parallax, autoplay, count-up, Lottie motion, and confetti).
- **Public Storefront**
  - Animated 3-slide Embla hero carousel with progress bars, swipe, pause-on-hover, and floating artwork.
  - Dynamic **Featured Products**, **Special Offers**, **Why Choose MeraMart** bento grid, scroll-drawn **How It Works**, and **Popular Categories** from the live API.
  - **Shop** with URL-synced search, category, store, price range, availability, discount filters, sorting, pagination, sticky desktop sidebar, mobile bottom sheet, and removable filter chips.
  - Protected **Product Details** with hover-zoom gallery, store card, sticky mobile buy bar, and verified-purchaser ratings & reviews.
- **Better Auth & Role-Based Route Guards**
  - First-party `/api/*` Next.js rewrite proxy to the Express backend so Better Auth session cookies remain strictly first-party (no custom JWTs, no tokens in `localStorage`).
  - Split-screen **Login** and **Register** pages with live password rule checklist, role cards (`Normal User` / `Store Manager`), and **Continue with Google**.
  - Private routes wait for `useSession` resolution before redirecting so reloading a protected page never bounces signed-in users to Login.
- **Cart, Checkout & Stripe Verification**
  - Single-store-per-order enforcement with animated store-conflict confirmation dialog.
  - Animated cart list (`@formkit/auto-animate`), live navbar badge bounce, free-delivery progress bar, promo coupon validation, Cash on Delivery, and Stripe Checkout.
  - `/payment/success` verifies Stripe session status directly with the backend API (never trusting URL query params alone), plus dedicated `/payment/fail` and `/payment/cancel` pages.
- **Role-Based Dashboards**
  - **Customer**: Overview stats & recent orders, My Cart, My Orders with visual 6-step tracking timeline & cancellation, Wishlist, My Profile.
  - **Store Manager**: Store Overview with inventory/sales KPIs, low-stock alerts & Recharts charts, My Store CRUD with edit modal & delete confirmation, Add Product with drag-and-drop Cloudinary image upload & read-only store link, Store Orders with allowed status transitions, My Profile.
  - **Admin**: Platform Overview KPIs & themed Recharts (revenue trend, status bar, payment method donut, top stores/products), Store Managers & Users activation controls, Stores CRUD with manager assignment, Categories CRUD, Coupons CRUD, Transactions ledger with status & payment method filters, My Profile.
- **AI Grocery Assistant**
  - Floating spring-animated chatbot grounded in live backend inventory (`POST /api/ai/chat`), suggested prompts, conversation history, typing indicator, friendly rate-limit/error handling, and inline `ProductCard` recommendations with Add to Cart.

## Core npm Packages

| Package | Purpose |
|---|---|
| `next` (16.5), `react` (19.3), `react-dom` | App Router framework, Turbopack, React Compiler |
| `tailwindcss` (v4), `@tailwindcss/turbopack`, `clsx`, `tailwind-merge` | Tokenized styling and class merging |
| `better-auth` | Better Auth React client (`useSession`, `signIn`, `signUp`, `signOut`, Google OAuth) |
| `@tanstack/react-query` | Server-state caching, invalidation, optimistic UX |
| `react-hook-form`, `zod`, `@hookform/resolvers` | Schema-validated forms with inline error messaging |
| `motion` | Page/layout transitions, drawers, modals, spring chatbot, hover & in-view reveals |
| `gsap`, `@gsap/react` | ScrollTrigger How It Works line draw & hero floating accents |
| `lenis` | Smooth scrolling on public pages only (disabled on reduced motion & dashboards) |
| `embla-carousel-react`, `embla-carousel-autoplay` | Accessible swipeable hero carousel |
| `@formkit/auto-animate` | Smooth list add/remove transitions in cart |
| `lottie-react` | Lightweight animated empty, success, and 404 illustrations |
| `canvas-confetti` | Celebration confetti after API-verified payment / COD order |
| `react-countup` | Animated dashboard stat counters |
| `next-themes` | Class-based light/dark/system theme with no reload flash |
| `recharts` | Responsive themed analytics charts |
| `react-hot-toast` | Branded toast notifications |
| `lucide-react` | Crisp UI iconography |

## Local Setup

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set the values in `.env.local`:

```env
BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> Make sure the MeraMart Express backend is running at `BACKEND_URL` with `CLIENT_URL=http://localhost:3000` and `BETTER_AUTH_URL=http://localhost:3000`.

3. **Run development server**

```bash
npm run dev
```

4. **Production build & lint**

```bash
npm run build
npm run lint
npm start
```

## Deploying to Vercel

1. Push this repository to GitHub and import it in Vercel.
2. Add environment variables in Vercel Project Settings:
   - `BACKEND_URL` = your deployed MeraMart Express API URL (no trailing slash, no `/api`)
   - `NEXT_PUBLIC_APP_URL` = your deployed Vercel client URL
3. Ensure the backend has `CLIENT_URL` and `BETTER_AUTH_URL` set to your Vercel client URL, and Google OAuth Authorized Redirect URI set to `<NEXT_PUBLIC_APP_URL>/api/auth/callback/google`.
