/**
 * Unit Tests: ProgressBar Component
 * 
 * Tests specific examples and edge cases for ProgressBar.
 * 
 * Requirements: 2.6, 7.2
 */

import { describe, it, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import ProgressBar from '../../../components/ProgressBar';

describe('ProgressBar Component', () => {
  it('should render with correct percentage', () => {
    render(<ProgressBar current={50} max={100} />);
    
    // Should show the label with current/max
    expect(screen.getByText(/50 \/ 100/)).toBeTruthy();
    expect(screen.getByText(/50%/)).toBeTruthy();
  });

  it('should calculate percentage correctly', () => {
    render(<ProgressBar current={75} max={100} />);
    
    expect(screen.getByText(/75%/)).toBeTruthy();
  });

  it('should handle zero current value', () => {
    render(<ProgressBar current={0} max={100} />);
    
    expect(screen.getByText(/0 \/ 100/)).toBeTruthy();
    expect(screen.getByText(/0%/)).toBeTruthy();
  });

  it('should handle full progress (100%)', () => {
    render(<ProgressBar current={100} max={100} />);
    
    expect(screen.getByText(/100 \/ 100/)).toBeTruthy();
    expect(screen.getByText(/100%/)).toBeTruthy();
  });

  it('should cap percentage at 100% when current exceeds max', () => {
    render(<ProgressBar current={150} max={100} />);
    
    // Percentage should be capped at 100%
    expect(screen.getByText(/100%/)).toBeTruthy();
  });

  it('should handle fractional percentages', () => {
    render(<ProgressBar current={33} max={100} />);
    
    expect(screen.getByText(/33%/)).toBeTruthy();
  });

  it('should hide label when showLabel is false', () => {
    render(<ProgressBar current={50} max={100} showLabel={false} />);
    
    // Label should not be present
    expect(screen.queryByText(/50 \/ 100/)).toBeNull();
    expect(screen.queryByText(/50%/)).toBeNull();
  });

  it('should apply custom className', () => {
    const { container } = render(
      <ProgressBar current={50} max={100} className="custom-class" />
    );
    
    const wrapper = container.firstChild;
    expect(wrapper?.className).toContain('custom-class');
  });

  it('should use custom color', () => {
    const { container } = render(
      <ProgressBar current={50} max={100} color="bg-red-500" />
    );
    
    const progressFill = container.querySelector('.bg-red-500');
    expect(progressFill).toBeTruthy();
  });

  it('should use custom height', () => {
    const { container } = render(
      <ProgressBar current={50} max={100} height="h-4" />
    );
    
    const progressBar = container.querySelector('.h-4');
    expect(progressBar).toBeTruthy();
  });

  it('should handle non-standard max values', () => {
    render(<ProgressBar current={23} max={40} />);
    
    expect(screen.getByText(/23 \/ 40/)).toBeTruthy();
    // 23/40 = 57.5%
    expect(screen.getByText(/57%|58%/)).toBeTruthy();
  });

  it('should handle decimal current values', () => {
    render(<ProgressBar current={75.5} max={100} />);
    
    expect(screen.getByText(/75\.5 \/ 100/)).toBeTruthy();
  });
});
