import Image from 'next/image';
import Link from 'next/link';
import { Business, categoryLabels } from '@/lib/types';

interface BusinessCardProps {
  business: Business;
}

export function BusinessCard({ business }: BusinessCardProps): React.ReactElement {
  return (
    <Link href={`/businesses/${business.id}`} className="group">
      <div className="flex flex-col gap-4">
        {/* Image */}
        <div className="relative h-56 md:h-64 w-full rounded-2xl md:rounded-3xl overflow-hidden">
          <Image
            src={business.image}
            alt={business.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-accent-pink uppercase tracking-wide">
            {categoryLabels[business.category]}
          </span>
          <h3 className="font-heading font-semibold text-lg md:text-xl text-text-title tracking-tight">
            {business.name}
          </h3>
          <p className="text-text-body text-sm">{business.location}</p>
          <p className="text-text-body text-sm leading-6 line-clamp-2">
            {business.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
