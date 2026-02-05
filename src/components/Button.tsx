/**
 * Button Component
 * 
 * Consistent interactive button with scale animation on press.
 * Ensures minimum 44px × 44px touch targets for accessibility.
 * 
 * Requirements: 7.3, 10.1, 10.8
 */

import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * Button component with scale animation on press
 * 
 * @param label - Button text
 * @param onClick - Click handler
 * @param variant - Button style variant (default: primary)
 * @param size - Button size (default: medium)
 * @param disabled - Disabled state
 * @param icon - Optional icon element
 * @param className - Optional CSS classes
 * @param ariaLabel - Optional ARIA label for accessibility
 */
const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  icon,
  className = '',
  ariaLabel,
}) => {
  // Variant styles
  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white',
    secondary: 'bg-glass-bg backdrop-blur-glass border border-glass-border text-white',
    outline: 'bg-transparent border-2 border-primary text-primary',
  };

  // Size styles - ensuring minimum 44px touch target
  const sizeStyles = {
    small: 'px-4 py-2 text-sm min-h-[44px]',
    medium: 'px-6 py-3 text-base min-h-[44px]',
    large: 'px-8 py-4 text-lg min-h-[44px]',
  };

  // Disabled styles
  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed'
    : 'cursor-pointer hover:opacity-90';

  return (
    <motion.button
      onClick={disabled ? undefined : onClick}
      whileTap={disabled ? {} : { scale: 0.95 }}
      transition={{ duration: 0.1 }}
      disabled={disabled}
      aria-label={ariaLabel || label}
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabledStyles}
        rounded-button
        font-semibold
        flex items-center justify-center gap-2
        shadow-glass
        transition-opacity
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{label}</span>
    </motion.button>
  );
};

export default Button;
