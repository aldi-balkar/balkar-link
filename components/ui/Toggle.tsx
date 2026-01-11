import { InputHTMLAttributes } from 'react';

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

export default function Toggle({
  label,
  description,
  id,
  className = '',
  checked,
  ...props
}: ToggleProps) {
  const toggleId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`flex items-start ${className}`}>
      <div className="flex items-center h-6">
        <input
          type="checkbox"
          id={toggleId}
          checked={checked}
          className="sr-only peer"
          {...props}
        />
        <label
          htmlFor={toggleId}
          className="relative w-11 h-6 bg-surface-light rounded-full cursor-pointer peer-checked:bg-primary peer-focus:ring-2 peer-focus:ring-primary peer-focus:ring-offset-2 peer-focus:ring-offset-background transition-colors"
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
              checked ? 'translate-x-5' : ''
            }`}
          />
          <span className="sr-only">{label}</span>
        </label>
      </div>
      <div className="ml-3">
        <label htmlFor={toggleId} className="text-sm font-medium text-text-primary cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-sm text-text-secondary">{description}</p>
        )}
      </div>
    </div>
  );
}
