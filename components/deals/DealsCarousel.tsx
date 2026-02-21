'use client';

import { useRef } from 'react';
import Image from 'next/image';

interface DealWithBusiness {
  id: string;
  title: string;
  description: string;
  businessName: string;
  businessImage: string;
}

interface DealsCarouselProps {
  items: DealWithBusiness[];
}

export function DealsCarousel({ items }: DealsCarouselProps): React.ReactElement {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 520; // card width + gap
      const newScrollLeft =
        direction === 'left'
          ? scrollRef.current.scrollLeft - scrollAmount
          : scrollRef.current.scrollLeft + scrollAmount;

      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative">
      {/* Navigation Arrows */}
      <div className="absolute -top-24 md:-top-28 right-4 md:right-8 lg:right-32 flex gap-2 md:gap-4 z-10">
        <button
          onClick={() => scroll('left')}
          className="bg-bg-gray rounded-full p-3 md:p-6 hover:bg-border transition-colors"
          aria-label="Scroll left"
        >
          <svg className="w-4 h-4 md:w-6 md:h-6 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => scroll('right')}
          className="bg-bg-gray rounded-full p-3 md:p-6 hover:bg-border transition-colors"
          aria-label="Scroll right"
        >
          <svg className="w-4 h-4 md:w-6 md:h-6 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Scrolling cards */}
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        style={{
          paddingLeft: 'max(1rem, calc((100vw - 1280px) / 2 + 2rem))',
          paddingRight: '1rem',
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[500px] h-[380px] sm:h-[450px] md:h-[520px] lg:h-[570px] rounded-2xl md:rounded-3xl overflow-hidden relative group"
          >
            <Image
              src={item.businessImage}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div
              className="absolute bottom-0 left-0 right-0 p-4 md:p-6 backdrop-blur-[10px]"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.12)' }}
            >
              <h3 className="font-heading font-semibold text-lg sm:text-xl md:text-2xl text-white tracking-tight leading-6 md:leading-8">
                {item.title}
              </h3>
              <p className="text-white text-sm md:text-base mt-1 md:mt-2 leading-5 md:leading-6 line-clamp-2">{item.description}</p>
              <p className="text-white/70 text-xs md:text-sm mt-2 md:mt-3 font-medium">{item.businessName}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
