import Image from 'next/image';
import { Button, Badge } from '@/components/ui';
import { DealsCarousel } from '@/components/deals';
import { getFeaturedDeals, getBusinessForDeal, businesses } from '@/lib/data';

// Decorative hand-drawn arrow SVG
function HandDrawnArrow(): React.ReactElement {
  return (
    <svg
      width="80"
      height="100"
      viewBox="0 0 111 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute hidden lg:block"
      style={{ left: '18%', top: '280px', transform: 'rotate(24deg) scaleY(-1)' }}
    >
      <path
        d="M79.5 2C79.5 2 95 25 85 55C75 85 45 95 25 90C5 85 2 65 15 50C28 35 55 40 70 60C85 80 80 110 60 125"
        stroke="#A5A0FF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M50 115L60 125L70 115"
        stroke="#A5A0FF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 130L60 138"
        stroke="#A5A0FF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Decorative hand-drawn heart SVG
function HandDrawnHeart(): React.ReactElement {
  return (
    <svg
      width="60"
      height="50"
      viewBox="0 0 92 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute hidden lg:block"
      style={{ right: '20%', top: '320px', transform: 'rotate(48deg) scaleY(-1)' }}
    >
      <path
        d="M46 70C46 70 5 45 5 22C5 10 15 2 27 2C35 2 42 7 46 14C50 7 57 2 65 2C77 2 87 10 87 22C87 45 46 70 46 70Z"
        stroke="#FFB0D9"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroSection(): React.ReactElement {
  return (
    <section className="bg-white relative overflow-hidden min-h-[700px] md:min-h-[900px] lg:min-h-[1000px]">
      {/* Hero Content */}
      <div className="relative z-10 pt-16 md:pt-24 lg:pt-28 px-6 md:px-8">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-8 md:gap-10">
          {/* Text Content */}
          <div className="flex flex-col items-center justify-center gap-4 md:gap-6">
            {/* Badge */}
            <div className="bg-[#f5b8e3] rounded-full px-4 py-1">
              <span className="font-medium text-sm text-text-title tracking-[-0.28px] leading-5">
                Empowering multicultural professionals
              </span>
            </div>

            {/* Main Heading - responsive */}
            <h1 className="font-heading font-semibold text-text-title text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl">
              Together, we build a brighter future
            </h1>

            {/* Subtitle */}
            <p className="font-medium text-text-body text-center text-sm md:text-base leading-6 tracking-tight max-w-sm md:max-w-md">
              Support your sisters in business. Discover exclusive deals from the Khawat Network.
            </p>
          </div>

          {/* CTA Button */}
          <Button href="/deals" withArrow>
            Browse Deals
          </Button>
        </div>
      </div>

      {/* Decorative Illustrations - desktop only */}
      <HandDrawnArrow />
      <HandDrawnHeart />

      {/* Hero Image Cards Container */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[320px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[1000px] h-[300px] sm:h-[350px] md:h-[420px] lg:h-[500px]">
        {/* Left Card - hidden on mobile, rotated -15deg */}
        <div
          className="absolute rounded-2xl md:rounded-3xl overflow-hidden block"
          style={{
            width: 'clamp(160px, 25vw, 280px)',
            height: 'clamp(220px, 35vw, 400px)',
            left: '0',
            bottom: '0',
            transform: 'rotate(-15deg)',
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=600&fit=crop"
            alt="Professional woman"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Card - hidden on mobile, rotated +15deg */}
        <div
          className="absolute rounded-2xl md:rounded-3xl overflow-hidden block"
          style={{
            width: 'clamp(160px, 25vw, 280px)',
            height: 'clamp(220px, 35vw, 400px)',
            right: '0',
            bottom: '40px',
            transform: 'rotate(15deg)',
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=600&fit=crop"
            alt="Woman entrepreneur"
            fill
            className="object-cover"
          />
        </div>

        {/* Center Card - with testimonial overlay */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-2xl md:rounded-3xl overflow-hidden w-[240px] sm:w-[220px] md:w-[260px] lg:w-[280px] h-[320px] sm:h-[300px] md:h-[380px] lg:h-[420px] bottom-0 sm:bottom-5"
          style={{
            boxShadow:
              '0px 15px 34px 0px rgba(0,0,0,0.25), 0px 61px 61px 0px rgba(0,0,0,0.22), 0px 137px 82px 0px rgba(0,0,0,0.13)',
            zIndex: 10,
          }}
        >
          {/* Background Image */}
          <Image
            src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=400&h=600&fit=crop"
            alt="Community member"
            fill
            className="object-cover"
            style={{ objectPosition: 'center top' }}
          />

          {/* Testimonial Card Overlay */}
          <div className="absolute backdrop-blur-[10px] border border-white/25 rounded-xl md:rounded-2xl flex flex-col gap-3 md:gap-4 left-3 right-3 md:left-4 md:right-4 bottom-3 md:bottom-4 pt-8 md:pt-10 pb-3 md:pb-4 px-3 md:px-4"
            style={{ backgroundColor: 'rgba(19, 19, 19, 0.24)' }}
          >
            {/* Avatar - positioned at top of card */}
            <div className="absolute rounded-full overflow-hidden border-2 border-white w-8 h-8 md:w-10 md:h-10 left-3 md:left-4 -top-4 md:-top-5">
              <Image
                src="https://i.pravatar.cc/56?img=5"
                alt="Sarah Ahmed"
                width={56}
                height={56}
                className="object-cover"
              />
            </div>

            {/* Quote */}
            <p className="font-medium text-white text-xs md:text-sm leading-4 md:leading-5">
              &quot;The Khawat Network transformed my business and connected me with amazing people.&quot;
            </p>

            {/* Name */}
            <p className="font-medium text-white text-xs md:text-sm">
              Sarah Ahmed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection(): React.ReactElement {
  const stats = [
    { value: '50', label: 'Member businesses' },
    { value: '12', label: 'Categories' },
    { value: '100', label: 'Active deals' },
  ];

  return (
    <section className="bg-white px-4 md:px-6">
      <div className="bg-bg-soft-purple rounded-2xl md:rounded-3xl py-8 md:py-12 px-4 md:px-10">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex items-start justify-center gap-1">
                <span className="font-heading font-semibold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-text-title tracking-tight leading-tight">
                  {stat.value}
                </span>
                <span className="font-semibold text-xl sm:text-3xl md:text-5xl text-white">+</span>
              </div>
              <p className="text-text-body text-xs sm:text-sm md:text-base mt-1 md:mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection(): React.ReactElement {
  return (
    <section className="bg-white py-12 md:py-24 px-4 md:px-8 lg:px-32">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-24 items-center">
        <div className="flex-1 flex flex-col gap-6 md:gap-8">
          <div className="flex flex-col items-start gap-3">
            <Badge variant="green">About us</Badge>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-title leading-tight tracking-tight">
              One community, many opportunities
            </h2>
          </div>
          <div className="flex flex-col items-start gap-6 md:gap-10">
            <p className="text-text-body text-sm md:text-base leading-6 tracking-tight">
              Khawat (&quot;sisters&quot; in Arabic) is a New Zealand-based community empowering multicultural professionals.
              We connect businesses, celebrate achievements, and create opportunities for growth within our network.
            </p>
            <Button href="/about" withArrow>
              Our story
            </Button>
          </div>
        </div>
        <div className="flex-1 relative h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] w-full rounded-2xl md:rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
            alt="Women collaborating in business"
            fill
            className="object-cover rounded-2xl md:rounded-3xl"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-text-title rounded-full p-3 md:p-4 hover:bg-text-body transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImpactSection(): React.ReactElement {
  const impacts = [
    {
      icon: (
        <svg className="w-7 h-7 md:w-9 md:h-9" fill="#131313" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
      bgColor: 'bg-bg-green-accent',
      title: 'Community First',
      description: 'Supporting member-owned businesses with exclusive visibility and networking opportunities',
    },
    {
      icon: (
        <svg className="w-7 h-7 md:w-9 md:h-9" fill="#131313" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" />
        </svg>
      ),
      bgColor: 'bg-bg-soft-pink',
      title: 'Business profiles',
      description: 'Showcase your services with dedicated business profiles visible to the entire community',
    },
    {
      icon: (
        <svg className="w-7 h-7 md:w-9 md:h-9" fill="#131313" viewBox="0 0 24 24">
          <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
        </svg>
      ),
      bgColor: 'bg-bg-soft-cyan',
      title: 'Exclusive deals',
      description: 'Post special offers and discounts exclusively for Khawat Network members',
    },
    {
      icon: (
        <svg className="w-7 h-7 md:w-9 md:h-9" fill="#131313" viewBox="0 0 24 24">
          <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
        </svg>
      ),
      bgColor: 'bg-bg-soft-orange',
      title: 'Networking events',
      description: 'Connect at community events, workshops, and business mixers throughout New Zealand',
    },
  ];

  return (
    <section className="bg-white px-4 md:px-6 py-4 md:py-6">
      <div className="bg-bg-soft-purple rounded-2xl md:rounded-3xl py-12 md:py-20 px-4 md:px-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-10 md:gap-16">
          <div className="text-center flex flex-col gap-3 items-center px-2">
            <Badge variant="white">How it works</Badge>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-text-title leading-tight tracking-tight">
              How we support you
            </h2>
            <p className="text-text-body text-sm md:text-base max-w-xl leading-6 tracking-tight">
              From business profiles to exclusive deals, we provide the tools and community
              you need to grow your business
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-3xl">
            {impacts.map((impact, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col items-center gap-5 md:gap-8"
              >
                <div className={`${impact.bgColor} rounded-full p-3 md:p-4 border-4 border-white/20`}>
                  {impact.icon}
                </div>
                <div className="text-center flex flex-col gap-2">
                  <h3 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight">
                    {impact.title}
                  </h3>
                  <p className="text-text-body text-sm md:text-base leading-6">{impact.description}</p>
                </div>
              </div>
            ))}
          </div>

          <Button href="/businesses" withArrow>
            View Businesses
          </Button>
        </div>
      </div>
    </section>
  );
}

function FeaturedDealsSection(): React.ReactElement {
  const featuredDeals = getFeaturedDeals().slice(0, 4);

  // Prepare data for the client component
  const carouselItems = featuredDeals
    .map((deal) => {
      const business = getBusinessForDeal(deal);
      if (!business) return null;
      return {
        id: deal.id,
        title: deal.title,
        description: deal.description,
        businessName: business.name,
        businessImage: business.image,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="bg-white py-12 md:py-24 overflow-hidden">
      {/* Header with constrained width */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-32">
        <div className="flex flex-col items-start gap-3 md:gap-4">
          <Badge variant="orange">Featured Deals</Badge>
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-text-title leading-tight tracking-tight">
            Exclusive member offers
          </h2>
        </div>
      </div>

      {/* Carousel with working arrows */}
      <div className="mt-10 md:mt-16">
        <DealsCarousel items={carouselItems} />
      </div>
    </section>
  );
}

function TestimonialsSection(): React.ReactElement {
  return (
    <section className="bg-white px-4 md:px-6 py-4 md:py-6">
      <div className="bg-bg-soft-blue rounded-2xl md:rounded-3xl py-12 md:py-24 px-4 md:px-8 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
          <div className="flex-1 flex flex-col gap-8 md:gap-12">
            <div className="flex flex-col items-start gap-3 text-center lg:text-left">
              <Badge variant="white">Testimonials</Badge>
              <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-title leading-tight tracking-tight max-w-md">
                What our members say?
              </h2>
              <p className="text-text-body text-sm md:text-base leading-6 tracking-tight">
                Join a thriving community of professionals who support and uplift each other
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                <Image
                  src="https://i.pravatar.cc/48?img=1"
                  alt="Member"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white w-8 h-8 md:w-12 md:h-12"
                />
                <Image
                  src="https://i.pravatar.cc/48?img=2"
                  alt="Member"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white w-8 h-8 md:w-12 md:h-12"
                />
                <Image
                  src="https://i.pravatar.cc/48?img=3"
                  alt="Member"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white w-8 h-8 md:w-12 md:h-12"
                />
              </div>
              <p className="text-text-body text-sm md:text-base">+500 Members</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-0 -mb-6 md:-mb-12 w-full">
            <div className="h-56 sm:h-64 md:h-80 relative rounded-2xl md:rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop"
                alt="Fatima Hassan"
                fill
                className="object-cover"
              />
            </div>
            <div className="backdrop-blur-sm bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 -mt-8 md:-mt-12 relative z-10 mx-2 md:mx-4">
              <svg className="w-8 h-8 md:w-12 md:h-12 text-accent-pink mb-3 md:mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
              </svg>
              <p className="font-heading font-semibold text-base sm:text-lg md:text-xl text-text-title leading-6 md:leading-8 tracking-tight">
                &quot;The Khawat Network has been instrumental in growing my business.
                The community support is unmatched!&quot;
              </p>
              <p className="text-text-body text-sm md:text-base mt-3 md:mt-4">Fatima Hassan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessSpotlightSection(): React.ReactElement {
  const spotlightBusinesses = businesses.slice(0, 3);

  return (
    <section className="bg-white py-12 md:py-24 px-4 md:px-8 lg:px-32">
      <div className="max-w-7xl mx-auto flex flex-col gap-10 md:gap-16 lg:gap-24">
        <div className="flex flex-col items-start lg:flex-row gap-6 md:gap-10 lg:gap-16 lg:items-end justify-between">
          <div className="flex-1 flex flex-col items-start gap-3">
            <Badge variant="green">Business Spotlight</Badge>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-text-title leading-tight tracking-tight">
              Our featured businesses
            </h2>
            <p className="text-text-body text-sm md:text-base max-w-3xl leading-6 tracking-tight">
              Discover talented professionals and businesses in our community
            </p>
          </div>
          <Button href="/businesses" size="md">
            View All
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          <div className="flex-1 flex flex-col gap-4 md:gap-6">
            <div className="h-56 sm:h-72 md:h-96 relative rounded-2xl md:rounded-3xl overflow-hidden">
              <Image
                src={spotlightBusinesses[0]?.image || 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=600&h=500&fit=crop'}
                alt={spotlightBusinesses[0]?.name || 'Featured business'}
                fill
                className="object-cover"
              />
            </div>
            <div className="px-1 md:px-2 flex flex-col gap-4 md:gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight">
                  {spotlightBusinesses[0]?.name || 'Featured Business'}
                </h3>
                <p className="text-text-body text-sm md:text-base leading-6">
                  {spotlightBusinesses[0]?.description || 'A wonderful community business'}
                </p>
              </div>
              <a href={`/businesses/${spotlightBusinesses[0]?.id}`} className="font-semibold text-sm md:text-base text-text-title underline">
                View Profile
              </a>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-6">
            {spotlightBusinesses.slice(1, 3).map((business) => (
              <div key={business.id} className="flex-1 flex flex-col gap-4 md:gap-6">
                <div className="h-48 sm:h-56 md:h-64 relative rounded-2xl md:rounded-3xl overflow-hidden">
                  <Image
                    src={business.image}
                    alt={business.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-1 md:px-2 flex flex-col gap-4 md:gap-6">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-heading font-semibold text-lg md:text-2xl text-text-title tracking-tight">
                      {business.name}
                    </h3>
                    <p className="text-text-body text-sm md:text-base leading-6 line-clamp-2">
                      {business.description}
                    </p>
                  </div>
                  <a href={`/businesses/${business.id}`} className="font-semibold text-sm md:text-base text-text-title underline">
                    View Profile
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection(): React.ReactElement {
  return (
    <section className="bg-black relative overflow-hidden min-h-[400px] sm:min-h-[500px] md:min-h-[600px]">
      <Image
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&h=800&fit=crop"
        alt="Women networking"
        fill
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-6 md:gap-10 max-w-2xl px-4 md:px-6">
          <div className="flex flex-col items-center gap-4 md:gap-6">
            <Badge variant="pink">Join the community</Badge>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-white leading-tight tracking-tight">
              Ready to grow together?
            </h2>
            <p className="text-white text-sm md:text-base leading-6 tracking-tight">
              Join the Khawat Network and connect with a community that supports your business journey.
            </p>
          </div>
          <Button href="/about" variant="white" withArrow>
            Get Started
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function HomePage(): React.ReactElement {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ImpactSection />
      <FeaturedDealsSection />
      <TestimonialsSection />
      <BusinessSpotlightSection />
      <CTASection />
    </div>
  );
}
