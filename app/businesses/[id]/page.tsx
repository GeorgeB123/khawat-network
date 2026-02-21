import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge, Card } from '@/components/ui';
import { ContactButton } from '@/components/business';
import { DealCard } from '@/components/deals';
import { EventCard } from '@/components/events';
import { getBusinessById, getDealsByBusinessId, getEventsByBusinessId, businesses } from '@/lib/data';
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
  const businessEvents = getEventsByBusinessId(business.id);

  return (
    <div className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Business Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="lg:col-span-1">
            <div className="relative h-64 md:h-80 w-full rounded-2xl md:rounded-3xl overflow-hidden">
              <Image
                src={business.image}
                alt={business.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-start">
              <Badge variant="pink">
                {categoryLabels[business.category]}
              </Badge>
            </div>
            <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl text-text-title tracking-tight">
              {business.name}
            </h1>
            <p className="text-text-body text-sm md:text-base">
              Owned by {business.ownerName} · {business.location}
            </p>
            <p className="text-text-body text-base md:text-lg leading-7">
              {business.description}
            </p>

            <div className="mt-2">
              <h3 className="font-semibold text-text-title text-sm mb-3">Services</h3>
              <div className="flex flex-wrap gap-2">
                {business.services.map((service) => (
                  <span
                    key={service}
                    className="px-4 py-2 bg-bg-gray text-text-body text-sm rounded-full"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-start">
                <ContactButton business={business} />
              </div>
            </div>
          </div>
        </div>

        {/* Business Deals */}
        {businessDeals.length > 0 && (
          <section>
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-6 md:mb-8">
              Deals from {business.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {businessDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} business={business} />
              ))}
            </div>
          </section>
        )}

        {businessDeals.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-text-body">
              No active deals from this business right now.
            </p>
          </Card>
        )}

        {/* Business Events */}
        {businessEvents.length > 0 && (
          <section className="mt-12 md:mt-16">
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-6 md:mb-8">
              Upcoming Events from {business.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {businessEvents.map((event) => (
                <EventCard key={event.id} event={event} business={business} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
