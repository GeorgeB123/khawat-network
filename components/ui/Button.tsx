import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  withArrow?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

function ArrowIcon(): React.ReactElement {
  return (
    <svg
      width="12"
      height="24"
      viewBox="0 0 12 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 4L10 12L2 20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  withArrow = false,
  onClick,
  type = 'button',
}: ButtonProps): React.ReactElement {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-full transition-colors tracking-tight';

  const variants = {
    primary: 'bg-text-title text-white hover:bg-text-body',
    secondary: 'bg-bg-gray text-text-title hover:bg-border',
    outline: 'border border-border text-text-title hover:bg-surface',
    white: 'bg-white text-text-title hover:bg-bg-gray',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-6 py-2 text-base',
  };

  if (withArrow) {
    const arrowButtonStyles = `${baseStyles} ${variants[variant]} gap-6 pl-6 pr-2 py-2 ${className}`;

    const content = (
      <>
        <span className="leading-6">{children}</span>
        <span className="bg-accent-pink rounded-full w-12 h-12 flex items-center justify-center text-text-title">
          <ArrowIcon />
        </span>
      </>
    );

    if (href) {
      return (
        <Link href={href} className={arrowButtonStyles}>
          {content}
        </Link>
      );
    }

    return (
      <button className={arrowButtonStyles} onClick={onClick} type={type}>
        {content}
      </button>
    );
  }

  const styles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
