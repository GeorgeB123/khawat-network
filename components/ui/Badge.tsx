interface BadgeProps {
  children: React.ReactNode;
  variant?: 'pink' | 'green' | 'white' | 'orange' | 'blue' | 'purple';
  className?: string;
}

export function Badge({
  children,
  variant = 'pink',
  className = '',
}: BadgeProps): React.ReactElement {
  const baseStyles =
    'inline-flex items-center justify-center font-medium text-sm leading-5 tracking-tight rounded-full px-4 py-1';

  const variants = {
    pink: 'bg-accent-pink-light text-text-title',
    green: 'bg-bg-soft-green text-[#09304c]',
    white: 'bg-white text-[#09304c]',
    orange: 'bg-accent-orange text-[#09304c]',
    blue: 'bg-bg-soft-blue text-[#09304c]',
    purple: 'bg-bg-soft-purple text-[#09304c]',
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  return <span className={styles}>{children}</span>;
}
