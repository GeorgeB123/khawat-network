'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui';

export function AuthButton(): React.ReactElement {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  // Check localStorage on mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('khawat_logged_in') === 'true';
    setIsLoggedIn(loggedIn);

    // Listen for storage changes (for when login happens on join page)
    const handleStorageChange = () => {
      const loggedIn = localStorage.getItem('khawat_logged_in') === 'true';
      setIsLoggedIn(loggedIn);
    };

    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom event for same-tab updates
    window.addEventListener('authChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('khawat_logged_in');
    setIsLoggedIn(false);
    setShowDropdown(false);
    window.dispatchEvent(new Event('authChange'));
    router.push('/');
  };

  if (isLoggedIn) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 px-3 py-2 rounded-full bg-bg-gray hover:bg-border transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-accent-pink flex items-center justify-center">
            <span className="text-text-title font-semibold text-sm">AH</span>
          </div>
          <span className="hidden sm:inline text-text-title font-medium text-sm">My Account</span>
          <svg className={`w-4 h-4 text-text-body transition-transform ${showDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showDropdown && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowDropdown(false)}
            />
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-border py-2 z-50">
              <div className="px-4 py-2 border-b border-border">
                <p className="font-semibold text-text-title text-sm">Amira Hassan</p>
                <p className="text-text-body text-xs">amira@example.com</p>
              </div>
              <Link
                href="/account"
                className="block px-4 py-2 text-sm text-text-body hover:bg-bg-gray hover:text-text-title transition-colors"
                onClick={() => setShowDropdown(false)}
              >
                Account Settings
              </Link>
              <Link
                href="/account/business"
                className="block px-4 py-2 text-sm text-text-body hover:bg-bg-gray hover:text-text-title transition-colors"
                onClick={() => setShowDropdown(false)}
              >
                My Business
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <Button href="/join" size="md" className="hidden sm:inline-flex">
      Join Network
    </Button>
  );
}
