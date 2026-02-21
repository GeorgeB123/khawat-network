# Khawat Network - Business Deals Platform

A social platform for the Khawat Network community where businesses can create profiles, post deals/offers, and discover services from fellow members.

## What is Khawat?

Khawat ("sisters" in Arabic) is a New Zealand-based community empowering multicultural professionals. This platform enables business networking within the community.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4
- **Package Manager**: pnpm

## Current State

Polished POC with hardcoded dummy data - no backend/database.

---

## Design System

### Visual Style

Modern, clean, professional - inspired by vetic.webflow.io

### Color Palette

- **Primary**: #4d65ff (vibrant blue - CTAs, links, accents)
- **Background**: #ffffff (white)
- **Surface**: #f8f9fa (light gray - cards, sections)
- **Text Primary**: #1a1a1a (near black)
- **Text Secondary**: #6b7280 (gray)
- **Border**: #e5e7eb (light gray)

### Typography

- **Headings**: Montserrat (font-semibold to font-bold)
- **Body**: Inter or system sans-serif
- **Font smoothing**: antialiased

### UI Patterns

- Generous whitespace
- Rounded corners (rounded-lg, rounded-xl)
- Subtle shadows on cards (shadow-sm)
- Clean button styles with hover states
- Grid-based card layouts

---

## Project Structure

```
app/
├── layout.tsx          # Root layout with fonts, metadata
├── globals.css         # Tailwind + custom CSS variables
├── page.tsx            # Homepage - featured deals, intro
├── businesses/
│   └── page.tsx        # Business directory listing
│   └── [id]/
│       └── page.tsx    # Individual business profile
├── deals/
│   └── page.tsx        # Browse all deals/offers
└── about/
    └── page.tsx        # About Khawat Network

components/
├── ui/                 # Reusable UI primitives (Button, Card, etc.)
├── layout/             # Header, Footer, Navigation
├── business/           # BusinessCard, BusinessProfile
└── deals/              # DealCard, DealGrid

lib/
├── data.ts             # Hardcoded dummy data (businesses, deals)
└── types.ts            # TypeScript interfaces

public/
└── images/             # Placeholder images, logos
```

---

## Coding Conventions

### Components

- Use Server Components by default
- Add 'use client' only when needed (interactivity, hooks)
- One component per file, named exports
- Props interface defined above component

### Naming

- Components: PascalCase (BusinessCard.tsx)
- Files/folders: kebab-case for routes, PascalCase for components
- Variables/functions: camelCase
- Types/interfaces: PascalCase, prefix with I only if needed

### Styling

- Tailwind utility classes inline
- Extract repeated patterns to components, not @apply
- Mobile-first responsive (sm:, md:, lg:)
- Use design system colors via CSS variables or Tailwind config

### TypeScript

- Strict mode enabled
- Explicit return types on exported functions
- Avoid `any` - use `unknown` if type is truly unknown

### Imports

- Use @/* path alias for absolute imports
- Group: external deps → internal modules → components → types

---

## Dummy Data

### Businesses (8-10 examples)

Mix of service types relevant to professionals:

- Beauty & wellness (salon, skincare, wellness coaching)
- Professional services (accounting, legal, consulting)
- Food & hospitality (catering, café, meal prep)
- Creative services (photography, design, marketing)
- Health & fitness (personal training, yoga, nutrition)

### Business Profile Fields

- id, name, ownerName, category
- description, image, location (NZ cities)
- services[], contactEmail

### Deals Fields

- id, businessId, title, description
- discountType ('percentage' | 'fixed' | 'freebie')
- discountValue, originalPrice (optional)
- validUntil, featured

### Content Tone

- Warm, community-focused language
- Celebrate member-owned businesses
- Emphasize connection and mutual support within the network

---

## Commands

```bash
pnpm dev          # Start development server
pnpm build        # Production build
pnpm start        # Run production server
pnpm lint         # Run ESLint
```

## Development Notes

### Adding a new page

1. Create folder in app/ with page.tsx
2. Use Server Component unless interactivity needed
3. Import dummy data from @/lib/data

### Adding a new component

1. Create in appropriate components/ subfolder
2. Define Props interface
3. Use Tailwind with design system colors

### Images

- Use next/image for optimization
- Placeholder images via picsum.photos or ui-avatars.com
- Store any local assets in public/images/
