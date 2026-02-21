import { Badge } from './Badge';

interface SectionHeaderProps {
  badge?: string;
  badgeVariant?: 'pink' | 'green' | 'white' | 'orange' | 'blue';
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  badge,
  badgeVariant = 'green',
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeaderProps): React.ReactElement {
  const alignmentClasses = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-3 ${alignmentClasses} ${className}`}>
      {badge && (
        <div className="flex items-start">
          <Badge variant={badgeVariant}>{badge}</Badge>
        </div>
      )}
      <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-text-title leading-tight tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-text-body text-sm md:text-base leading-6 tracking-tight max-w-3xl">
          {description}
        </p>
      )}
    </div>
  );
}
