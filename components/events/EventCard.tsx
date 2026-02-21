import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { Event, Business } from '@/lib/types';

interface EventCardProps {
  event: Event;
  business: Business;
}

function CalendarIcon(): React.ReactElement {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon(): React.ReactElement {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function LocationIcon(): React.ReactElement {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export function EventCard({ event, business }: EventCardProps): React.ReactElement {
  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  };

  const defaultImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop';

  return (
    <Link href={`/events/${event.id}`} className="group block">
      <div className="flex flex-col gap-4">
        {/* Image */}
        <div className="relative h-56 md:h-64 w-full rounded-2xl md:rounded-3xl overflow-hidden">
          <Image
            src={event.image || defaultImage}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* Price badge */}
          <div className="absolute top-3 left-3">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
              event.isFree
                ? 'bg-bg-soft-green text-text-title'
                : 'bg-white text-text-title'
            }`}>
              {event.isFree ? 'Free' : `$${event.price}`}
            </span>
          </div>

          {/* Featured badge */}
          {event.featured && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-accent-pink text-text-title">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-accent-pink uppercase tracking-wide">
            {business.name}
          </span>
          <h3 className="font-heading font-semibold text-lg md:text-xl text-text-title tracking-tight group-hover:text-accent-pink transition-colors">
            {event.title}
          </h3>
          <p className="text-text-body text-sm leading-6 line-clamp-2">
            {event.description}
          </p>

          {/* Event details */}
          <div className="flex flex-col gap-1.5 mt-1">
            <div className="flex items-center gap-2 text-text-body text-sm">
              <CalendarIcon />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-text-body text-sm">
              <ClockIcon />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-text-body text-sm">
              <LocationIcon />
              <span className="truncate">{event.location}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-3">
            {event.capacity && (
              <span className="text-text-body text-xs">
                {event.capacity} spots
              </span>
            )}
            <div className="ml-auto">
              <Button size="sm">
                View Event
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
