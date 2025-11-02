import React from 'react';
import { ChevronDown } from 'lucide-react';

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  disabled = false,
  loading = false,
  className = '',
}) => {
  return (
    <div className={`relative ${className}`}>
    <select
      value={value}
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
      disabled={disabled || loading}
      aria-label={placeholder}
      title={placeholder}
      className={`
        w-full px-4 py-2 pr-10 bg-gray-800 border border-gray-700 
        rounded-lg text-white appearance-none
        focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20
        transition-all duration-200
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${loading ? 'animate-pulse' : ''}
      `}
    >
      <option value="" disabled>
        {loading ? 'Loading...' : placeholder}
      </option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>

    {/* Custom Arrow */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${
            loading ? 'animate-bounce' : ''
          }`}
        />
      </div>

      {/* Optional: Loading Spinner Overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800/50 rounded-lg">
          <div className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
};