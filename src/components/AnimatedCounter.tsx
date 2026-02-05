/**
 * AnimatedCounter Component
 * 
 * Smoothly animates numeric value changes using spring animation.
 * 
 * Requirements: 2.3, 7.1
 */

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
}

/**
 * AnimatedCounter component that animates number changes with spring animation
 * 
 * @param value - Target value to animate to
 * @param duration - Animation duration in milliseconds (default: 800ms)
 * @param format - Optional formatter function for the displayed value
 * @param className - Optional CSS classes
 */
const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 800,
  format = (n: number) => n.toLocaleString(),
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  // Create a spring animation for smooth transitions
  const spring = useSpring(value, {
    stiffness: 100,
    damping: 30,
    duration: duration,
  });

  // Transform the spring value to rounded integer
  const rounded = useTransform(spring, (latest) => Math.round(latest));

  // Update the spring target when value changes
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  // Update display value when rounded value changes
  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => {
      setDisplayValue(latest);
    });

    return () => unsubscribe();
  }, [rounded]);

  return (
    <motion.span
      key={value}
      initial={{ scale: 1.1, opacity: 0.8 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', duration: duration / 1000 }}
      className={className}
    >
      {format(displayValue)}
    </motion.span>
  );
};

export default AnimatedCounter;
