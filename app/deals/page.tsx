import { DealCard } from '@/components/deals';
import { deals, getBusinessForDeal } from '@/lib/data';

export default function DealsPage(): React.ReactElement {
  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl">
            All Deals
          </h1>
          <p className="mt-2 text-text-secondary">
            Exclusive offers from businesses in the Khawat Network
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
