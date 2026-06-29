# KalaKart — Artisan Marketplace

An online marketplace empowering rural Indian artisans to sell their handmade crafts directly to customers.

## Stack

- **Framework:** TanStack Start (React 19 + Vite 7)
- **Styling:** Tailwind CSS v4 (warm artisan design system — cream / terracotta / brown / gold)
- **Backend:** Lovable Cloud (Postgres + Auth + serverless functions)
- **State:** TanStack Query, React Context for cart/auth

## Features (Phase 1)

- Beautiful landing page with hero, categories, featured products, top artisans, testimonials
- Product catalog with search, category & price filters, sorting, pagination
- Product detail pages with multiple images, related products, artisan info
- Artisan directory filtered by Andhra Pradesh district (all 21 districts)
- Email/password authentication with row-level-security
- Shopping cart synced to the database
- Checkout with shipping form and Cash-on-Delivery (Razorpay slot reserved)
- Order history
- **Artisan dashboard:** onboarding, stats (products, orders, revenue, rating), product CRUD with image-URL gallery
- Sitemap, robots.txt, semantic SEO metadata per route
- Seeded with 8 categories, 20 artisans, 100 products

## Database

All tables live in `public` with RLS enabled:

- `profiles`, `user_roles` (with `has_role(uuid, app_role)` helper)
- `artisans`, `categories`, `products`
- `cart_items`, `orders`, `order_items`

Customers get the `customer` role on signup via the `handle_new_user` trigger.
Artisans get the `artisan` role when they open a shop in the dashboard.

## Try it

1. Browse `/`, `/shop`, `/artisans` — no login needed.
2. Sign up at `/auth` → automatically logged in (email confirmation disabled in dev).
3. Add to cart, checkout (COD), see order in `/orders`.
4. Open `/dashboard` → fill in shop details → add products.

## Coming next (Phase 2 candidates)

- Razorpay online payments
- Reviews & ratings system
- Wishlist, recently viewed, recommendations
- Admin panel
- Email notifications, order tracking
- Image upload (requires a private storage bucket — workspace policy currently blocks public buckets)
- Dark mode toggle (theme tokens already in place)
