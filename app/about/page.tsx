import { Button, Card } from '@/components/ui';

export default function AboutPage(): React.ReactElement {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl">
            About Khawat Network
          </h1>
          <p className="mt-6 text-xl text-text-secondary max-w-2xl mx-auto">
            Khawat means &ldquo;sisters&rdquo; in Arabic. We&apos;re a community empowering
            multicultural professionals in New Zealand.
          </p>
        </div>

        {/* Mission */}
        <Card className="mb-8">
          <h2 className="font-heading font-bold text-2xl mb-4">Our Mission</h2>
          <p className="text-text-secondary leading-relaxed">
            Khawat Network is dedicated to creating spaces where professional growth
            is about building circles of support, sharing stories, and leading in
            ways that honour our roots. Through mentorship, creative networking,
            and storytelling events, we&apos;re cultivating a new model of success—one
            that&apos;s community-driven, culturally grounded, and legacy-focused.
          </p>
        </Card>

        {/* This Platform */}
        <Card className="mb-8">
          <h2 className="font-heading font-bold text-2xl mb-4">
            About This Platform
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            The Khawat Business Deals Platform connects businesses within our
            network, enabling members to share exclusive offers and discover
            services from fellow community members.
          </p>
          <p className="text-text-secondary leading-relaxed">
            When you support a Khawat business, you&apos;re not just making a
            transaction—you&apos;re strengthening our community and helping each
            other thrive.
          </p>
        </Card>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-2">Community</h3>
            <p className="text-text-secondary text-sm">
              We grow stronger together. Every connection strengthens our network.
            </p>
          </Card>
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-2">Support</h3>
            <p className="text-text-secondary text-sm">
              Shopping local and supporting each other builds lasting prosperity.
            </p>
          </Card>
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-2">Empowerment</h3>
            <p className="text-text-secondary text-sm">
              When one of us succeeds, we all rise. Your success is our success.
            </p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="font-heading font-bold text-2xl mb-4">
            Ready to Explore?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/deals" size="lg">
              Browse Deals
            </Button>
            <Button href="/businesses" size="lg" variant="outline">
              View Businesses
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
