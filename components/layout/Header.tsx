'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AuthButton } from './AuthButton';
import { MobileMenu } from './MobileMenu';

export function Header(): React.ReactElement {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/khawat-logo.png"
                alt="Khawat Network"
                width={140}
                height={40}
                className="h-8 md:h-10 w-auto"
                priority
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/deals"
                className="text-text-body text-base font-medium hover:text-text-title transition-colors tracking-tight"
              >
                Deals
              </Link>
              <Link
                href="/events"
                className="text-text-body text-base font-medium hover:text-text-title transition-colors tracking-tight"
              >
                Events
              </Link>
              <Link
                href="/businesses"
                className="text-text-body text-base font-medium hover:text-text-title transition-colors tracking-tight"
              >
                Businesses
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              {/* Desktop auth button */}
              <div className="hidden lg:block">
                <AuthButton />
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-bg-gray transition-colors text-text-title"
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
