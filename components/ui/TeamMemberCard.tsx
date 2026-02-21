import Image from 'next/image';

interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  image: string;
}

export function TeamMemberCard({
  name,
  role,
  description,
  image,
}: TeamMemberCardProps): React.ReactElement {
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

      {/* Info Card */}
      <div className="backdrop-blur-sm bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 w-full relative z-10 flex flex-col gap-3 md:gap-5">
        <div>
          <h3 className="font-heading font-semibold text-lg md:text-xl lg:text-2xl text-text-title tracking-tight">
            {name}
          </h3>
          <p className="text-accent-pink text-sm font-medium">{role}</p>
        </div>
        <p className="text-text-body text-sm md:text-base leading-6">
          {description}
        </p>
      </div>
    </div>
  );
}
