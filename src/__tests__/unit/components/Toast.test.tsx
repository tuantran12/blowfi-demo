/**
 * Unit Tests: Toast Component
 * 
 * Tests specific examples and edge cases for Toast.
 * 
 * Requirements: 7.5
 */

import { describe, it, expect, jest } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Toast from '../../../components/Toast';

describe('Toast Component', () => {
  it('should not render when isVisible is false', () => {
    render(
      <Toast
        message="Test message"
        isVisible={false}
        onDismiss={() => {}}
      />
    );
    
    expect(screen.queryByText('Test message')).toBeNull();
  });

  it('should render when isVisible is true', () => {
    render(
      <Toast
        message="Test message"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    expect(screen.getByText('Test message')).toBeTruthy();
  });

  it('should render success type with correct icon', () => {
    const { container } = render(
      <Toast
        message="Success!"
        type="success"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    expect(screen.getByText('Success!')).toBeTruthy();
    // Success type should have green styling
    const toast = container.querySelector('.bg-green-500\\/20');
    expect(toast).toBeTruthy();
  });

  it('should render error type with correct icon', () => {
    const { container } = render(
      <Toast
        message="Error occurred"
        type="error"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    expect(screen.getByText('Error occurred')).toBeTruthy();
    // Error type should have red styling
    const toast = container.querySelector('.bg-red-500\\/20');
    expect(toast).toBeTruthy();
  });

  it('should render info type by default', () => {
    const { container } = render(
      <Toast
        message="Info message"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    expect(screen.getByText('Info message')).toBeTruthy();
    // Info type should have blue styling
    const toast = container.querySelector('.bg-blue-500\\/20');
    expect(toast).toBeTruthy();
  });

  it('should call onDismiss when close button clicked', async () => {
    const handleDismiss = jest.fn();
    const user = userEvent.setup();
    
    render(
      <Toast
        message="Test message"
        isVisible={true}
        onDismiss={handleDismiss}
      />
    );
    
    const closeButton = screen.getByRole('button', { name: /dismiss notification/i });
    await user.click(closeButton);
    
    expect(handleDismiss).toHaveBeenCalledTimes(1);
  });

  it('should auto-dismiss after duration', async () => {
    const handleDismiss = jest.fn();
    
    render(
      <Toast
        message="Auto dismiss"
        isVisible={true}
        onDismiss={handleDismiss}
        duration={100} // Short duration for testing
      />
    );
    
    // Wait for auto-dismiss
    await waitFor(
      () => {
        expect(handleDismiss).toHaveBeenCalled();
      },
      { timeout: 200 }
    );
  });

  it('should not auto-dismiss when duration is 0', async () => {
    const handleDismiss = jest.fn();
    
    render(
      <Toast
        message="No auto dismiss"
        isVisible={true}
        onDismiss={handleDismiss}
        duration={0}
      />
    );
    
    // Wait a bit to ensure it doesn't dismiss
    await new Promise((resolve) => setTimeout(resolve, 100));
    
    expect(handleDismiss).not.toHaveBeenCalled();
  });

  it('should have proper ARIA attributes', () => {
    render(
      <Toast
        message="Accessible toast"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    const alert = screen.getByRole('alert');
    expect(alert).toBeTruthy();
    expect(alert.getAttribute('aria-live')).toBe('polite');
  });

  it('should render with backdrop blur', () => {
    const { container } = render(
      <Toast
        message="Test"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    const toast = container.querySelector('.backdrop-blur-glass');
    expect(toast).toBeTruthy();
  });

  it('should be positioned at top center', () => {
    const { container } = render(
      <Toast
        message="Test"
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    const toast = container.querySelector('.fixed.top-4');
    expect(toast).toBeTruthy();
  });

  it('should handle long messages', () => {
    const longMessage = 'This is a very long message that should still be displayed correctly in the toast notification component without breaking the layout or causing any visual issues.';
    
    render(
      <Toast
        message={longMessage}
        isVisible={true}
        onDismiss={() => {}}
      />
    );
    
    expect(screen.getByText(longMessage)).toBeTruthy();
  });

  it('should clear previous timer when isVisible changes', async () => {
    const handleDismiss = jest.fn();
    
    const { rerender } = render(
      <Toast
        message="Test"
        isVisible={true}
        onDismiss={handleDismiss}
        duration={100}
      />
    );
    
    // Hide the toast before timer completes
    rerender(
      <Toast
        message="Test"
        isVisible={false}
        onDismiss={handleDismiss}
        duration={100}
      />
    );
    
    // Wait to ensure timer was cleared
    await new Promise((resolve) => setTimeout(resolve, 150));
    
    // onDismiss should not be called since toast was hidden
    expect(handleDismiss).not.toHaveBeenCalled();
  });
});
