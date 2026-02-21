interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className = '',
  ...props
}: InputProps): React.ReactElement {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-text-title tracking-tight"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={`w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
