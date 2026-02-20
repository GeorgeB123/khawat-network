import { BusinessCard } from '@/components/business';
import { businesses } from '@/lib/data';
import { categoryLabels, BusinessCategory } from '@/lib/types';

export default function BusinessesPage(): React.ReactElement {
  // Group businesses by category
  const categories = Object.keys(categoryLabels) as BusinessCategory[];

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl">
            Business Directory
          </h1>
          <p className="mt-2 text-text-secondary">
            Discover and support businesses in the Khawat Network
          </p>
        </div>

        {categories.map((category) => {
          const categoryBusinesses = businesses.filter(
            (b) => b.category === category
          );
          if (categoryBusinesses.length === 0) return null;

          return (
            <section key={category} className="mb-12">
              <h2 className="font-heading font-semibold text-xl mb-6">
                {categoryLabels[category]}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryBusinesses.map((business) => (
                  <BusinessCard key={business.id} business={business} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
