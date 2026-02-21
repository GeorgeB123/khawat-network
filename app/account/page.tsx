'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Badge, Input } from '@/components/ui';

function AccountNav(): React.ReactElement {
  return (
    <nav className="flex gap-2 p-1 bg-bg-gray rounded-xl mb-8">
      <Link
        href="/account"
        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium bg-white text-text-title shadow-sm text-center"
      >
        Account Settings
      </Link>
      <Link
        href="/account/business"
        className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium text-text-body hover:text-text-title transition-colors text-center"
      >
        My Business
      </Link>
    </nav>
  );
}

export default function AccountPage(): React.ReactElement {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  // Form state
  const [name, setName] = useState('Amira Hassan');
  const [email, setEmail] = useState('amira@example.com');
  const [phone, setPhone] = useState('021 123 4567');
  const [location, setLocation] = useState('Auckland');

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
            <Badge variant="pink">Settings</Badge>
          </div>
          <h1 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl text-text-title tracking-tight">
            Account Settings
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 tracking-tight">
            Manage your personal information and preferences.
          </p>
        </div>

        {/* Navigation */}
        <AccountNav />

        {/* Profile Picture */}
        <div className="flex items-center gap-6 mb-8 p-6 bg-bg-gray rounded-2xl">
          <div className="w-20 h-20 rounded-full bg-accent-pink flex items-center justify-center">
            <span className="text-text-title font-semibold text-2xl">AH</span>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-text-title">Profile Photo</h3>
            <p className="text-text-body text-sm">JPG, PNG or GIF. Max 2MB.</p>
            <button className="text-sm font-medium text-accent-pink hover:underline text-left">
              Upload new photo
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Input
              label="Location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Password Section */}
          <div className="pt-6 border-t border-border">
            <h3 className="font-semibold text-text-title mb-4">Change Password</h3>
            <div className="flex flex-col gap-4">
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  placeholder="••••••••"
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="pt-6 border-t border-border">
            <h3 className="font-semibold text-text-title mb-4">Notifications</h3>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-accent-pink focus:ring-accent-pink" />
                <span className="text-text-body text-sm">Email me about new deals</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-accent-pink focus:ring-accent-pink" />
                <span className="text-text-body text-sm">Email me about network events</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded border-border text-accent-pink focus:ring-accent-pink" />
                <span className="text-text-body text-sm">Email me the monthly newsletter</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-4 pt-6">
            <div className="flex items-start">
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </div>
            {saved && (
              <span className="text-sm text-green-600 font-medium">
                Changes saved successfully!
              </span>
            )}
          </div>
        </form>

        {/* Danger Zone */}
        <div className="mt-12 pt-6 border-t border-border">
          <h3 className="font-semibold text-red-600 mb-2">Danger Zone</h3>
          <p className="text-text-body text-sm mb-4">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <button className="text-sm font-medium text-red-600 hover:underline">
            Delete my account
          </button>
        </div>
      </div>
    </div>
  );
}
