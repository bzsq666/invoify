# LaunchFast - Ship Your SaaS 10x Faster

A production-ready Next.js SaaS starter kit with everything you need to launch a profitable product.

## Features

- **Authentication** — Google, GitHub, and email/password via NextAuth v5
- **Payments** — Stripe integration with webhooks and subscription management
- **Admin Dashboard** — Clean, responsive dashboard with stats and activity
- **Landing Page** — Hero, Features, Pricing, Testimonials, CTA sections
- **Dark Mode** — Built-in Tailwind CSS dark mode support
- **SEO Optimized** — Meta tags, Open Graph, semantic HTML
- **TypeScript** — Full type safety across the entire codebase
- **Prisma ORM** — Type-safe database with SQLite (swap to PostgreSQL easily)
- **Docker Ready** — Dockerfile and docker-compose.yml included
- **MIT Licensed** — Use it for anything, personal or commercial

## Tech Stack

| Technology | Description |
|------------|-------------|
| Next.js 16 | React framework with App Router |
| React 19 | UI library |
| TypeScript 5 | Type safety |
| Tailwind CSS v4 | Utility-first CSS |
| Prisma 5 | ORM with SQLite |
| NextAuth v5 | Authentication |
| Stripe | Payment processing |
| Resend | Email delivery |

## Quick Start

```bash
git clone https://github.com/yourusername/launchfast.git my-saas
cd my-saas
npm install
cp .env.example .env
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

- `DATABASE_URL` — SQLite or PostgreSQL connection string
- `AUTH_SECRET` — NextAuth secret (`openssl rand -base64 32`)
- `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` — Google OAuth
- `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET` — GitHub OAuth
- `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe API keys
- `STRIPE_WEBHOOK_SECRET` — Stripe webhook secret
- `RESEND_API_KEY` — Resend API key for email

## Project Structure

```
src/
  app/
    (auth)/          # Login & Register pages
    (dashboard)/     # Dashboard, Settings, Billing
    (marketing)/     # Landing, Pricing, Blog
    api/             # API routes (auth, stripe, etc.)
  components/
    ui/              # Reusable UI components
    landing/         # Landing page sections
    shared/          # Navbar, Footer
  lib/               # Utilities, auth, db, stripe, email
prisma/              # Database schema
```

## Deployment

### Vercel (Recommended)

Click the button below to deploy instantly:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Docker

```bash
docker compose up -d
```

## License

MIT — use it for personal or commercial projects freely.

---

Built for indie developers who want to ship faster.
