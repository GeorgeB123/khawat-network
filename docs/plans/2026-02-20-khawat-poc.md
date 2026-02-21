# Khawat POC Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a polished POC for Khawat Network - a business deals platform with dummy data showcasing business profiles, deals, and discovery feed.

**Architecture:** Next.js 16 App Router with Server Components. Hardcoded data in lib/data.ts. Reusable UI components in components/. Pages render data with clean, modern styling inspired by vetic.webflow.io.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, pnpm

---

## Task 1: Setup Foundation - Types & Data

**Files:**
- Create: `lib/types.ts`
- Create: `lib/data.ts`

**Step 1: Create TypeScript interfaces**

Create `lib/types.ts`:

```typescript
export interface Business {
  id: string;
  name: string;
  ownerName: string;
  category: BusinessCategory;
  description: string;
  image: string;
  location: string;
  services: string[];
  contactEmail: string;
}

export type BusinessCategory =
  | 'beauty-wellness'
  | 'professional-services'
  | 'food-hospitality'
  | 'creative-services'
  | 'health-fitness';

export interface Deal {
  id: string;
  businessId: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed' | 'freebie';
  discountValue: number;
  originalPrice?: number;
  validUntil: string;
  featured: boolean;
}

export const categoryLabels: Record<BusinessCategory, string> = {
  'beauty-wellness': 'Beauty & Wellness',
  'professional-services': 'Professional Services',
  'food-hospitality': 'Food & Hospitality',
  'creative-services': 'Creative Services',
  'health-fitness': 'Health & Fitness',
};
```

**Step 2: Create dummy data**

Create `lib/data.ts`:

```typescript
import { Business, Deal } from './types';

export const businesses: Business[] = [
  {
    id: 'glow-studio',
    name: 'Glow Studio',
    ownerName: 'Amira Hassan',
    category: 'beauty-wellness',
    description: 'A boutique skincare studio specializing in natural facials and holistic beauty treatments. We believe in enhancing your natural glow with gentle, effective care.',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=400&h=300&fit=crop',
    location: 'Auckland CBD',
    services: ['Facials', 'Skin Consultations', 'Natural Peels', 'LED Therapy'],
    contactEmail: 'hello@glowstudio.co.nz',
  },
  {
    id: 'numera-accounting',
    name: 'Numera Accounting',
    ownerName: 'Priya Sharma',
    category: 'professional-services',
    description: 'Modern accounting services for small businesses and freelancers. We make numbers simple so you can focus on what you do best.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    location: 'Wellington',
    services: ['Tax Returns', 'Bookkeeping', 'Business Advisory', 'GST Filing'],
    contactEmail: 'priya@numera.co.nz',
  },
  {
    id: 'saffron-kitchen',
    name: 'Saffron Kitchen',
    ownerName: 'Fatima Al-Rashid',
    category: 'food-hospitality',
    description: 'Authentic Middle Eastern catering for events of all sizes. From intimate dinners to corporate functions, we bring the warmth of home cooking to your table.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    location: 'Auckland',
    services: ['Event Catering', 'Meal Prep', 'Cooking Classes', 'Private Dining'],
    contactEmail: 'catering@saffronkitchen.co.nz',
  },
  {
    id: 'pixel-perfect',
    name: 'Pixel Perfect Design',
    ownerName: 'Mei Lin Chen',
    category: 'creative-services',
    description: 'Brand identity and web design for businesses ready to stand out. We craft visual stories that connect with your audience.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop',
    location: 'Christchurch',
    services: ['Logo Design', 'Brand Identity', 'Web Design', 'Social Media Graphics'],
    contactEmail: 'hello@pixelperfect.co.nz',
  },
  {
    id: 'vitality-fitness',
    name: 'Vitality Fitness',
    ownerName: 'Sarah Thompson',
    category: 'health-fitness',
    description: 'Personal training and group fitness for women of all levels. Build strength, confidence, and community in a supportive environment.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop',
    location: 'Hamilton',
    services: ['Personal Training', 'Group Classes', 'Nutrition Coaching', 'Online Programs'],
    contactEmail: 'train@vitalityfitness.co.nz',
  },
  {
    id: 'serene-wellness',
    name: 'Serene Wellness',
    ownerName: 'Anika Patel',
    category: 'beauty-wellness',
    description: 'Holistic wellness coaching combining ancient wisdom with modern science. Find balance in body, mind, and spirit.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
    location: 'Auckland',
    services: ['Wellness Coaching', 'Meditation Sessions', 'Ayurvedic Consultations', 'Retreats'],
    contactEmail: 'namaste@serenewellness.co.nz',
  },
  {
    id: 'lawbridge',
    name: 'LawBridge Legal',
    ownerName: 'Zara Ahmed',
    category: 'professional-services',
    description: 'Accessible legal services for individuals and small businesses. We bridge the gap between complex law and practical solutions.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
    location: 'Wellington',
    services: ['Contract Review', 'Business Law', 'Employment Law', 'Legal Consultations'],
    contactEmail: 'enquiries@lawbridge.co.nz',
  },
  {
    id: 'shutter-stories',
    name: 'Shutter Stories',
    ownerName: 'Nina Rodriguez',
    category: 'creative-services',
    description: 'Documentary-style photography for brands and events. We capture authentic moments that tell your unique story.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=300&fit=crop',
    location: 'Auckland',
    services: ['Brand Photography', 'Event Coverage', 'Headshots', 'Product Photography'],
    contactEmail: 'nina@shutterstories.co.nz',
  },
];

export const deals: Deal[] = [
  {
    id: 'deal-1',
    businessId: 'glow-studio',
    title: 'First Visit Special',
    description: 'Get 25% off your first facial treatment. Experience the Glow Studio difference with our signature natural facial.',
    discountType: 'percentage',
    discountValue: 25,
    originalPrice: 120,
    validUntil: '2026-03-31',
    featured: true,
  },
  {
    id: 'deal-2',
    businessId: 'numera-accounting',
    title: 'Tax Season Bundle',
    description: 'Complete tax return preparation plus one hour of business advisory. Perfect for freelancers and small business owners.',
    discountType: 'fixed',
    discountValue: 100,
    originalPrice: 450,
    validUntil: '2026-04-15',
    featured: true,
  },
  {
    id: 'deal-3',
    businessId: 'saffron-kitchen',
    title: 'Khawat Members Catering',
    description: 'Exclusive pricing for Khawat network members. 15% off any catering order over $500.',
    discountType: 'percentage',
    discountValue: 15,
    validUntil: '2026-06-30',
    featured: false,
  },
  {
    id: 'deal-4',
    businessId: 'pixel-perfect',
    title: 'Brand Starter Package',
    description: 'Logo design + basic brand guidelines at a special rate. Launch your brand with confidence.',
    discountType: 'fixed',
    discountValue: 300,
    originalPrice: 1500,
    validUntil: '2026-04-30',
    featured: true,
  },
  {
    id: 'deal-5',
    businessId: 'vitality-fitness',
    title: 'Free Trial Week',
    description: 'Try any of our group classes free for one week. No commitment, just show up and move!',
    discountType: 'freebie',
    discountValue: 0,
    validUntil: '2026-12-31',
    featured: false,
  },
  {
    id: 'deal-6',
    businessId: 'serene-wellness',
    title: 'Wellness Discovery Session',
    description: 'Complimentary 30-minute wellness consultation for new clients. Let\'s explore your wellness journey together.',
    discountType: 'freebie',
    discountValue: 0,
    validUntil: '2026-05-31',
    featured: false,
  },
  {
    id: 'deal-7',
    businessId: 'lawbridge',
    title: 'Contract Review Special',
    description: '$50 off any contract review service. Protect your business with professional legal eyes.',
    discountType: 'fixed',
    discountValue: 50,
    originalPrice: 250,
    validUntil: '2026-04-30',
    featured: false,
  },
  {
    id: 'deal-8',
    businessId: 'shutter-stories',
    title: 'Headshot Mini Session',
    description: 'Professional headshots in 30 minutes - 3 retouched images included. Perfect for your LinkedIn refresh.',
    discountType: 'percentage',
    discountValue: 20,
    originalPrice: 200,
    validUntil: '2026-03-31',
    featured: true,
  },
];

// Helper functions
export function getBusinessById(id: string): Business | undefined {
  return businesses.find((b) => b.id === id);
}

export function getDealsByBusinessId(businessId: string): Deal[] {
  return deals.filter((d) => d.businessId === businessId);
}

export function getFeaturedDeals(): Deal[] {
  return deals.filter((d) => d.featured);
}

export function getBusinessForDeal(deal: Deal): Business | undefined {
  return getBusinessById(deal.businessId);
}
```

**Step 3: Verify types compile**

Run: `pnpm build`
Expected: Build succeeds (or only unrelated warnings)

**Step 4: Commit**

```bash
git add lib/types.ts lib/data.ts
git commit -m "feat: add types and dummy data for businesses and deals"
```

---

## Task 2: Update Global Styles & Fonts

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

**Step 1: Update globals.css with design system**

Replace `app/globals.css`:

```css
@import 'tailwindcss';

@theme {
  --color-primary: #4d65ff;
  --color-primary-hover: #3d51cc;
  --color-background: #ffffff;
  --color-surface: #f8f9fa;
  --color-text-primary: #1a1a1a;
  --color-text-secondary: #6b7280;
  --color-border: #e5e7eb;

  --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-heading: 'Montserrat', ui-sans-serif, system-ui, sans-serif;
}
```

**Step 2: Update layout.tsx with Montserrat + Inter fonts**

Replace `app/layout.tsx`:

```tsx
import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Khawat Network | Business Deals Platform',
  description:
    'Discover exclusive deals and connect with businesses in the Khawat Network community.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans antialiased bg-background text-text-primary`}
      >
        {children}
      </body>
    </html>
  );
}
```

**Step 3: Verify dev server runs**

Run: `pnpm dev`
Expected: Server starts without errors

**Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: setup design system colors and typography"
```

---

## Task 3: Create UI Components - Button & Card

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/Card.tsx`

**Step 1: Create Button component**

Create `components/ui/Button.tsx`:

```tsx
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonProps): React.ReactElement {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors';

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover',
    secondary: 'bg-surface text-text-primary hover:bg-border',
    outline: 'border border-border text-text-primary hover:bg-surface',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const styles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return <button className={styles}>{children}</button>;
}
```

**Step 2: Create Card component**

Create `components/ui/Card.tsx`:

```tsx
interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({
  children,
  className = '',
  padding = 'md',
}: CardProps): React.ReactElement {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-border ${paddingStyles[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
```

**Step 3: Create index export**

Create `components/ui/index.ts`:

```typescript
export { Button } from './Button';
export { Card } from './Card';
```

**Step 4: Commit**

```bash
git add components/ui/
git commit -m "feat: add Button and Card UI components"
```

---

## Task 4: Create Layout Components - Header & Footer

**Files:**
- Create: `components/layout/Header.tsx`
- Create: `components/layout/Footer.tsx`
- Create: `components/layout/index.ts`

**Step 1: Create Header component**

Create `components/layout/Header.tsx`:

```tsx
import Link from 'next/link';
import { Button } from '@/components/ui';

export function Header(): React.ReactElement {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-heading font-bold text-xl text-primary">
            Khawat
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/deals"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              Deals
            </Link>
            <Link
              href="/businesses"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              Businesses
            </Link>
            <Link
              href="/about"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              About
            </Link>
          </nav>

          <Button href="/deals" size="sm">
            Browse Deals
          </Button>
        </div>
      </div>
    </header>
  );
}
```

**Step 2: Create Footer component**

Create `components/layout/Footer.tsx`:

```tsx
import Link from 'next/link';

export function Footer(): React.ReactElement {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Khawat</h3>
            <p className="text-text-secondary text-sm">
              Empowering multicultural professionals through community and connection.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/deals" className="text-text-secondary hover:text-primary">
                  Browse Deals
                </Link>
              </li>
              <li>
                <Link href="/businesses" className="text-text-secondary hover:text-primary">
                  Business Directory
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-text-secondary hover:text-primary">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a
                  href="https://www.khawatnetwork.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  khawatnetwork.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/khawatnetwork"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  @khawatnetwork
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-text-secondary">
          <p>&copy; {new Date().getFullYear()} Khawat Network. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
```

**Step 3: Create index export**

Create `components/layout/index.ts`:

```typescript
export { Header } from './Header';
export { Footer } from './Footer';
```

**Step 4: Update root layout to use Header & Footer**

Modify `app/layout.tsx` - wrap children:

```tsx
import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import { Header, Footer } from '@/components/layout';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Khawat Network | Business Deals Platform',
  description:
    'Discover exclusive deals and connect with businesses in the Khawat Network community.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans antialiased bg-background text-text-primary min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

**Step 5: Verify layout renders**

Run: `pnpm dev`
Visit: http://localhost:3000
Expected: Header and footer visible, navigation links work

**Step 6: Commit**

```bash
git add components/layout/ app/layout.tsx
git commit -m "feat: add Header and Footer layout components"
```

---

## Task 5: Create Business Components

**Files:**
- Create: `components/business/BusinessCard.tsx`
- Create: `components/business/index.ts`

**Step 1: Create BusinessCard component**

Create `components/business/BusinessCard.tsx`:

```tsx
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui';
import { Business, categoryLabels } from '@/lib/types';

interface BusinessCardProps {
  business: Business;
}

export function BusinessCard({ business }: BusinessCardProps): React.ReactElement {
  return (
    <Link href={`/businesses/${business.id}`}>
      <Card padding="none" className="overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-48 w-full">
          <Image
            src={business.image}
            alt={business.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <span className="text-xs font-medium text-primary uppercase tracking-wide">
            {categoryLabels[business.category]}
          </span>
          <h3 className="font-heading font-semibold text-lg mt-1">{business.name}</h3>
          <p className="text-text-secondary text-sm mt-1">{business.location}</p>
          <p className="text-text-secondary text-sm mt-2 line-clamp-2">
            {business.description}
          </p>
        </div>
      </Card>
    </Link>
  );
}
```

**Step 2: Create index export**

Create `components/business/index.ts`:

```typescript
export { BusinessCard } from './BusinessCard';
```

**Step 3: Commit**

```bash
git add components/business/
git commit -m "feat: add BusinessCard component"
```

---

## Task 6: Create Deal Components

**Files:**
- Create: `components/deals/DealCard.tsx`
- Create: `components/deals/DealBadge.tsx`
- Create: `components/deals/index.ts`

**Step 1: Create DealBadge component**

Create `components/deals/DealBadge.tsx`:

```tsx
import { Deal } from '@/lib/types';

interface DealBadgeProps {
  deal: Deal;
}

export function DealBadge({ deal }: DealBadgeProps): React.ReactElement {
  const getBadgeText = (): string => {
    switch (deal.discountType) {
      case 'percentage':
        return `${deal.discountValue}% OFF`;
      case 'fixed':
        return `$${deal.discountValue} OFF`;
      case 'freebie':
        return 'FREE';
    }
  };

  return (
    <span className="inline-block bg-primary text-white text-xs font-bold px-2 py-1 rounded">
      {getBadgeText()}
    </span>
  );
}
```

**Step 2: Create DealCard component**

Create `components/deals/DealCard.tsx`:

```tsx
import Image from 'next/image';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import { DealBadge } from './DealBadge';
import { Deal, Business } from '@/lib/types';

interface DealCardProps {
  deal: Deal;
  business: Business;
}

export function DealCard({ deal, business }: DealCardProps): React.ReactElement {
  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="relative h-40 w-full">
        <Image
          src={business.image}
          alt={business.name}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 left-3">
          <DealBadge deal={deal} />
        </div>
      </div>
      <div className="p-4">
        <Link
          href={`/businesses/${business.id}`}
          className="text-xs font-medium text-primary hover:underline"
        >
          {business.name}
        </Link>
        <h3 className="font-heading font-semibold text-lg mt-1">{deal.title}</h3>
        <p className="text-text-secondary text-sm mt-2 line-clamp-2">
          {deal.description}
        </p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="text-xs text-text-secondary">
            Valid until {formatDate(deal.validUntil)}
          </span>
          <Button href={`/businesses/${business.id}`} size="sm" variant="outline">
            View
          </Button>
        </div>
      </div>
    </Card>
  );
}
```

**Step 3: Create index export**

Create `components/deals/index.ts`:

```typescript
export { DealCard } from './DealCard';
export { DealBadge } from './DealBadge';
```

**Step 4: Commit**

```bash
git add components/deals/
git commit -m "feat: add DealCard and DealBadge components"
```

---

## Task 7: Build Homepage

**Files:**
- Modify: `app/page.tsx`

**Step 1: Replace homepage with hero + featured deals**

Replace `app/page.tsx`:

```tsx
import { Button } from '@/components/ui';
import { DealCard } from '@/components/deals';
import { BusinessCard } from '@/components/business';
import { getFeaturedDeals, getBusinessForDeal, businesses } from '@/lib/data';

export default function HomePage(): React.ReactElement {
  const featuredDeals = getFeaturedDeals();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-surface py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-text-primary">
            Support Your Sisters in Business
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
            Discover exclusive deals from businesses in the Khawat Network.
            Shop local, support each other, grow together.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/deals" size="lg">
              Browse Deals
            </Button>
            <Button href="/businesses" size="lg" variant="outline">
              View All Businesses
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              Featured Deals
            </h2>
            <Button href="/deals" variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDeals.map((deal) => {
              const business = getBusinessForDeal(deal);
              if (!business) return null;
              return <DealCard key={deal.id} deal={deal} business={business} />;
            })}
          </div>
        </div>
      </section>

      {/* Business Spotlight */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              Business Spotlight
            </h2>
            <Button href="/businesses" variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businesses.slice(0, 4).map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl">
            Are You a Khawat Member with a Business?
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto">
            Share your deals with the community and connect with customers who want to support you.
          </p>
          <div className="mt-8">
            <Button href="/about" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
```

**Step 2: Verify homepage renders**

Run: `pnpm dev`
Visit: http://localhost:3000
Expected: Hero section, featured deals grid, business spotlight, CTA visible

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: build homepage with hero, featured deals, and business spotlight"
```

---

## Task 8: Build Deals Page

**Files:**
- Create: `app/deals/page.tsx`

**Step 1: Create deals listing page**

Create `app/deals/page.tsx`:

```tsx
import { DealCard } from '@/components/deals';
import { deals, getBusinessForDeal } from '@/lib/data';

export default function DealsPage(): React.ReactElement {
  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl">
            All Deals
          </h1>
          <p className="mt-2 text-text-secondary">
            Exclusive offers from businesses in the Khawat Network
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal) => {
            const business = getBusinessForDeal(deal);
            if (!business) return null;
            return <DealCard key={deal.id} deal={deal} business={business} />;
          })}
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `pnpm dev`
Visit: http://localhost:3000/deals
Expected: All 8 deals displayed in grid

**Step 3: Commit**

```bash
git add app/deals/
git commit -m "feat: add deals listing page"
```

---

## Task 9: Build Businesses Directory Page

**Files:**
- Create: `app/businesses/page.tsx`

**Step 1: Create businesses listing page**

Create `app/businesses/page.tsx`:

```tsx
import { BusinessCard } from '@/components/business';
import { businesses } from '@/lib/data';
import { categoryLabels, BusinessCategory } from '@/lib/types';

export default function BusinessesPage(): React.ReactElement {
  // Group businesses by category
  const categories = Object.keys(categoryLabels) as BusinessCategory[];

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl">
            Business Directory
          </h1>
          <p className="mt-2 text-text-secondary">
            Discover and support businesses in the Khawat Network
          </p>
        </div>

        {categories.map((category) => {
          const categoryBusinesses = businesses.filter(
            (b) => b.category === category
          );
          if (categoryBusinesses.length === 0) return null;

          return (
            <section key={category} className="mb-12">
              <h2 className="font-heading font-semibold text-xl mb-6">
                {categoryLabels[category]}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryBusinesses.map((business) => (
                  <BusinessCard key={business.id} business={business} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `pnpm dev`
Visit: http://localhost:3000/businesses
Expected: Businesses grouped by category

**Step 3: Commit**

```bash
git add app/businesses/
git commit -m "feat: add businesses directory page with category grouping"
```

---

## Task 10: Build Individual Business Profile Page

**Files:**
- Create: `app/businesses/[id]/page.tsx`

**Step 1: Create business profile page**

Create `app/businesses/[id]/page.tsx`:

```tsx
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button, Card } from '@/components/ui';
import { DealCard } from '@/components/deals';
import { getBusinessById, getDealsByBusinessId, businesses } from '@/lib/data';
import { categoryLabels } from '@/lib/types';

interface BusinessPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams(): { id: string }[] {
  return businesses.map((b) => ({ id: b.id }));
}

export default async function BusinessPage({
  params,
}: BusinessPageProps): Promise<React.ReactElement> {
  const { id } = await params;
  const business = getBusinessById(id);

  if (!business) {
    notFound();
  }

  const businessDeals = getDealsByBusinessId(business.id);

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Business Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="relative h-64 lg:h-80 w-full rounded-xl overflow-hidden">
              <Image
                src={business.image}
                alt={business.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <span className="text-sm font-medium text-primary uppercase tracking-wide">
              {categoryLabels[business.category]}
            </span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-2">
              {business.name}
            </h1>
            <p className="text-text-secondary mt-1">
              Owned by {business.ownerName} · {business.location}
            </p>
            <p className="text-text-secondary mt-4 text-lg">
              {business.description}
            </p>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Services</h3>
              <div className="flex flex-wrap gap-2">
                {business.services.map((service) => (
                  <span
                    key={service}
                    className="px-3 py-1 bg-surface text-text-secondary text-sm rounded-full"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Button
                href={`mailto:${business.contactEmail}`}
                size="lg"
              >
                Contact Business
              </Button>
            </div>
          </div>
        </div>

        {/* Business Deals */}
        {businessDeals.length > 0 && (
          <section>
            <h2 className="font-heading font-bold text-2xl mb-6">
              Deals from {business.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} business={business} />
              ))}
            </div>
          </section>
        )}

        {businessDeals.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-text-secondary">
              No active deals from this business right now.
            </p>
            <Button href="/deals" variant="outline" className="mt-4">
              Browse Other Deals
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `pnpm dev`
Visit: http://localhost:3000/businesses/glow-studio
Expected: Business profile with image, details, services, and deals

**Step 3: Commit**

```bash
git add app/businesses/
git commit -m "feat: add individual business profile page"
```

---

## Task 11: Build About Page

**Files:**
- Create: `app/about/page.tsx`

**Step 1: Create about page**

Create `app/about/page.tsx`:

```tsx
import { Button, Card } from '@/components/ui';

export default function AboutPage(): React.ReactElement {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl">
            About Khawat Network
          </h1>
          <p className="mt-6 text-xl text-text-secondary max-w-2xl mx-auto">
            Khawat means &ldquo;sisters&rdquo; in Arabic. We&apos;re a community empowering
            multicultural professionals in New Zealand.
          </p>
        </div>

        {/* Mission */}
        <Card className="mb-8">
          <h2 className="font-heading font-bold text-2xl mb-4">Our Mission</h2>
          <p className="text-text-secondary leading-relaxed">
            Khawat Network is dedicated to creating spaces where professional growth
            is about building circles of support, sharing stories, and leading in
            ways that honour our roots. Through mentorship, creative networking,
            and storytelling events, we&apos;re cultivating a new model of success—one
            that&apos;s community-driven, culturally grounded, and legacy-focused.
          </p>
        </Card>

        {/* This Platform */}
        <Card className="mb-8">
          <h2 className="font-heading font-bold text-2xl mb-4">
            About This Platform
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            The Khawat Business Deals Platform connects businesses within our
            network, enabling members to share exclusive offers and discover
            services from fellow community members.
          </p>
          <p className="text-text-secondary leading-relaxed">
            When you support a Khawat business, you&apos;re not just making a
            transaction—you&apos;re strengthening our community and helping each
            other thrive.
          </p>
        </Card>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-2">Community</h3>
            <p className="text-text-secondary text-sm">
              We grow stronger together. Every connection strengthens our network.
            </p>
          </Card>
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-2">Support</h3>
            <p className="text-text-secondary text-sm">
              Shopping local and supporting each other builds lasting prosperity.
            </p>
          </Card>
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-2">Empowerment</h3>
            <p className="text-text-secondary text-sm">
              When one of us succeeds, we all rise. Your success is our success.
            </p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="font-heading font-bold text-2xl mb-4">
            Ready to Explore?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/deals" size="lg">
              Browse Deals
            </Button>
            <Button href="/businesses" size="lg" variant="outline">
              View Businesses
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `pnpm dev`
Visit: http://localhost:3000/about
Expected: About page with mission, platform info, values cards, and CTAs

**Step 3: Commit**

```bash
git add app/about/
git commit -m "feat: add about page"
```

---

## Task 12: Final Polish & Build Verification

**Files:**
- Verify all pages

**Step 1: Run linter**

Run: `pnpm lint`
Expected: No errors (warnings acceptable)

**Step 2: Run production build**

Run: `pnpm build`
Expected: Build completes successfully

**Step 3: Test production build locally**

Run: `pnpm start`
Visit all pages:
- http://localhost:3000 (homepage)
- http://localhost:3000/deals
- http://localhost:3000/businesses
- http://localhost:3000/businesses/glow-studio
- http://localhost:3000/about

Expected: All pages render correctly, navigation works, images load

**Step 4: Final commit**

```bash
git add -A
git commit -m "chore: verify build and finalize POC"
```

---

## Summary

**12 tasks total:**

1. Types & dummy data
2. Global styles & fonts
3. Button & Card UI components
4. Header & Footer layout
5. BusinessCard component
6. DealCard & DealBadge components
7. Homepage
8. Deals listing page
9. Businesses directory page
10. Business profile page
11. About page
12. Final polish & build verification

**Pages built:**
- `/` - Homepage with hero, featured deals, business spotlight
- `/deals` - All deals listing
- `/businesses` - Directory grouped by category
- `/businesses/[id]` - Individual business profiles
- `/about` - About Khawat Network
