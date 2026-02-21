import Image from 'next/image';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role?: string;
  image: string;
  variant?: 'default' | 'overlay';
}

export function TestimonialCard({
  quote,
  name,
  role,
  image,
  variant = 'default',
}: TestimonialCardProps): React.ReactElement {
  if (variant === 'overlay') {
    return (
      <div className="flex flex-col items-start justify-end pb-12">
        {/* Image */}
        <div className="h-64 sm:h-80 md:h-96 w-full relative rounded-2xl md:rounded-3xl overflow-hidden mb-[-48px]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        {/* Quote Card */}
        <div className="backdrop-blur-sm bg-bg-soft-purple rounded-2xl md:rounded-3xl p-4 md:p-6 w-full relative z-10 flex flex-col gap-4 md:gap-5">
          {/* Quote Icon */}
          <svg className="w-8 h-8 md:w-12 md:h-12 text-accent-pink" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>

          <p className="font-heading font-semibold text-base sm:text-lg md:text-xl lg:text-2xl text-text-title leading-6 md:leading-8 tracking-tight">
            {quote}
          </p>

          <p className="text-text-body text-sm md:text-base">{name}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-semibold text-text-title">{name}</p>
          {role && <p className="text-text-body text-sm">{role}</p>}
        </div>
      </div>
      <p className="text-text-body text-sm md:text-base leading-6">{quote}</p>
    </div>
  );
}
