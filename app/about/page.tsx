import Image from 'next/image';
import { Button, Badge, SectionHeader, StatItem, TeamMemberCard, TestimonialCard } from '@/components/ui';

// Hero Section
function HeroSection(): React.ReactElement {
  return (
    <section className="bg-white relative overflow-hidden min-h-[700px] md:min-h-[850px] lg:min-h-[970px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative">
        {/* Hero Content */}
        <div className="relative z-10 pt-16 md:pt-24 lg:pt-28">
          <div className="max-w-xl flex flex-col items-start gap-6 md:gap-10">
            {/* Text Content */}
            <div className="flex flex-col items-start gap-4 md:gap-6">
              <div className="flex items-start">
                <Badge variant="pink">Empowering multicultural professionals</Badge>
              </div>

              <h1 className="font-heading font-semibold text-text-title text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight">
                Together we thrive
              </h1>

              <p className="text-text-body text-sm md:text-base leading-6 tracking-tight max-w-md">
                At Khawat Network, we believe in the power of community. With your support, we create change and build connections that last.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex items-start">
              <Button href="/businesses" withArrow>
                Join Network
              </Button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex gap-12 md:gap-24 mt-16 md:mt-24 lg:mt-32">
            <div className="flex flex-col items-start gap-2 md:gap-4">
              <div className="flex items-start gap-1 md:gap-2">
                <span className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl text-text-title tracking-tight">50</span>
                <span className="font-semibold text-xl sm:text-2xl md:text-3xl text-[#9ddc6b]">+</span>
              </div>
              <p className="text-text-body text-sm md:text-base">Member businesses</p>
            </div>
            <div className="flex flex-col items-start gap-2 md:gap-4">
              <div className="flex items-start gap-1 md:gap-2">
                <span className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl text-text-title tracking-tight">12</span>
                <span className="font-semibold text-xl sm:text-2xl md:text-3xl text-accent-pink">+</span>
              </div>
              <p className="text-text-body text-sm md:text-base">Categories</p>
            </div>
          </div>
        </div>

        {/* Decorative Arrow SVG - hidden on mobile */}
        <svg
          width="111"
          height="140"
          viewBox="0 0 111 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute hidden lg:block"
          style={{ left: '45%', top: '180px', transform: 'rotate(106deg) scaleY(-1)' }}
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
        </svg>

        {/* Hero Image Cards - positioned absolutely */}
        <div className="absolute right-0 lg:right-16 top-24 md:top-28 lg:top-32 hidden md:block">
          <div className="relative w-[350px] lg:w-[500px] h-[550px] lg:h-[700px]">
            {/* Top Card - rotated right */}
            <div
              className="absolute rounded-2xl md:rounded-3xl overflow-hidden w-[180px] lg:w-[280px] h-[240px] lg:h-[360px] right-4 lg:right-8 top-0"
              style={{
                transform: 'rotate(6deg)',
                boxShadow: '0px 15px 34px rgba(0,0,0,0.15)',
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop"
                alt="Professional woman"
                fill
                className="object-cover"
              />
            </div>

            {/* Bottom Card - rotated left */}
            <div
              className="absolute rounded-2xl md:rounded-3xl overflow-hidden w-[180px] lg:w-[280px] h-[240px] lg:h-[360px] right-20 lg:right-36 top-44 lg:top-56"
              style={{
                transform: 'rotate(-10deg)',
                boxShadow: '0px 15px 34px rgba(0,0,0,0.15)',
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=500&fit=crop"
                alt="Business professional"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Hero Image */}
      <div className="relative mt-8 px-4 md:hidden">
        <div className="relative h-[300px] rounded-2xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop"
            alt="Professional woman"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

// Partners/Logo Cloud Section
function PartnersSection(): React.ReactElement {
  const partners = [
    { name: 'Partner 1' },
    { name: 'Partner 2' },
    { name: 'Partner 3' },
    { name: 'Partner 4' },
    { name: 'Partner 5' },
  ];

  return (
    <section className="bg-white px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-bg-soft-purple rounded-2xl md:rounded-3xl py-10 md:py-16 lg:py-20 px-6 md:px-10">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 lg:gap-24 items-center opacity-60">
            {partners.map((partner, index) => (
              <div key={index} className="h-8 md:h-10 flex items-center">
                <span className="font-heading font-semibold text-lg md:text-xl text-text-title opacity-70">
                  Partner {index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// About Section with Video and Stats
function AboutSection(): React.ReactElement {
  return (
    <section className="bg-white py-16 md:py-24 lg:py-32 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-20 lg:gap-24 items-center">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 md:gap-10 text-center">
          <SectionHeader
            badge="About us"
            badgeVariant="green"
            title="One community, many opportunities"
            description="We don't limit our support to a single cause. Whether connecting businesses, celebrating achievements, or creating networking events, we measure success in lives empowered and communities strengthened."
            align="center"
          />

          <div className="flex items-start">
            <Button href="/businesses" withArrow>
              Our story
            </Button>
          </div>
        </div>

        {/* Video/Image Thumbnail */}
        <div className="relative w-full max-w-4xl h-[250px] sm:h-[350px] md:h-[400px] lg:h-[484px] rounded-2xl md:rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop"
            alt="Women collaborating in business"
            fill
            className="object-cover"
          />
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-text-title rounded-full p-4 md:p-5 hover:bg-text-body transition-colors">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="w-full max-w-4xl grid grid-cols-3 gap-4 md:gap-8">
          <StatItem value="50" label="Member businesses" accentColor="pink" size="lg" />
          <StatItem value="12" label="Categories" accentColor="pink" size="lg" />
          <StatItem value="100" label="Active deals" accentColor="pink" size="lg" />
        </div>
      </div>

      {/* Decorative Elements - hidden on mobile */}
      <svg
        width="180"
        height="140"
        viewBox="0 0 180 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute hidden lg:block left-24 top-80"
        style={{ transform: 'scaleY(-1)' }}
      >
        <path
          d="M10 70C10 70 40 20 90 20C140 20 170 70 170 70C170 70 140 120 90 120C40 120 10 70 10 70Z"
          stroke="#FFB0D9"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </section>
  );
}

// Team Section
function TeamSection(): React.ReactElement {
  const teamMembers = [
    {
      name: 'Sarah Ahmed',
      role: 'Founder',
      description: 'Sarah founded Khawat Network with a vision to empower multicultural professionals across New Zealand.',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=500&fit=crop',
    },
    {
      name: 'Fatima Hassan',
      role: 'Community Lead',
      description: 'Fatima leads our community initiatives, ensuring every member feels connected and supported.',
      image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400&h=500&fit=crop',
    },
    {
      name: 'Aisha Khan',
      role: 'Events Coordinator',
      description: 'Aisha organizes networking events and workshops that bring our community together.',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=500&fit=crop',
    },
    {
      name: 'Maryam Ali',
      role: 'Partnerships Manager',
      description: 'Maryam builds relationships with businesses and organizations to expand our network.',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=500&fit=crop',
    },
    {
      name: 'Noor Rahman',
      role: 'Marketing Lead',
      description: 'Noor tells our stories and amplifies the voices of our incredible community members.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop',
    },
    {
      name: 'Layla Mahmoud',
      role: 'Operations Manager',
      description: 'Layla ensures our programs run smoothly and our members have the best experience.',
      image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=500&fit=crop',
    },
  ];

  return (
    <section className="bg-white px-4 md:px-6 py-4 md:py-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-bg-soft-blue rounded-2xl md:rounded-3xl py-12 md:py-20 lg:py-24 px-4 md:px-8 lg:px-16">
          <div className="flex flex-col gap-10 md:gap-16 lg:gap-20">
            {/* Header */}
            <SectionHeader
              badge="Teams"
              badgeVariant="white"
              title="Our team"
              description="We don't just act—we deliver measurable change. Transparency, agility, and proven results define how we turn compassion into lasting impact."
              align="left"
            />

            {/* Team Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {teamMembers.map((member, index) => (
                <TeamMemberCard
                  key={index}
                  name={member.name}
                  role={member.role}
                  description={member.description}
                  image={member.image}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection(): React.ReactElement {
  return (
    <section className="bg-white px-4 md:px-6 py-8 md:py-12">
      <div className="max-w-7xl mx-auto py-12 md:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-20 items-start">
          {/* Left Content */}
          <div className="flex-1 flex flex-col items-start gap-10 md:gap-16">
            <SectionHeader
              badge="Testimonials"
              badgeVariant="green"
              title="What they say about us?"
              description="We don't just act—we deliver measurable change. Transparency, agility, and proven results define how we turn compassion into lasting impact."
              align="left"
            />

            {/* Avatar Row */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                <Image
                  src="https://i.pravatar.cc/48?img=1"
                  alt="Member"
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-white w-10 h-10 md:w-12 md:h-12"
                />
                <Image
                  src="https://i.pravatar.cc/48?img=2"
                  alt="Member"
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-white w-10 h-10 md:w-12 md:h-12"
                />
                <Image
                  src="https://i.pravatar.cc/48?img=3"
                  alt="Member"
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-white w-10 h-10 md:w-12 md:h-12"
                />
              </div>
              <p className="text-text-body text-sm md:text-base">+500 Members</p>
            </div>
          </div>

          {/* Right Content - Testimonial Card */}
          <div className="flex-1 w-full">
            <TestimonialCard
              quote="The Khawat Network transformed my business and connected me with amazing professionals. Their dedication to the community is truly inspiring!"
              name="Diana Rose"
              image="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop"
              variant="overlay"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection(): React.ReactElement {
  return (
    <section className="bg-white py-16 md:py-24 lg:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-24 items-start">
        {/* Image */}
        <div className="flex-1 relative h-[300px] sm:h-[400px] md:h-[480px] lg:h-[538px] w-full rounded-2xl md:rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=700&fit=crop"
            alt="Women networking together"
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-start gap-6 md:gap-8 lg:py-16">
          <SectionHeader
            badge="Join us"
            badgeVariant="green"
            title="Join us in making a difference"
            align="left"
          />

          <div className="flex flex-col items-start gap-6 md:gap-10">
            <p className="text-text-body text-sm md:text-base leading-6 tracking-tight">
              Your support can provide essential resources and change lives for those in our community.
              Together, we can build a stronger network that empowers everyone.
            </p>

            <div className="flex items-start">
              <Button href="/businesses" withArrow>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage(): React.ReactElement {
  return (
    <div>
      <HeroSection />
      <PartnersSection />
      <AboutSection />
      <TeamSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
