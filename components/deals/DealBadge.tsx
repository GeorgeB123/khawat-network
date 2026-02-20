import { Deal } from '@/lib/types';

interface DealBadgeProps {
  deal: Deal;
}

export function DealBadge({ deal }: DealBadgeProps): React.ReactElement {
  const getBadgeText = (): string => {
    switch (deal.discountType) {
      case 'percentage':
        return `${deal.discountValue}% OFF`;
      case 'fixed':
        return `$${deal.discountValue} OFF`;
      case 'freebie':
        return 'FREE';
    }
  };

  return (
    <span className="inline-block bg-primary text-white text-xs font-bold px-2 py-1 rounded">
      {getBadgeText()}
    </span>
  );
}
