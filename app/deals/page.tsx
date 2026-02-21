import { DealCard } from '@/components/deals';
import { deals, getBusinessForDeal } from '@/lib/data';
import { Badge } from '@/components/ui';

export default function DealsPage(): React.ReactElement {
  return (
    <div className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col items-start gap-3 mb-12 md:mb-16">
          <div className="flex items-start">
            <Badge variant="orange">Exclusive Offers</Badge>
          </div>
          <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-title tracking-tight">
            Member Deals
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 tracking-tight max-w-2xl">
            Exclusive offers from businesses in the Khawat Network. Support your sisters in business and save.
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {deals.map((deal) => {
            const business = getBusinessForDeal(deal);
            if (!business) return null;
            return <DealCard key={deal.id} deal={deal} business={business} />;
          })}
        </div>
      </div>
    </div>
  );
}
