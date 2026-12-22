# MeraMart: Frontend Prompt

## Role and goal
You are a senior frontend engineer. Build the complete, production-ready client of "MeraMart - Smart Grocery Marketplace & Delivery System". Write full working code with no placeholders, no TODOs and no hardcoded product or dashboard data. The backend is a separate Express + MongoDB API.

## Tech stack
Next.js (App Router, JavaScript), Tailwind CSS, Motion (Framer Motion), TanStack Query, React Hook Form + Zod, Recharts, react-hot-toast, Lucide icons, Better Auth client (better-auth/react). Proxy /api/* to the backend with Next.js rewrites so auth cookies are first-party.

## Design
Original "fresh local market" look, not a copy of any course project: deep green #14532d, tangerine #f97316, cream #fafaf5. One heading style for all sections, one button style everywhere, same logo size in navbar, grid layouts with equal image ratios and equal-height cards, readable spacing, X logo (not the Twitter bird). Fully responsive for mobile, tablet and desktop.

## Premium design direction (visual layer only)
These instructions add visual quality. They must NOT change any feature, route, field, API call, response shape, env variable or auth rule in this prompt. If a design idea conflicts with a requirement, the requirement wins.

**Quality bar.** It should look like a top-tier commercial grocery store: editorial, spacious, fast and polished. Avoid the generic template look. Never invent data to fill a design (no fake testimonials, sales counts, ratings, countdown timers or brand logos).

**Typography.** Use next/font: a characterful display font for headings (Fraunces or Bricolage Grotesque) and a clean body font (Plus Jakarta Sans or Inter). Fluid heading sizes with clamp(). Tabular numbers for prices and dashboard figures.

**Layout.** Max width about 1280px, 8px spacing system, generous section padding, rounded-2xl cards, soft layered shadows, thin borders. A bento grid for Why Choose MeraMart and Popular Categories.

**Home page.**
- Hero: large headline, layered grocery imagery with gentle floating depth, soft gradient and grain background, slide progress indicators, pause on hover, swipe on mobile. Hero art is static decoration, not product data.
- How It Works: numbered steps joined by a line that draws on scroll.
- Special Offers: clear discount badge, struck-through original price, strong Shop Now.

**Product cards.** Equal ratio images, image zoom and slight lift on hover, discount badge, availability dot, wishlist heart where allowed, and only the button the section requires (Add to Cart on Featured, View Details on Shop). Actions must be usable on touch screens without hover.

**Premium product card spec.** Build one reusable ProductCard and use it for Featured Products, Special Offers, Shop, Wishlist and chatbot results. All data comes from the API.
- Responsive grid: 1 column on small phones, 2 from 400px, 3 on tablet, 4 on desktop.
- Image: fixed 4:3 ratio with object-cover on a soft tinted background, next/image, blur or skeleton while loading, fallback if it fails, gentle zoom on hover.
- Over the image: discount percentage badge at top left, wishlist heart at top right (where allowed), dimmed image with "Out of stock" when unavailable.
- Body: small category label, product name clamped to 2 lines, store name, unit chip, availability dot with text.
- Price row: large bold final price in ৳ with the original price struck through beside it.
- Button pinned to the bottom so all cards align: Add to Cart or View Details as each section requires, with loading and added states.
- Card style: rounded-2xl, thin border, soft shadow, lift and accent border on hover, staggered fade-in on scroll, visible keyboard focus, themed for light and dark mode.
- Matching skeleton card so the layout does not jump.

**Navbar and footer.** Sticky translucent navbar that compacts on scroll, animated active-link underline, animated mobile drawer, bouncing cart count on change. Rich footer with a deep green background in both themes.

**Shop and details.** Sticky filter sidebar on desktop and bottom sheet on mobile, removable active-filter chips, large product image with hover zoom, sticky Add to Cart bar on mobile.

**Cart, checkout, payment pages.** Clear step indicator, sticky order summary, animated quantity changes and item removal, a short success celebration only after the API verifies payment.

**Dashboards.** Collapsible sidebar (drawer on mobile), stat cards with icons and count-up numbers, themed Recharts with gradients and custom tooltips, status badges with text plus colour, tables that become cards on small screens.

**Chatbot.** Spring open and close, glass header, chat bubbles, animated typing dots, full screen on mobile.

## Premium standard for EVERY screen
No page, section, modal or state may look plain or default. This applies to everything, including anything not named here. The data, fields and actions stay exactly as required.

**Buttons and interactions.** One Button component with shared shape and variants (primary, outline, ghost, danger). Hover: slight lift and soft glow, arrow icons nudge forward. Press: scale to 0.97. Loading: spinner without width change. Success: animated check (Add to Cart, save, place order). Visible focus ring, clear disabled state, 44px minimum touch target. Never show success before the API confirms it.

**Page transitions.** Soft fade and rise between routes, a thin top progress bar while navigating, skeletons that match the final layout, no layout jumps or white flashes.

**Product Details.** Breadcrumb, large image panel with hover zoom, sticky purchase panel with price, discount, stock and store card, clean description block, review summary and review cards.

**My Profile (all roles).** Gradient cover, large avatar with ring, name, email and role badge, information cards, edit mode with inline validation, save button state and success toast. Only fields the backend supports.

**Login and Register.** Split screen with grocery artwork and brand message, floating or clear labels, password show/hide, live password rule checklist, role selection as two large cards, polished Google button.

**Cart, wishlist and orders.** Item cards with smooth add and remove, sticky summary, order cards with a visual status timeline, clearly distinct Cancelled state.

**Forms, tables and overlays.** Consistent inputs with icons and inline errors, drag-and-drop style image upload with preview, styled select menus, sortable-looking headers only where sorting works, animated modals, drawers, dropdowns and confirm dialogs (no browser alert or confirm), branded toasts.

**Empty, error and 404 states.** Illustration, short friendly message and one clear action.

**Final polish pass.** Before finishing each feature, check alignment, spacing, hover and focus states, both themes and mobile widths.

## Logo
Design an original premium MeraMart logo as hand-written inline SVG in one reusable Logo component. Do not copy any existing brand.
- Mark: a simple geometric "M" combined with a leaf or grocery basket, in deep green with one tangerine accent.
- Wordmark: "MeraMart" in the heading font, "Mera" in the primary colour and "Mart" in the accent colour.
- Readable in light and dark mode and on the deep green footer (provide a light variant).
- Same size in every navbar; icon-only version for small screens and the collapsed sidebar.
- Use the mark for the favicon and app icon, and in the initial loading screen with a subtle draw animation.
- First show 3 logo concepts and wait for me to pick one.

## Light and dark mode
Use next-themes (attribute="class", default "system") with a theme toggle in the public navbar and the dashboard header. Configure class-based dark mode for the installed Tailwind version. No flash on reload and no hydration warnings. Define all colours as CSS variables and use only those tokens.

| Token | Light | Dark |
|---|---|---|
| Background | #fafaf5 | #0c1410 |
| Surface (cards) | #ffffff | #131e18 |
| Elevated | #f2f4ec | #1a2921 |
| Border | #e4e7dc | #293a30 |
| Main text | #16241b | #ecf3ec |
| Muted text | #56665b | #a3b5a8 |
| Primary | #14532d (white text) | #6ccf8e (text #07140c) |
| Accent | #f97316 (text #1c1917) | #fb923c (text #1c1917) |
| Accent as text | #c2410c | #fdba74 |

Do not use pure black or neon colours. Check WCAG AA contrast in both themes, including charts, forms, toasts, skeletons and the Google button.

## Animation libraries
Check each official site for the current install command before using it.

| Need | Package | Website |
|---|---|---|
| Main animations, page and layout transitions | motion (import from "motion/react") | https://motion.dev |
| Scroll storytelling (hero and How It Works only) | gsap, @gsap/react | https://gsap.com |
| Smooth scrolling on public pages | lenis | https://lenis.dev |
| Hero and category carousels | embla-carousel-react, embla-carousel-autoplay | https://www.embla-carousel.com |
| List add/remove animation | @formkit/auto-animate | https://auto-animate.formkit.com |
| Empty, success and 404 illustrations | lottie-react (animation files from https://lottiefiles.com) | https://lottiereact.com |
| Success confetti | canvas-confetti | https://github.com/catdad/canvas-confetti |
| Number count-up | react-countup | https://github.com/glennreyes/react-countup |
| Theme switching | next-themes | https://github.com/pacocoursey/next-themes |

Component inspiration: https://magicui.design, https://ui.aceternity.com, https://reactbits.dev. If you use a component from these, convert it to JavaScript, restyle it with the tokens and button style above, and list its dependencies. Check the licence of any Lottie file or component.

**Motion rules.** Durations 150-500ms (hero may be longer). Animate transform and opacity. Do not use two libraries on the same element. Disable Lenis, parallax, autoplay and confetti when reduced motion is preferred. Keep smooth scrolling away from dashboards, drawers and the chat window. Lazy load heavy libraries, use next/image, and aim for Lighthouse 90+ on the home page.

## Public layout
- Navbar before login: logo, Home, Shop, Login, Register. After login: Home, Shop, role-based Dashboard, profile dropdown with Logout. Cart icon with live count.
- Modern responsive footer on every public page.
- Home: hero with 3 animated grocery slides (heading, text, Shop Now); dynamic Featured Products (image, name, store, category, unit, price, discount, availability, Add to Cart); Special Offers with original and discounted price and Shop Now; Why Choose MeraMart (fresh quality, affordable prices, fast delivery, secure payment); How It Works; Popular Categories.
- Motion: in-view section transitions and subtle hover effects on cards and buttons; respect reduced motion.
- Shop: all products from API, search, category filter, advanced filters (store, price range, availability, discount), sorting, pagination, state kept in URL. Cards show image, name, category, unit, price, discount, availability, View Details.
- Product Details (protected): image, name, category, description, unit, regular and discounted price, stock, store info, Add to Cart, reviews. Guests go to Login, then return to this product.

## Authentication
- Login: email, password, Login button, Google button, Register link. Redirect to intended route, else role dashboard. Toast on failure.
- Register: name, email, photo URL, password, role (Store Manager / Normal User), Register button, Google button, Login link. Password needs 1 uppercase, 1 lowercase, 6+ characters; show errors in form. Redirect to Login on success; toast on failure.
- Guard routes by role. Reloading a private route must NOT redirect a logged-in user to Login: wait until useSession is no longer pending first.
- Sign up, sign in, Continue with Google and logout MUST use Better Auth: createAuthClient with inferAdditionalFields (role); signUp.email (name, email, password, image = photo URL, role), signIn.email, signIn.social({ provider: "google", callbackURL: intended route }), signOut, useSession (no forgot or reset password feature). Label the Google button "Continue with Google". No custom JWT and no tokens in localStorage.

## Dashboards
Full-width, responsive, sidebar, charts, profile section, API data only.
- Admin: Overview (customers, managers, stores, products, orders, pending, delivered, paid revenue + charts); Store Managers (activate/deactivate); Users, Stores (assign manager), Categories, Coupons management; Transactions (transaction ID, order number, customer, amount, status, status filter); Profile.
- Manager: Overview (total, available, low stock, out of stock products; total, pending, completed orders; total sales + charts); My Store (list, Edit, Delete with confirm, auto refresh); Add Product (image upload, category, store name read-only, name, description, price, unit, discount price, stock; success toast); Orders (number, customer, date, total, payment status, order status, status update); Profile.
- Customer: Overview (total, pending, completed, cancelled, recent orders with status); My Cart (image, name, store, price, quantity +/-, remove, total quantity and price, Proceed to Checkout); My Orders (number, store, date, total, payment and order status, tracking, cancel); Wishlist (add to cart); Profile.

## Cart and checkout
One store per order: if a product from another store is added, ask before replacing the cart. Delivery form (customer name, contact number, address) is required before checkout. Show subtotal, discount, coupon, delivery charge and final total returned by backend. Payment choice: Cash on Delivery or Stripe Checkout. Create /payment/success (verify session with API, never trust URL alone), /payment/fail and /payment/cancel.

## AI Grocery Assistant
Floating chatbot with suggested prompts, history, product cards with Add to Cart, typing indicator, and friendly messages for errors and rate limits. Calls only our backend.

## Bonus features
Wishlist, coupons at checkout, ratings and reviews (only for purchasers).

## States and errors
Initial loading screen, skeletons for products and dashboards, button spinners on submit and checkout, custom 404, error boundary with Home/Dashboard links, clear API error messages, empty states for no products, empty cart, no orders, no search results, no transactions.

## Delivery
Environment variables in .env.local with .env.example (BACKEND_URL, NEXT_PUBLIC_APP_URL); no secrets in client. README with name, purpose, live URL, key features, npm packages, setup. Deploy to Vercel with no reload 404s or console errors. Plan at least 20 meaningful commits (setup, theme, layout, home, shop, filters, details, auth, guards, cart, checkout, payment pages, each dashboard, AI chat, wishlist, reviews, states, README) and tell me when to commit with each message.

## How to work
First show the folder structure and commit plan. Then build one feature at a time with complete files, and wait for me to say "next". Build the colour tokens, theme toggle and shared UI components (button, card, section heading, badge, skeleton) before any page. End with a testing checklist covering every requirement above, plus both themes, reduced motion and mobile layouts.

## Shared API Contract (frontend and backend must match exactly)
Base path /api. Success: `{ success, data, meta }`. Error: `{ success:false, message, errors }`.
- Auth: all /auth/* routes are handled by Better Auth (sign-up, sign-in, Google, sign-out, session); PATCH /users/profile
- Catalog: GET /stores, /categories, /products (search, category, store, minPrice, maxPrice, inStock, discounted, sort, page, limit), /products/:id
- Cart: GET/DELETE /cart; POST /cart/items; PATCH/DELETE /cart/items/:productId
- Orders: POST /orders; GET /orders/my, /orders/:id; PATCH /orders/:id/cancel
- Payment: POST /payments/checkout-session, /payments/webhook; GET /payments/session/:sessionId
- Manager: GET /manager/overview, /manager/products, /manager/orders; POST /manager/products; PATCH/DELETE /manager/products/:id; PATCH /manager/orders/:id/status; POST /uploads/image
- Admin: GET /admin/overview, /admin/users, /admin/managers, /admin/transactions; PATCH /admin/users/:id/status; CRUD /admin/stores, /admin/categories, /admin/coupons
- Bonus: GET/POST /wishlist, DELETE /wishlist/:productId; POST /coupons/validate; GET/POST /products/:id/reviews
- AI: POST /ai/chat `{ message, history }` returns `{ reply, products }`
- Order status: Pending, Confirmed, Processing, Ready for Delivery, Out for Delivery, Delivered, Cancelled
- Payment status: Unpaid, Paid. Payment method: COD, STRIPE. Roles: admin, manager, customer