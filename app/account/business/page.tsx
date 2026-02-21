'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Badge, Input } from '@/components/ui';
import { categoryLabels, BusinessCategory } from '@/lib/types';

function AccountNav(): React.ReactElement {
  return (
    <nav className="flex gap-2 p-1 bg-bg-gray rounded-xl mb-8">
      <Link
        href="/account"
        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium text-text-body hover:text-text-title transition-colors text-center"
      >
        Account Settings
      </Link>
      <Link
        href="/account/business"
        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium bg-white text-text-title shadow-sm text-center"
      >
        My Business
      </Link>
    </nav>
  );
}

export default function MyBusinessPage(): React.ReactElement {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  // Form state - pre-filled with Glow Studio data
  const [businessName, setBusinessName] = useState('Glow Studio');
  const [category, setCategory] = useState<BusinessCategory>('beauty-wellness');
  const [description, setDescription] = useState('A boutique skincare studio specializing in natural facials and holistic beauty treatments. We believe in enhancing your natural glow with gentle, effective care.');
  const [location, setLocation] = useState('Auckland CBD');
  const [email, setEmail] = useState('hello@glowstudio.co.nz');
  const [phone, setPhone] = useState('09 123 4567');
  const [website, setWebsite] = useState('https://glowstudio.co.nz');
  const [instagram, setInstagram] = useState('@glowstudio.nz');
  const [services, setServices] = useState('Facials, Skin Consultations, Natural Peels, LED Therapy');

  useEffect(() => {
    const loggedIn = localStorage.getItem('khawat_logged_in') === 'true';
    if (!loggedIn) {
      router.push('/join');
    } else {
      setIsLoading(false);
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-pulse text-text-body">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="max-w-2xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col items-start gap-3 mb-8">
          <div className="flex items-start">
            <Badge variant="green">Business</Badge>
          </div>
          <h1 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl text-text-title tracking-tight">
            My Business
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 tracking-tight">
            Manage your business profile visible to the Khawat Network.
          </p>
        </div>

        {/* Navigation */}
        <AccountNav />

        {/* Business Image */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-text-title mb-2">
            Business Photo
          </label>
          <div className="relative h-48 md:h-64 w-full rounded-2xl overflow-hidden bg-bg-gray">
            <Image
              src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&h=400&fit=crop"
              alt="Business"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <button className="bg-white text-text-title font-medium text-sm px-4 py-2 rounded-lg">
                Change Photo
              </button>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Basic Info */}
          <div className="flex flex-col gap-4">
            <Input
              label="Business Name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all"
              >
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all resize-none"
                placeholder="Tell customers about your business..."
              />
            </div>

            <Input
              label="Services (comma separated)"
              type="text"
              value={services}
              onChange={(e) => setServices(e.target.value)}
              placeholder="Service 1, Service 2, Service 3"
            />
          </div>

          {/* Contact Info */}
          <div className="pt-6 border-t border-border">
            <h3 className="font-semibold text-text-title mb-4">Contact Information</h3>
            <div className="flex flex-col gap-4">
              <Input
                label="Location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Region"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Website"
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://"
                />
                <Input
                  label="Instagram"
                  type="text"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="@yourbusiness"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-4 pt-6">
            <div className="flex items-start">
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </div>
            <Link
              href="/businesses/glow-studio"
              className="text-sm font-medium text-accent-pink hover:underline"
            >
              View Public Profile
            </Link>
            {saved && (
              <span className="text-sm text-green-600 font-medium">
                Changes saved successfully!
              </span>
            )}
          </div>
        </form>

        {/* Deals Section */}
        <div className="mt-12 pt-6 border-t border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-title">Your Deals</h3>
            <button className="text-sm font-medium text-accent-pink hover:underline">
              + Create New Deal
            </button>
          </div>

          <div className="bg-bg-gray rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-text-title">First Visit Special</h4>
                <p className="text-text-body text-sm mt-1">25% off your first facial treatment</p>
                <p className="text-text-body text-xs mt-2">Code: KHAWAT25 · Valid until March 31, 2026</p>
              </div>
              <div className="flex gap-2">
                <button className="text-sm font-medium text-text-body hover:text-text-title">
                  Edit
                </button>
                <button className="text-sm font-medium text-red-600 hover:underline">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Events Section */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-title">Your Events</h3>
            <button className="text-sm font-medium text-accent-pink hover:underline">
              + Create New Event
            </button>
          </div>

          <div className="bg-bg-gray rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-text-title">Spring Skincare Masterclass</h4>
                <p className="text-text-body text-sm mt-1">Learn the secrets to transitioning your skincare routine for spring</p>
                <p className="text-text-body text-xs mt-2">Sat, 15 Mar · 10:00 AM - 12:30 PM · $45</p>
              </div>
              <div className="flex gap-2">
                <button className="text-sm font-medium text-text-body hover:text-text-title">
                  Edit
                </button>
                <button className="text-sm font-medium text-red-600 hover:underline">
                  Delete
                </button>
              </div>
            </div>
          </div>

          <p className="text-text-body text-sm mt-4">
            <Link href="/events" className="text-accent-pink font-medium hover:underline">
              View all community events →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
