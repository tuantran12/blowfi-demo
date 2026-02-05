/**
 * ProgressBar Component
 * 
 * Visual progress indicator with animated transitions.
 * 
 * Requirements: 2.6, 7.2
 */

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  max: number;
  color?: string;
  showLabel?: boolean;
  className?: string;
  height?: string;
}

/**
 * ProgressBar component with animated width transition
 * 
 * @param current - Current progress value
 * @param max - Maximum value
 * @param color - Bar color (gradient or solid, default: gradient from primary to secondary)
 * @param showLabel - Show numeric label (default: true)
 * @param className - Optional CSS classes
 * @param height - Height of the progress bar (default: h-2)
 */
const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  max,
  color = 'bg-gradient-to-r from-primary to-secondary',
  showLabel = true,
  className = '',
  height = 'h-2',
}) => {
  // Calculate percentage, ensuring it's between 0 and 100
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  return (
    <div className={`w-full ${className}`}>
      {/* Progress bar container */}
      <div className={`w-full ${height} bg-glass-bg rounded-full overflow-hidden`}>
        {/* Animated progress fill */}
        <motion.div
          className={`${height} ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
        />
      </div>

      {/* Optional label */}
      {showLabel && (
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-400">
            {current} / {max}
          </span>
          <span className="text-xs text-gray-400">
            {percentage.toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
