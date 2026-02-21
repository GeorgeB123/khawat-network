'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui';
import { Business } from '@/lib/types';

interface ContactModalProps {
  business: Business;
  onClose: () => void;
}

function EmailIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function PhoneIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function WebsiteIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  );
}

function InstagramIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function LocationIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}): React.ReactElement {
  const content = (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-bg-gray hover:bg-border transition-colors">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-title">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-text-body uppercase tracking-wide">{label}</p>
        <p className="text-text-title font-medium truncate">{value}</p>
      </div>
      {href && (
        <svg className="w-5 h-5 text-text-body" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      )}
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="block">
        {content}
      </a>
    );
  }

  return content;
}

export function ContactModal({ business, onClose }: ContactModalProps): React.ReactElement {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl md:rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto">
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

        {/* Header with image */}
        <div className="relative h-32 w-full">
          <Image
            src={business.image}
            alt={business.name}
            fill
            className="object-cover rounded-t-2xl md:rounded-t-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl md:rounded-t-3xl" />
        </div>

        {/* Business info */}
        <div className="px-6 -mt-8 relative z-10">
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <h2 className="font-heading font-semibold text-xl text-text-title tracking-tight">
              {business.name}
            </h2>
            <p className="text-text-body text-sm mt-1">
              Owned by {business.ownerName}
            </p>
          </div>
        </div>

        {/* Contact details */}
        <div className="p-6 flex flex-col gap-3">
          <h3 className="font-semibold text-text-title text-sm mb-1">Contact Details</h3>

          {/* Email */}
          <div className="relative">
            <ContactItem
              icon={<EmailIcon />}
              label="Email"
              value={business.contactEmail}
              href={`mailto:${business.contactEmail}`}
            />
            <button
              onClick={() => copyToClipboard(business.contactEmail, 'email')}
              className="absolute right-12 top-1/2 -translate-y-1/2 text-xs text-accent-pink font-medium hover:underline"
            >
              {copied === 'email' ? 'Copied!' : 'Copy'}
            </button>
          </div>

          {/* Phone */}
          {business.contactPhone && (
            <div className="relative">
              <ContactItem
                icon={<PhoneIcon />}
                label="Phone"
                value={business.contactPhone}
                href={`tel:${business.contactPhone.replace(/\s/g, '')}`}
              />
              <button
                onClick={() => copyToClipboard(business.contactPhone!, 'phone')}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-xs text-accent-pink font-medium hover:underline"
              >
                {copied === 'phone' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          )}

          {/* Website */}
          {business.website && (
            <ContactItem
              icon={<WebsiteIcon />}
              label="Website"
              value={business.website.replace(/^https?:\/\//, '')}
              href={business.website}
            />
          )}

          {/* Instagram */}
          {business.instagram && (
            <ContactItem
              icon={<InstagramIcon />}
              label="Instagram"
              value={business.instagram}
              href={`https://instagram.com/${business.instagram.replace('@', '')}`}
            />
          )}

          {/* Location */}
          <ContactItem
            icon={<LocationIcon />}
            label="Location"
            value={business.location}
          />
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <div className="flex items-start">
            <Button
              href={`mailto:${business.contactEmail}`}
              variant="primary"
              className="w-full"
            >
              Send Email
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
