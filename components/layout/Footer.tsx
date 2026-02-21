import Link from 'next/link';
import Image from 'next/image';

export function Footer(): React.ReactElement {
  return (
    <footer className="bg-white mt-auto overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-32 py-10 md:py-20">
        <div className="flex flex-col gap-12 md:gap-24">
          {/* Top section */}
          <div className="flex flex-col lg:flex-row justify-between gap-8 md:gap-12">
            {/* Quick Links */}
            <div className="flex flex-col gap-4 md:gap-6 max-w-xl">
              <h3 className="font-semibold text-sm md:text-base text-text-title tracking-tight">
                Quick Link
              </h3>
              <div className="flex flex-wrap gap-x-8 md:gap-x-16 gap-y-1 md:gap-y-2">
                <div className="flex flex-col">
                  <Link
                    href="/"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/businesses"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    Businesses
                  </Link>
                </div>
                <div className="flex flex-col">
                  <Link
                    href="/deals"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    Deals
                  </Link>
                  <Link
                    href="/events"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    Events
                  </Link>
                  <Link
                    href="/contact"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    Contact
                  </Link>
                  <a
                    href="https://www.khawatnetwork.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 md:py-3 text-text-body text-sm md:text-base font-medium hover:text-text-title transition-colors tracking-tight"
                  >
                    Main Website
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-4 md:gap-6 w-full max-w-sm">
              <h3 className="font-semibold text-sm md:text-base text-text-title tracking-tight">
                Join our community
              </h3>
              <div className="bg-bg-gray rounded-full flex items-center justify-between pl-4 md:pl-6 pr-1.5 md:pr-2.5 py-1.5 md:py-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-text-body text-sm md:text-base font-medium tracking-tight outline-none flex-1 min-w-0"
                />
                <button className="bg-text-title text-white font-semibold text-sm md:text-base px-4 md:px-6 py-2 md:py-3 rounded-full hover:bg-text-body transition-colors tracking-tight whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Large logo */}
          <div className="relative">
            <Image
              src="/images/khawat-logo.png"
              alt="Khawat Network"
              width={400}
              height={113}
              className="h-16 sm:h-24 md:h-32 lg:h-40 w-auto"
            />

            {/* Decorative images */}
            <div className="hidden lg:block absolute -right-8 -bottom-20">
              <div className="flex gap-4">
                <div className="w-48 h-64 rounded-3xl overflow-hidden rotate-6 shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop"
                    alt="Community member"
                    width={192}
                    height={256}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="w-40 h-52 rounded-3xl overflow-hidden -rotate-12 shadow-lg -mt-8">
                  <Image
                    src="https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=250&h=350&fit=crop"
                    alt="Community member"
                    width={160}
                    height={208}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
