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
