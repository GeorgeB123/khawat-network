import { BusinessCard } from '@/components/business';
import { businesses } from '@/lib/data';
import { categoryLabels, BusinessCategory } from '@/lib/types';
import { Badge } from '@/components/ui';

export default function BusinessesPage(): React.ReactElement {
  // Group businesses by category
  const categories = Object.keys(categoryLabels) as BusinessCategory[];

  return (
    <div className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col items-start gap-3 mb-12 md:mb-16">
          <div className="flex items-start">
            <Badge variant="pink">Directory</Badge>
          </div>
          <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-title tracking-tight">
            Business Directory
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 tracking-tight max-w-2xl">
            Discover and support businesses in the Khawat Network. Every purchase strengthens our community.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-16 md:gap-20">
          {categories.map((category) => {
            const categoryBusinesses = businesses.filter(
              (b) => b.category === category
            );
            if (categoryBusinesses.length === 0) return null;

            return (
              <section key={category}>
                <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-6 md:mb-8">
                  {categoryLabels[category]}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {categoryBusinesses.map((business) => (
                    <BusinessCard key={business.id} business={business} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
