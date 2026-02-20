import { Button } from '@/components/ui';
import { DealCard } from '@/components/deals';
import { BusinessCard } from '@/components/business';
import { getFeaturedDeals, getBusinessForDeal, businesses } from '@/lib/data';

export default function HomePage(): React.ReactElement {
  const featuredDeals = getFeaturedDeals();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-surface py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-text-primary">
            Support Your Sisters in Business
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
            Discover exclusive deals from businesses in the Khawat Network.
            Shop local, support each other, grow together.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/deals" size="lg">
              Browse Deals
            </Button>
            <Button href="/businesses" size="lg" variant="outline">
              View All Businesses
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              Featured Deals
            </h2>
            <Button href="/deals" variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDeals.map((deal) => {
              const business = getBusinessForDeal(deal);
              if (!business) return null;
              return <DealCard key={deal.id} deal={deal} business={business} />;
            })}
          </div>
        </div>
      </section>

      {/* Business Spotlight */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              Business Spotlight
            </h2>
            <Button href="/businesses" variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businesses.slice(0, 4).map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl">
            Are You a Khawat Member with a Business?
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto">
            Share your deals with the community and connect with customers who want to support you.
          </p>
          <div className="mt-8">
            <Button href="/about" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
