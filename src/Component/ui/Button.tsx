
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = '',
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled}
      className={`
        ${className}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-700'}
        transition-colors
      `.trim()}
      {...props}
    >
      {children}
    </button>
  );
};