# Crochet Cozy Store

A beautiful, warm e-commerce website for a handmade crochet brand built with Next.js, Tailwind CSS, and Supabase.

## Features

- **Pastel-themed UI** — Rose gold, cream, beige, and soft pink color palette
- **Product catalog** — Grid view with images, titles, prices, and Order Now buttons
- **Checkout flow** — Modal form for customer details with Supabase order storage
- **WhatsApp integration** — Direct order forwarding to seller's WhatsApp
- **Admin dashboard** — Passcode-protected panel to manage products and view orders

## Getting Started

### 1. Install dependencies

```bash
cd crochet-store
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the script in `supabase/schema.sql`
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_ADMIN_PASSCODE=your-secret-passcode
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the store.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page with hero and product grid |
| `/admin` | Admin dashboard (passcode protected) |

## WhatsApp Orders

When a customer places an order, they can send details directly to the seller via WhatsApp. The seller number is configured in `lib/supabase.ts` (`SELLER_WHATSAPP`).

## Tech Stack

- **Next.js 15** (App Router)
- **Tailwind CSS 3**
- **Supabase** (PostgreSQL + REST API)
- **Lucide React** (Icons)
- **TypeScript**
