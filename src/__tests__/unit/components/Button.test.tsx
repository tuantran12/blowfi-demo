/**
 * Unit Tests: Button Component
 * 
 * Tests specific examples and edge cases for Button.
 * 
 * Requirements: 7.3, 10.1, 10.8
 */

import { describe, it, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../../../components/Button';
import { MessageSquare } from 'lucide-react';

describe('Button Component', () => {
  it('should render with label', () => {
    render(<Button label="Click Me" onClick={() => {}} />);
    
    expect(screen.getByText('Click Me')).toBeTruthy();
  });

  it('should call onClick when clicked', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    render(<Button label="Click Me" onClick={handleClick} />);
    
    const button = screen.getByRole('button');
    await user.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should not call onClick when disabled', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    render(<Button label="Click Me" onClick={handleClick} disabled={true} />);
    
    const button = screen.getByRole('button');
    await user.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('should render primary variant by default', () => {
    const { container } = render(<Button label="Primary" onClick={() => {}} />);
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('bg-gradient-to-r');
    expect(button?.className).toContain('from-primary');
  });

  it('should render secondary variant', () => {
    const { container } = render(
      <Button label="Secondary" onClick={() => {}} variant="secondary" />
    );
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('bg-glass-bg');
    expect(button?.className).toContain('backdrop-blur-glass');
  });

  it('should render outline variant', () => {
    const { container } = render(
      <Button label="Outline" onClick={() => {}} variant="outline" />
    );
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('border-2');
    expect(button?.className).toContain('border-primary');
  });

  it('should render small size', () => {
    const { container } = render(
      <Button label="Small" onClick={() => {}} size="small" />
    );
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('px-4');
    expect(button?.className).toContain('py-2');
  });

  it('should render medium size by default', () => {
    const { container } = render(<Button label="Medium" onClick={() => {}} />);
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('px-6');
    expect(button?.className).toContain('py-3');
  });

  it('should render large size', () => {
    const { container } = render(
      <Button label="Large" onClick={() => {}} size="large" />
    );
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('px-8');
    expect(button?.className).toContain('py-4');
  });

  it('should have minimum 44px height for all sizes', () => {
    const sizes: Array<'small' | 'medium' | 'large'> = ['small', 'medium', 'large'];
    
    sizes.forEach((size) => {
      const { container } = render(
        <Button label={`Button ${size}`} onClick={() => {}} size={size} />
      );
      
      const button = container.querySelector('button');
      expect(button?.className).toContain('min-h-[44px]');
    });
  });

  it('should render with icon', () => {
    const { container } = render(
      <Button
        label="With Icon"
        onClick={() => {}}
        icon={<MessageSquare data-testid="icon" />}
      />
    );
    
    expect(container.querySelector('[data-testid="icon"]')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { container } = render(
      <Button label="Custom" onClick={() => {}} className="my-custom-class" />
    );
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('my-custom-class');
  });

  it('should use aria-label when provided', () => {
    render(
      <Button label="Button" onClick={() => {}} ariaLabel="Custom ARIA Label" />
    );
    
    const button = screen.getByRole('button', { name: 'Custom ARIA Label' });
    expect(button).toBeTruthy();
  });

  it('should use label as aria-label when ariaLabel not provided', () => {
    render(<Button label="My Button" onClick={() => {}} />);
    
    const button = screen.getByRole('button', { name: 'My Button' });
    expect(button).toBeTruthy();
  });

  it('should show disabled styling when disabled', () => {
    const { container } = render(
      <Button label="Disabled" onClick={() => {}} disabled={true} />
    );
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('opacity-50');
    expect(button?.className).toContain('cursor-not-allowed');
  });

  it('should show hover styling when not disabled', () => {
    const { container } = render(<Button label="Enabled" onClick={() => {}} />);
    
    const button = container.querySelector('button');
    expect(button?.className).toContain('hover:opacity-90');
  });
});
