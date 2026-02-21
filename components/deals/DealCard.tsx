'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { DealBadge } from './DealBadge';
import { Deal, Business } from '@/lib/types';

interface DealCardProps {
  deal: Deal;
  business: Business;
}

function LoginPromptModal({ onClose }: { onClose: () => void }): React.ReactElement {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl md:rounded-3xl max-w-md w-full p-6 md:p-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-bg-gray rounded-full p-2 hover:bg-border transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Icon */}
        <div className="w-16 h-16 bg-bg-soft-purple rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        {/* Content */}
        <div className="text-center mb-6">
          <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-2">
            Members Only
          </h2>
          <p className="text-text-body text-sm md:text-base leading-6">
            Join the Khawat Network to access exclusive deals and discounts from our member businesses.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link href="/join" className="w-full">
            <Button variant="primary" className="w-full">
              Join Network
            </Button>
          </Link>
          <p className="text-center text-text-body text-sm">
            Already a member?{' '}
            <Link href="/join" className="text-accent-pink font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function DealModal({
  deal,
  business,
  onClose,
}: {
  deal: Deal;
  business: Business;
  onClose: () => void;
}): React.ReactElement {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard.writeText(deal.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl md:rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-bg-gray transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image header */}
        <div className="relative h-48 w-full">
          <Image
            src={business.image}
            alt={business.name}
            fill
            className="object-cover rounded-t-2xl md:rounded-t-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl md:rounded-t-3xl" />
          <div className="absolute bottom-4 left-4 right-4">
            <DealBadge deal={deal} />
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-white mt-2 tracking-tight">
              {deal.title}
            </h2>
            <Link
              href={`/businesses/${business.id}`}
              className="text-white/80 text-sm hover:text-white transition-colors"
            >
              {business.name}
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6">
          {/* Description */}
          <p className="text-text-body text-sm md:text-base leading-6">
            {deal.description}
          </p>

          {/* Code section */}
          <div className="bg-bg-soft-purple rounded-2xl p-4 md:p-6">
            <p className="text-text-body text-xs uppercase tracking-wide mb-2">Your discount code</p>
            <div className="flex items-center gap-3">
              <code className="flex-1 bg-white rounded-xl px-4 py-3 font-mono text-lg md:text-xl font-semibold text-text-title tracking-wider text-center">
                {deal.code}
              </code>
              <button
                onClick={copyCode}
                className="bg-text-title text-white rounded-xl px-4 py-3 font-semibold text-sm hover:bg-text-body transition-colors whitespace-nowrap"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Redemption instructions */}
          <div>
            <h3 className="font-semibold text-text-title text-sm mb-2">How to redeem</h3>
            <p className="text-text-body text-sm leading-6">
              {deal.redemptionInstructions}
            </p>
          </div>

          {/* Valid until */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <span className="text-text-body text-sm">
              Valid until {formatDate(deal.validUntil)}
            </span>
            <Link
              href={`/businesses/${business.id}`}
              className="text-accent-pink font-semibold text-sm hover:underline"
            >
              View Business
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DealCard({ deal, business }: DealCardProps): React.ReactElement {
  const [showModal, setShowModal] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem('khawat_logged_in') === 'true';
      setIsLoggedIn(loggedIn);
    };

    checkAuth();

    // Listen for auth changes
    window.addEventListener('authChange', checkAuth);
    window.addEventListener('storage', checkAuth);

    return () => {
      window.removeEventListener('authChange', checkAuth);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  const handleViewDeal = () => {
    if (isLoggedIn) {
      setShowModal(true);
    } else {
      setShowLoginPrompt(true);
    }
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <>
      <div className="group">
        <div className="flex flex-col gap-4">
          {/* Image */}
          <div className="relative h-56 md:h-64 w-full rounded-2xl md:rounded-3xl overflow-hidden">
            <Image
              src={business.image}
              alt={business.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute top-3 left-3">
              <DealBadge deal={deal} />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-2">
            <Link
              href={`/businesses/${business.id}`}
              className="text-xs font-medium text-accent-pink uppercase tracking-wide hover:underline"
            >
              {business.name}
            </Link>
            <h3 className="font-heading font-semibold text-lg md:text-xl text-text-title tracking-tight">
              {deal.title}
            </h3>
            <p className="text-text-body text-sm leading-6 line-clamp-2">
              {deal.description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between mt-2">
              <span className="text-text-body text-xs">
                Until {formatDate(deal.validUntil)}
              </span>
              <Button size="sm" onClick={handleViewDeal}>
                View Deal
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />
      )}

      {/* Deal Modal */}
      {showModal && (
        <DealModal
          deal={deal}
          business={business}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
