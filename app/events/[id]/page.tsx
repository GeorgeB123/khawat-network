'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { Button, Badge } from '@/components/ui';
import { events, getBusinessForEvent } from '@/lib/data';
import { Event, Business } from '@/lib/types';

function CalendarIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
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

function UsersIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
  );
}

function ShareIcon(): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }): React.ReactElement {
  return (
    <svg className="w-5 h-5" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function LoginPromptModal({ onClose }: { onClose: () => void }): React.ReactElement {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl md:rounded-3xl max-w-md w-full p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-bg-gray rounded-full p-2 hover:bg-border transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="w-16 h-16 bg-bg-soft-purple rounded-full flex items-center justify-center mx-auto mb-6">
          <CalendarIcon />
        </div>

        <div className="text-center mb-6">
          <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-2">
            Join to Register
          </h2>
          <p className="text-text-body text-sm md:text-base leading-6">
            Become a Khawat Network member to register for events and connect with our community.
          </p>
        </div>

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

function RSVPModal({
  event,
  business,
  onClose,
}: {
  event: Event;
  business: Business;
  onClose: () => void;
}): React.ReactElement {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('1');
  const [dietaryReqs, setDietaryReqs] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        <div className="relative bg-white rounded-2xl md:rounded-3xl max-w-md w-full p-6 md:p-8 text-center">
          <div className="w-20 h-20 bg-bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-2">
            You&apos;re Registered!
          </h2>
          <p className="text-text-body text-sm md:text-base leading-6 mb-6">
            We&apos;ve sent a confirmation email to {email} with all the event details.
          </p>

          <div className="bg-bg-gray rounded-xl p-4 mb-6 text-left">
            <h3 className="font-semibold text-text-title text-sm mb-2">{event.title}</h3>
            <p className="text-text-body text-sm">{formatDate(event.date)}</p>
            <p className="text-text-body text-sm">{event.time}</p>
            <p className="text-text-body text-sm">{event.location}</p>
          </div>

          <div className="flex flex-col gap-3">
            <Button variant="primary" className="w-full" onClick={onClose}>
              Done
            </Button>
            <button
              onClick={() => {
                // Add to calendar logic would go here
                alert('Calendar event downloaded!');
              }}
              className="text-accent-pink font-medium text-sm hover:underline"
            >
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl md:rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-bg-gray rounded-full p-2 hover:bg-border transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 md:p-8">
          <div className="mb-6">
            <Badge variant="purple">Registration</Badge>
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mt-3 mb-2">
              Register for {event.title}
            </h2>
            <p className="text-text-body text-sm">
              Hosted by {business.name} · {formatDate(event.date)}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all"
                placeholder="Your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all"
                placeholder="021 123 4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Number of Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all"
              >
                <option value="1">1 person</option>
                <option value="2">2 people</option>
                <option value="3">3 people</option>
                <option value="4">4 people</option>
                <option value="5">5+ people</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Dietary Requirements
              </label>
              <input
                type="text"
                value={dietaryReqs}
                onChange={(e) => setDietaryReqs(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all"
                placeholder="Vegetarian, gluten-free, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-title mb-2">
                Additional Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all resize-none"
                placeholder="Any questions or special requests?"
              />
            </div>

            {!event.isFree && (
              <div className="bg-bg-soft-purple rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-body text-sm">Event Price</span>
                  <span className="text-text-title font-semibold">${event.price} per person</span>
                </div>
                <p className="text-text-body text-xs mt-2">
                  Payment will be collected at the event or via invoice.
                </p>
              </div>
            )}

            <div className="flex items-start mt-2">
              <Button type="submit" variant="primary" className="w-full">
                {event.isFree ? 'Register Now' : `Register - $${event.price}`}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function RelatedEventCard({ event, business }: { event: Event; business: Business }): React.ReactElement {
  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      day: 'numeric',
      month: 'short',
    });
  };

  const defaultImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop';

  return (
    <Link href={`/events/${event.id}`} className="group">
      <div className="flex gap-4">
        <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={event.image || defaultImage}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs text-accent-pink font-medium mb-1">{formatDate(event.date)}</p>
          <h4 className="font-semibold text-text-title text-sm group-hover:text-accent-pink transition-colors line-clamp-2">
            {event.title}
          </h4>
          <p className="text-text-body text-xs mt-1">{business.name}</p>
        </div>
      </div>
    </Link>
  );
}

export default function EventPage(): React.ReactElement {
  const params = useParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showRSVP, setShowRSVP] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const event = events.find((e) => e.id === params.id);
  const business = event ? getBusinessForEvent(event) : undefined;

  // Get related events (from same business or same date range)
  const relatedEvents = events
    .filter((e) => e.id !== event?.id)
    .slice(0, 3);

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

  if (!event || !business) {
    notFound();
  }

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleRegister = () => {
    if (isLoggedIn) {
      setShowRSVP(true);
    } else {
      setShowLoginPrompt(true);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: `Check out this event: ${event.title}`,
          url,
        });
      } catch {
        // User cancelled or share failed
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const defaultImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=600&fit=crop';

  return (
    <>
      <div className="bg-white">
        {/* Hero Image */}
        <div className="relative h-64 md:h-96 lg:h-[500px] w-full">
          <Image
            src={event.image || defaultImage}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Back button */}
          <Link
            href="/events"
            className="absolute top-4 left-4 md:top-6 md:left-6 bg-white/90 backdrop-blur-sm rounded-full p-2 md:p-3 hover:bg-white transition-colors"
          >
            <svg className="w-5 h-5 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          {/* Actions */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6 flex gap-2">
            <button
              onClick={() => setIsSaved(!isSaved)}
              className={`p-2 md:p-3 rounded-full transition-colors ${
                isSaved ? 'bg-accent-pink text-text-title' : 'bg-white/90 backdrop-blur-sm text-text-title hover:bg-white'
              }`}
              aria-label={isSaved ? 'Remove from saved' : 'Save event'}
            >
              <HeartIcon filled={isSaved} />
            </button>
            <button
              onClick={handleShare}
              className="bg-white/90 backdrop-blur-sm rounded-full p-2 md:p-3 hover:bg-white transition-colors text-text-title"
              aria-label="Share event"
            >
              <ShareIcon />
            </button>
          </div>

          {/* Badges */}
          <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex gap-2">
            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
              event.isFree
                ? 'bg-bg-soft-green text-text-title'
                : 'bg-white text-text-title'
            }`}>
              {event.isFree ? 'Free Event' : `$${event.price}`}
            </span>
            {event.featured && (
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-accent-pink text-text-title">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Title & Host */}
              <div className="mb-8">
                <h1 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-text-title tracking-tight mb-4">
                  {event.title}
                </h1>
                <Link
                  href={`/businesses/${business.id}`}
                  className="inline-flex items-center gap-3 group"
                >
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={business.image}
                      alt={business.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-text-body text-sm">Hosted by</p>
                    <p className="text-text-title font-semibold group-hover:text-accent-pink transition-colors">
                      {business.name}
                    </p>
                  </div>
                </Link>
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-bg-soft-purple flex items-center justify-center text-text-title">
                    <CalendarIcon />
                  </div>
                  <div>
                    <p className="text-text-body text-sm">Date</p>
                    <p className="text-text-title font-semibold">{formatDate(event.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-bg-soft-purple flex items-center justify-center text-text-title">
                    <ClockIcon />
                  </div>
                  <div>
                    <p className="text-text-body text-sm">Time</p>
                    <p className="text-text-title font-semibold">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-bg-soft-purple flex items-center justify-center text-text-title">
                    <LocationIcon />
                  </div>
                  <div>
                    <p className="text-text-body text-sm">Location</p>
                    <p className="text-text-title font-semibold">{event.location}</p>
                  </div>
                </div>
                {event.capacity && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-bg-soft-purple flex items-center justify-center text-text-title">
                      <UsersIcon />
                    </div>
                    <div>
                      <p className="text-text-body text-sm">Capacity</p>
                      <p className="text-text-title font-semibold">{event.capacity} spots available</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-4">
                  About This Event
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-text-body text-base md:text-lg leading-7 mb-4">
                    {event.description}
                  </p>
                  <p className="text-text-body text-base md:text-lg leading-7 mb-4">
                    Join us for an incredible experience hosted by {business.name}. This event is perfect for anyone looking to connect with the Khawat community, learn new skills, and make meaningful connections with fellow professionals.
                  </p>
                  <h3 className="font-semibold text-text-title text-lg mt-6 mb-3">What to Expect</h3>
                  <ul className="text-text-body space-y-2">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-accent-pink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Expert-led sessions with hands-on learning opportunities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-accent-pink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Networking with like-minded professional women</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-accent-pink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Take-home resources and materials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-accent-pink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Light refreshments provided</span>
                    </li>
                  </ul>
                  <h3 className="font-semibold text-text-title text-lg mt-6 mb-3">Who Should Attend</h3>
                  <p className="text-text-body">
                    This event is open to all Khawat Network members and anyone interested in joining our community. Whether you&apos;re a business owner, professional, or aspiring entrepreneur, you&apos;ll find value in this gathering.
                  </p>
                </div>
              </div>

              {/* Host Info */}
              <div className="border-t border-border pt-8">
                <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-4">
                  About the Host
                </h2>
                <div className="flex flex-col sm:flex-row gap-6 p-6 bg-bg-gray rounded-2xl">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image
                      src={business.image}
                      alt={business.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-title text-lg mb-1">{business.name}</h3>
                    <p className="text-accent-pink text-sm mb-2">{business.ownerName}</p>
                    <p className="text-text-body text-sm leading-6 mb-4 line-clamp-3">
                      {business.description}
                    </p>
                    <Link href={`/businesses/${business.id}`}>
                      <Button size="sm" variant="secondary">
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Registration Card */}
              <div className="sticky top-24 z-10 bg-white border border-border rounded-2xl p-6 shadow-sm mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-text-body text-sm">Price</p>
                    <p className="text-text-title font-bold text-2xl">
                      {event.isFree ? 'Free' : `$${event.price}`}
                    </p>
                  </div>
                  {event.capacity && (
                    <div className="text-right">
                      <p className="text-text-body text-sm">Spots left</p>
                      <p className="text-text-title font-semibold">{event.capacity}</p>
                    </div>
                  )}
                </div>

                <Button variant="primary" className="w-full mb-3" onClick={handleRegister}>
                  Register Now
                </Button>

                <p className="text-center text-text-body text-xs">
                  {isLoggedIn
                    ? 'Secure your spot today'
                    : 'Join the Khawat Network to register'}
                </p>

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex flex-col gap-3 text-sm">
                    <div className="flex items-center gap-3 text-text-body">
                      <CalendarIcon />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-3 text-text-body">
                      <ClockIcon />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-text-body">
                      <LocationIcon />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleShare}
                  className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-border text-text-title font-medium text-sm hover:bg-bg-gray transition-colors"
                >
                  <ShareIcon />
                  {copied ? 'Link Copied!' : 'Share Event'}
                </button>
              </div>

              {/* Related Events */}
              {relatedEvents.length > 0 && (
                <div className="bg-bg-gray rounded-2xl p-6">
                  <h3 className="font-semibold text-text-title mb-4">More Events</h3>
                  <div className="flex flex-col gap-4">
                    {relatedEvents.map((relEvent) => {
                      const relBusiness = getBusinessForEvent(relEvent);
                      if (!relBusiness) return null;
                      return (
                        <RelatedEventCard
                          key={relEvent.id}
                          event={relEvent}
                          business={relBusiness}
                        />
                      );
                    })}
                  </div>
                  <Link
                    href="/events"
                    className="block mt-4 text-center text-accent-pink font-medium text-sm hover:underline"
                  >
                    View All Events
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showLoginPrompt && (
        <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />
      )}
      {showRSVP && (
        <RSVPModal
          event={event}
          business={business}
          onClose={() => setShowRSVP(false)}
        />
      )}
    </>
  );
}
