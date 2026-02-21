'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps): React.ReactElement | null {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem('khawat_logged_in') === 'true';
      setIsLoggedIn(loggedIn);
    };

    checkAuth();
    window.addEventListener('authChange', checkAuth);
    window.addEventListener('storage', checkAuth);

    return () => {
      window.removeEventListener('authChange', checkAuth);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  // Close menu when route changes (only if pathname actually changed)
  useEffect(() => {
    if (previousPathname.current !== pathname) {
      onClose();
      previousPathname.current = pathname;
    }
  }, [pathname, onClose]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLogout = () => {
    localStorage.removeItem('khawat_logged_in');
    window.dispatchEvent(new Event('authChange'));
    onClose();
    router.push('/');
  };

  if (!isOpen) return null;

  const navLinks = [
    { href: '/deals', label: 'Deals' },
    { href: '/events', label: 'Events' },
    { href: '/businesses', label: 'Businesses' },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu panel */}
      <div className="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-border">
          <Link href="/" onClick={onClose}>
            <Image
              src="/images/khawat-logo.png"
              alt="Khawat Network"
              width={120}
              height={34}
              className="h-8 w-auto"
            />
          </Link>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-bg-gray transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* User info (if logged in) */}
        {isLoggedIn && (
          <div className="px-4 py-4 border-b border-border bg-bg-gray">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent-pink flex items-center justify-center">
                <span className="text-text-title font-semibold">AH</span>
              </div>
              <div>
                <p className="font-semibold text-text-title">Amira Hassan</p>
                <p className="text-text-body text-sm">amira@example.com</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="px-4 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-bg-soft-purple text-text-title'
                      : 'text-text-body hover:bg-bg-gray hover:text-text-title'
                  }`}
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Account links (if logged in) */}
        {isLoggedIn && (
          <div className="px-4 py-4 border-t border-border">
            <p className="px-4 text-xs font-medium text-text-body uppercase tracking-wide mb-2">
              Account
            </p>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  href="/account"
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    pathname === '/account'
                      ? 'bg-bg-soft-purple text-text-title'
                      : 'text-text-body hover:bg-bg-gray hover:text-text-title'
                  }`}
                  onClick={onClose}
                >
                  Account Settings
                </Link>
              </li>
              <li>
                <Link
                  href="/account/business"
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    pathname === '/account/business'
                      ? 'bg-bg-soft-purple text-text-title'
                      : 'text-text-body hover:bg-bg-gray hover:text-text-title'
                  }`}
                  onClick={onClose}
                >
                  My Business
                </Link>
              </li>
            </ul>
          </div>
        )}

        {/* Bottom actions */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-6 border-t border-border bg-white">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="w-full px-6 py-3 rounded-full border border-red-200 text-red-600 font-semibold text-base hover:bg-red-50 transition-colors"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/join"
              className="block w-full px-6 py-3 rounded-full bg-text-title text-white font-semibold text-base text-center hover:bg-text-body transition-colors"
              onClick={onClose}
            >
              Join Network
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
