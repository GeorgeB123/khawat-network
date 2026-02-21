interface StatItemProps {
  value: string;
  label: string;
  accentColor?: 'pink' | 'green' | 'blue';
  size?: 'sm' | 'lg';
}

export function StatItem({
  value,
  label,
  accentColor = 'pink',
  size = 'sm',
}: StatItemProps): React.ReactElement {
  const accentColors = {
    pink: 'text-accent-pink',
    green: 'text-[#9ddc6b]',
    blue: 'text-bg-soft-blue',
  };

  const sizeClasses = {
    sm: {
      value: 'text-3xl sm:text-4xl md:text-5xl',
      plus: 'text-xl sm:text-2xl md:text-3xl',
    },
    lg: {
      value: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl',
      plus: 'text-3xl sm:text-4xl md:text-5xl',
    },
  };

  return (
    <div className="flex flex-col gap-2 items-center text-center">
      <div className="flex items-start gap-1">
        <span className={`font-heading font-semibold ${sizeClasses[size].value} text-text-title tracking-tight leading-tight`}>
          {value}
        </span>
        <span className={`font-semibold ${sizeClasses[size].plus} ${accentColors[accentColor]}`}>+</span>
      </div>
      <p className="text-text-body text-sm md:text-base">{label}</p>
    </div>
  );
}
