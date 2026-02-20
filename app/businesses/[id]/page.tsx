import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button, Card } from '@/components/ui';
import { DealCard } from '@/components/deals';
import { getBusinessById, getDealsByBusinessId, businesses } from '@/lib/data';
import { categoryLabels } from '@/lib/types';

interface BusinessPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams(): { id: string }[] {
  return businesses.map((b) => ({ id: b.id }));
}

export default async function BusinessPage({
  params,
}: BusinessPageProps): Promise<React.ReactElement> {
  const { id } = await params;
  const business = getBusinessById(id);

  if (!business) {
    notFound();
  }

  const businessDeals = getDealsByBusinessId(business.id);

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Business Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="relative h-64 lg:h-80 w-full rounded-xl overflow-hidden">
              <Image
                src={business.image}
                alt={business.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <span className="text-sm font-medium text-primary uppercase tracking-wide">
              {categoryLabels[business.category]}
            </span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-2">
              {business.name}
            </h1>
            <p className="text-text-secondary mt-1">
              Owned by {business.ownerName} · {business.location}
            </p>
            <p className="text-text-secondary mt-4 text-lg">
              {business.description}
            </p>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Services</h3>
              <div className="flex flex-wrap gap-2">
                {business.services.map((service) => (
                  <span
                    key={service}
                    className="px-3 py-1 bg-surface text-text-secondary text-sm rounded-full"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Button
                href={`mailto:${business.contactEmail}`}
                size="lg"
              >
                Contact Business
              </Button>
            </div>
          </div>
        </div>

        {/* Business Deals */}
        {businessDeals.length > 0 && (
          <section>
            <h2 className="font-heading font-bold text-2xl mb-6">
              Deals from {business.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} business={business} />
              ))}
            </div>
          </section>
        )}

        {businessDeals.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-text-secondary">
              No active deals from this business right now.
            </p>
            <Button href="/deals" variant="outline" className="mt-4">
              Browse Other Deals
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
