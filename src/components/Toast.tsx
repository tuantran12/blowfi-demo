/**
 * Toast Component
 * 
 * Temporary notification message with slide-from-top animation with bounce.
 * Auto-dismisses after specified duration.
 * 
 * Requirements: 7.5
 */

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
  onDismiss: () => void;
  isVisible: boolean;
}

/**
 * Toast component with slide-from-top animation and auto-dismiss
 * 
 * @param message - Toast message text
 * @param type - Toast type (default: info)
 * @param duration - Auto-dismiss duration in milliseconds (default: 3000ms)
 * @param onDismiss - Function to call when toast is dismissed
 * @param isVisible - Whether the toast is visible
 */
const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onDismiss,
  isVisible,
}) => {
  // Auto-dismiss timer
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onDismiss();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onDismiss]);

  // Type-specific styles and icons
  const typeConfig = {
    success: {
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/50',
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/50',
    },
    info: {
      icon: <Info className="w-5 h-5" />,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/50',
    },
  };

  const config = typeConfig[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{
            type: 'spring',
            damping: 20,
            stiffness: 300,
          }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
          role="alert"
          aria-live="polite"
        >
          <div
            className={`
              ${config.bgColor}
              ${config.borderColor}
              backdrop-blur-glass
              border
              rounded-button
              px-4 py-3
              shadow-glass
              flex items-center gap-3
            `}
          >
            {/* Icon */}
            <div className={config.color}>
              {config.icon}
            </div>

            {/* Message */}
            <p className="text-white text-small flex-1">
              {message}
            </p>

            {/* Close button */}
            <button
              onClick={onDismiss}
              className="p-1 rounded-full hover:bg-white/10 transition-colors flex-shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
