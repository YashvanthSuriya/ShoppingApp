# ShopWave — Full-Stack E-Commerce Product Catalog

A production-ready, full-stack e-commerce product catalog built as a **Full-Stack Deployment & Project Architecture Capstone**. ShopWave demonstrates modular frontend architecture, client-side routing, asset optimization, and seamless deployment to modern hosting platforms (Vercel, Netlify, Render).

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-New_York-black)](https://ui.shadcn.com)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## Highlights

- **Modular architecture** — clean separation between layout, pages, products, cart, and store layers.
- **Client-side routing** — hash-based router with back/forward support; works on any static host.
- **24+ realistic products** across 8 categories with images, reviews, ratings, and stock.
- **Powerful catalog** — search, multi-select category/brand filters, price slider, rating filter, in-stock toggle, and 6 sort options.
- **Full shopping flow** — product detail with image gallery, cart drawer, dedicated cart page, multi-step checkout with order confirmation.
- **Wishlist** — save items for later, move to cart, persisted across sessions.
- **State management** — Zustand stores with `localStorage` persistence for cart and wishlist.
- **Optimized assets** — Next.js `<Image>` with AVIF/WebP, lazy loading, responsive `sizes`, Framer Motion animations.
- **Responsive & accessible** — mobile-first design, semantic HTML, ARIA labels, keyboard navigation.
- **Deployment-ready** — pre-configured for Vercel and Netlify with security headers and cache rules.

---

## Tech Stack

| Layer            | Technology                                  |
| ---------------- | ------------------------------------------- |
| Framework        | Next.js 16 (App Router)                     |
| Language         | TypeScript 5                                |
| Styling          | Tailwind CSS 4 + shadcn/ui (New York)       |
| State            | Zustand 5 (persisted)                       |
| Animations       | Framer Motion 12                            |
| Icons            | Lucide React                                |
| Notifications    | Sonner                                      |
| Package manager  | Bun (recommended) or npm/pnpm/Yarn          |

---

## Project Structure

```
shopwave/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, toaster
│   │   ├── page.tsx            # Entry point — routes between pages
│   │   └── globals.css         # Tailwind theme tokens
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   ├── pages/              # HomePage, CatalogPage, ProductPage, ...
│   │   ├── products/           # ProductCard
│   │   └── cart/               # CartDrawer
│   ├── store/
│   │   ├── cart-store.ts       # Zustand cart (persisted)
│   │   ├── wishlist-store.ts   # Zustand wishlist (persisted)
│   │   └── router-store.ts     # Hash-based client router
│   ├── lib/
│   │   ├── types.ts            # Domain types
│   │   ├── products-data.ts    # Sample catalog + helpers
│   │   └── format.ts           # Currency / date / number formatters
│   └── hooks/
│       └── use-toast.ts
├── public/                     # Static assets
├── next.config.ts              # Image optimization, remotePatterns
├── tailwind.config.ts
├── vercel.json                 # Vercel deployment config
├── netlify.toml                # Netlify deployment config
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** (or **Bun 1.1+** for the fastest install)
- A modern terminal

### Install & run locally

```bash
# Clone or unzip the project
cd shopwave

# Install dependencies (pick one)
bun install      # recommended
# or
npm install

# Start the dev server
bun run dev      # or: npm run dev
```

Open `http://localhost:3000` in your browser.

### Build for production

```bash
bun run build    # or: npm run build
bun run start    # or: npm run start
```

---

## Deployment Guide

ShopWave is pre-configured for both **Vercel** and **Netlify**. Pick the one you prefer.

### Option A — Deploy to Vercel (recommended, easiest)

Vercel is the company behind Next.js, so deployment is a one-click flow.

#### Method 1: via the Vercel Dashboard (no CLI required)

1. Push the project to a Git repository (GitHub, GitLab, or Bitbucket):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ShopWave e-commerce catalog"
   git branch -M main
   git remote add origin https://github.com/<your-username>/shopwave.git
   git push -u origin main
   ```
   *(If you don't have a Git remote yet, you can also upload the ZIP directly — see Method 2 below.)*

2. Go to **https://vercel.com/new** and sign in with the same Git account.
3. Click **"Import Git Repository"** and select your `shopwave` repo.
4. Vercel auto-detects Next.js. Confirm these settings (they're the defaults):
   - **Framework preset:** Next.js
   - **Build command:** `next build` (or `npm run build`)
   - **Output directory:** `.next`
   - **Install command:** `npm install` (or `bun install`)
5. Click **Deploy**. The build takes ~1–2 minutes.
6. Once deployed, Vercel gives you a URL like `https://shopwave-<your-name>.vercel.app`.
7. Every `git push` to `main` automatically re-deploys.

#### Method 2: via the Vercel CLI (direct upload, no Git needed)

```bash
# Install the Vercel CLI
npm install -g vercel

# From the project root
cd shopwave
vercel          # follow the prompts (link to a project or create new)
# When prompted:
#   - Set up and deploy: Y
#   - Project name: shopwave (or whatever you like)
#   - Framework: Next.js (auto-detected)
#   - Build command: leave default
#   - Output directory: leave default

# Deploy to production
vercel --prod
```

Vercel prints the production URL when deployment finishes.

---

### Option B — Deploy to Netlify

Netlify supports Next.js via the official `@netlify/plugin-nextjs` runtime plugin (already wired up in `netlify.toml`).

#### Method 1: via the Netlify Dashboard (drag & drop or Git)

**Git-based deploy (recommended for CI/CD):**

1. Push the project to GitHub/GitLab/Bitbucket (same steps as Vercel Method 1).
2. Go to **https://app.netlify.com/start** and sign in.
3. Click **"Import from Git"**, choose your repo.
4. Netlify auto-reads `netlify.toml`. Confirm these settings:
   - **Base directory:** (leave empty — root)
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Click **Deploy site**.
6. Netlify gives you a URL like `https://shopwave-<random>.netlify.app`. You can rename it under **Site settings → Domain management**.

**Drag & drop deploy (fastest, no Git needed):**

1. Build the project locally:
   ```bash
   npm run build
   ```
2. Zip the `.next` folder.
3. Go to **https://app.netlify.com/drop** and drag the ZIP onto the page.
4. Netlify deploys in seconds and gives you a live URL.

> Note: Drag-and-drop deploy uses Netlify's static detection. For full Next.js features (image optimization, SSR), use the Git-based flow above with the `@netlify/plugin-nextjs` plugin (already in `netlify.toml`).

#### Method 2: via the Netlify CLI

```bash
# Install the Netlify CLI
npm install -g netlify-cli

# From the project root
cd shopwave
netlify deploy      # follow the prompts to link the site

# Deploy to production
netlify deploy --prod --dir=.next
```

---

### Option C — Deploy to Render

Render is a great alternative if you want full Node.js control.

1. Push the project to GitHub.
2. Go to **https://dashboard.render.com** → **New +** → **Web Service**.
3. Connect your repo and configure:
   - **Runtime:** Node
   - **Build command:** `npm install && npm run build`
   - **Start command:** `npm run start`
   - **Plan:** Free or Starter
4. Click **Create Web Service**. Render builds and deploys automatically.

---

## Customization

### Add a new product

Edit `src/lib/products-data.ts` and add a new object to the `products` array:

```ts
{
  id: "p-025",
  name: "Your Product Name",
  description: "Short description shown on cards.",
  longDescription: "Longer description shown on the product page.",
  price: 99.0,
  currency: "USD",
  category: "electronics", // must match a CategoryInfo id
  brand: "YourBrand",
  images: ["https://images.unsplash.com/..."],
  rating: 4.5,
  reviewCount: 0,
  stock: 50,
  sku: "YP-001",
  tags: ["new"],
  features: ["Feature 1", "Feature 2"],
  isNew: true,
  createdAt: "2025-06-01",
}
```

### Change the theme color

Edit `src/app/globals.css` and update the `--primary` HSL token in the `:root` and `.dark` blocks.

### Use a different image host

Update `next.config.ts → images.remotePatterns` with your domain.

---

## Performance Notes

- All product images use Next.js `<Image>` with automatic **AVIF/WebP** conversion and responsive `sizes`.
- Static product data is bundled — no runtime database required for the demo.
- Cart and wishlist persist to `localStorage` for instant page loads.
- Framer Motion animations are GPU-accelerated (`transform` / `opacity`).
- Lucide icons are tree-shaken; only used icons ship to the client.

---

## License

MIT — free to use, modify, and distribute. Attribution appreciated but not required.

---

## Credits

- Product imagery: [Unsplash](https://unsplash.com)
- UI components: [shadcn/ui](https://ui.shadcn.com)
- Icons: [Lucide](https://lucide.dev)
- Framework: [Next.js](https://nextjs.org)

Built as a Full-Stack Capstone project.
