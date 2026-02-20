import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui';
import { Business, categoryLabels } from '@/lib/types';

interface BusinessCardProps {
  business: Business;
}

export function BusinessCard({ business }: BusinessCardProps): React.ReactElement {
  return (
    <Link href={`/businesses/${business.id}`}>
      <Card padding="none" className="overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-48 w-full">
          <Image
            src={business.image}
            alt={business.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <span className="text-xs font-medium text-primary uppercase tracking-wide">
            {categoryLabels[business.category]}
          </span>
          <h3 className="font-heading font-semibold text-lg mt-1">{business.name}</h3>
          <p className="text-text-secondary text-sm mt-1">{business.location}</p>
          <p className="text-text-secondary text-sm mt-2 line-clamp-2">
            {business.description}
          </p>
        </div>
      </Card>
    </Link>
  );
}
