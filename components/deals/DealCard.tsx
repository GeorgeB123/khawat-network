import Image from 'next/image';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import { DealBadge } from './DealBadge';
import { Deal, Business } from '@/lib/types';

interface DealCardProps {
  deal: Deal;
  business: Business;
}

export function DealCard({ deal, business }: DealCardProps): React.ReactElement {
  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-NZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="relative h-40 w-full">
        <Image
          src={business.image}
          alt={business.name}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 left-3">
          <DealBadge deal={deal} />
        </div>
      </div>
      <div className="p-4">
        <Link
          href={`/businesses/${business.id}`}
          className="text-xs font-medium text-primary hover:underline"
        >
          {business.name}
        </Link>
        <h3 className="font-heading font-semibold text-lg mt-1">{deal.title}</h3>
        <p className="text-text-secondary text-sm mt-2 line-clamp-2">
          {deal.description}
        </p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="text-xs text-text-secondary">
            Valid until {formatDate(deal.validUntil)}
          </span>
          <Button href={`/businesses/${business.id}`} size="sm" variant="outline">
            View
          </Button>
        </div>
      </div>
    </Card>
  );
}
