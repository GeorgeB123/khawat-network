'use client';

import { useState, useMemo } from 'react';
import { EventCard } from '@/components/events';
import { events, getBusinessForEvent, getBusinessById } from '@/lib/data';
import { Badge } from '@/components/ui';
import { categoryLabels, BusinessCategory } from '@/lib/types';

type SortOption = 'date-asc' | 'date-desc' | 'price-asc' | 'price-desc';
type PriceFilter = 'all' | 'free' | 'paid';

export default function EventsPage(): React.ReactElement {
  const [sortBy, setSortBy] = useState<SortOption>('date-asc');
  const [categoryFilter, setCategoryFilter] = useState<BusinessCategory | 'all'>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');

  // Get unique categories from events
  const eventCategories = useMemo(() => {
    const categories = new Set<BusinessCategory>();
    events.forEach((event) => {
      const business = getBusinessById(event.businessId);
      if (business) {
        categories.add(business.category);
      }
    });
    return Array.from(categories);
  }, []);

  // Filter and sort events
  const filteredEvents = useMemo(() => {
    let result = [...events];

    // Filter by category
    if (categoryFilter !== 'all') {
      result = result.filter((event) => {
        const business = getBusinessById(event.businessId);
        return business?.category === categoryFilter;
      });
    }

    // Filter by price
    if (priceFilter === 'free') {
      result = result.filter((event) => event.isFree);
    } else if (priceFilter === 'paid') {
      result = result.filter((event) => !event.isFree);
    }

    // Sort
    switch (sortBy) {
      case 'date-asc':
        result.sort((a, b) => a.date.localeCompare(b.date));
        break;
      case 'date-desc':
        result.sort((a, b) => b.date.localeCompare(a.date));
        break;
      case 'price-asc':
        result.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
    }

    return result;
  }, [sortBy, categoryFilter, priceFilter]);

  const clearFilters = () => {
    setSortBy('date-asc');
    setCategoryFilter('all');
    setPriceFilter('all');
  };

  const hasActiveFilters = categoryFilter !== 'all' || priceFilter !== 'all' || sortBy !== 'date-asc';

  return (
    <div className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col items-start gap-3 mb-8 md:mb-12">
          <div className="flex items-start">
            <Badge variant="purple">What&apos;s On</Badge>
          </div>
          <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-title tracking-tight">
            Upcoming Events
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 tracking-tight max-w-2xl">
            Workshops, networking sessions, and community events hosted by Khawat Network members. Connect, learn, and grow together.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 md:mb-12">
          {/* Sort */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-body uppercase tracking-wide">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2.5 rounded-xl border border-border bg-white text-text-title text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all min-w-[160px]"
            >
              <option value="date-asc">Date (Soonest)</option>
              <option value="date-desc">Date (Latest)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-body uppercase tracking-wide">
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as BusinessCategory | 'all')}
              className="px-4 py-2.5 rounded-xl border border-border bg-white text-text-title text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all min-w-[180px]"
            >
              <option value="all">All Categories</option>
              {eventCategories.map((category) => (
                <option key={category} value={category}>
                  {categoryLabels[category]}
                </option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-body uppercase tracking-wide">
              Price
            </label>
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className="px-4 py-2.5 rounded-xl border border-border bg-white text-text-title text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all min-w-[140px]"
            >
              <option value="all">All Prices</option>
              <option value="free">Free Only</option>
              <option value="paid">Paid Only</option>
            </select>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="px-4 py-2.5 text-sm font-medium text-accent-pink hover:text-text-title transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-text-body text-sm">
            Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            {hasActiveFilters && ' (filtered)'}
          </p>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredEvents.map((event) => {
              const business = getBusinessForEvent(event);
              if (!business) return null;
              return <EventCard key={event.id} event={event} business={business} />;
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-bg-soft-purple rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-text-body" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-text-title text-lg mb-2">No events found</h3>
            <p className="text-text-body text-sm mb-4">
              Try adjusting your filters to find more events.
            </p>
            <button
              onClick={clearFilters}
              className="text-accent-pink font-medium text-sm hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
