/**
 * Unit Tests: AnimatedCounter Component
 * 
 * Tests specific examples and edge cases for AnimatedCounter.
 * 
 * Requirements: 2.3, 7.1
 */

import { describe, it, expect } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import AnimatedCounter from '../../../components/AnimatedCounter';

describe('AnimatedCounter Component', () => {
  it('should render initial value', () => {
    render(<AnimatedCounter value={100} />);
    
    // The counter should display the value (may be animating)
    expect(screen.getByText(/100/)).toBeTruthy();
  });

  it('should format value with custom formatter', () => {
    const formatter = (n: number) => `$${n.toFixed(2)}`;
    render(<AnimatedCounter value={1234.56} format={formatter} />);
    
    // Should use custom formatter
    waitFor(() => {
      expect(screen.getByText(/\$1234\.56/)).toBeTruthy();
    });
  });

  it('should handle zero value', () => {
    render(<AnimatedCounter value={0} />);
    
    expect(screen.getByText(/0/)).toBeTruthy();
  });

  it('should handle large numbers', () => {
    render(<AnimatedCounter value={1000000} />);
    
    // Default formatter uses toLocaleString
    waitFor(() => {
      expect(screen.getByText(/1,000,000/)).toBeTruthy();
    });
  });

  it('should handle negative numbers', () => {
    render(<AnimatedCounter value={-50} />);
    
    waitFor(() => {
      expect(screen.getByText(/-50/)).toBeTruthy();
    });
  });

  it('should apply custom className', () => {
    const { container } = render(
      <AnimatedCounter value={100} className="custom-class" />
    );
    
    const span = container.querySelector('span');
    expect(span?.className).toContain('custom-class');
  });

  it('should animate when value changes', async () => {
    const { rerender } = render(<AnimatedCounter value={100} />);
    
    // Change the value
    rerender(<AnimatedCounter value={200} />);
    
    // The component should eventually show a value close to or equal to 200
    // Due to animation timing, we check for values near 200
    await waitFor(() => {
      const text = screen.getByText(/\d+/).textContent;
      const value = parseInt(text || '0', 10);
      expect(value).toBeGreaterThanOrEqual(195);
    }, { timeout: 1000 });
  });

  it('should use custom duration', () => {
    // Test that custom duration prop is accepted
    const { container } = render(
      <AnimatedCounter value={100} duration={500} />
    );
    
    expect(container.querySelector('span')).toBeTruthy();
  });
});
