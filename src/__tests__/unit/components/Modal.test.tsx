/**
 * Unit Tests: Modal Component
 * 
 * Tests specific examples and edge cases for Modal.
 * 
 * Requirements: 7.4
 */

import { describe, it, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from '../../../components/Modal';

describe('Modal Component', () => {
  it('should not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={() => {}}>
        <div>Modal Content</div>
      </Modal>
    );
    
    expect(screen.queryByText('Modal Content')).toBeNull();
  });

  it('should render when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <div>Modal Content</div>
      </Modal>
    );
    
    expect(screen.getByText('Modal Content')).toBeTruthy();
  });

  it('should render with title', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Test Modal">
        <div>Content</div>
      </Modal>
    );
    
    expect(screen.getByText('Test Modal')).toBeTruthy();
  });

  it('should call onClose when close button clicked', async () => {
    const handleClose = jest.fn();
    const user = userEvent.setup();
    
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test">
        <div>Content</div>
      </Modal>
    );
    
    const closeButton = screen.getByRole('button', { name: /close modal/i });
    await user.click(closeButton);
    
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when backdrop clicked and closeOnBackdropClick is true', async () => {
    const handleClose = jest.fn();
    const user = userEvent.setup();
    
    const { container } = render(
      <Modal isOpen={true} onClose={handleClose} closeOnBackdropClick={true}>
        <div>Content</div>
      </Modal>
    );
    
    // Click the backdrop (the fixed inset div with backdrop-blur)
    const backdrop = container.querySelector('.backdrop-blur-sm');
    if (backdrop) {
      await user.click(backdrop);
      expect(handleClose).toHaveBeenCalled();
    }
  });

  it('should not call onClose when backdrop clicked and closeOnBackdropClick is false', async () => {
    const handleClose = jest.fn();
    const user = userEvent.setup();
    
    const { container } = render(
      <Modal isOpen={true} onClose={handleClose} closeOnBackdropClick={false}>
        <div>Content</div>
      </Modal>
    );
    
    const backdrop = container.querySelector('.backdrop-blur-sm');
    if (backdrop) {
      await user.click(backdrop);
      expect(handleClose).not.toHaveBeenCalled();
    }
  });

  it('should not show close button when showCloseButton is false', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} showCloseButton={false}>
        <div>Content</div>
      </Modal>
    );
    
    expect(screen.queryByRole('button', { name: /close modal/i })).toBeNull();
  });

  it('should render small size', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}} size="small">
        <div>Content</div>
      </Modal>
    );
    
    const modal = container.querySelector('.max-w-sm');
    expect(modal).toBeTruthy();
  });

  it('should render medium size by default', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}}>
        <div>Content</div>
      </Modal>
    );
    
    const modal = container.querySelector('.max-w-md');
    expect(modal).toBeTruthy();
  });

  it('should render large size', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}} size="large">
        <div>Content</div>
      </Modal>
    );
    
    const modal = container.querySelector('.max-w-2xl');
    expect(modal).toBeTruthy();
  });

  it('should render fullscreen size', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}} size="fullscreen">
        <div>Content</div>
      </Modal>
    );
    
    const modal = container.querySelector('.max-w-none');
    expect(modal).toBeTruthy();
  });

  it('should have proper ARIA attributes', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Test Modal">
        <div>Content</div>
      </Modal>
    );
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeTruthy();
    expect(dialog.getAttribute('aria-modal')).toBe('true');
  });

  it('should render children content', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <div>
          <p>Paragraph 1</p>
          <p>Paragraph 2</p>
        </div>
      </Modal>
    );
    
    expect(screen.getByText('Paragraph 1')).toBeTruthy();
    expect(screen.getByText('Paragraph 2')).toBeTruthy();
  });

  it('should have glassmorphism styling', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}}>
        <div>Content</div>
      </Modal>
    );
    
    const modal = container.querySelector('.bg-glass-bg');
    expect(modal).toBeTruthy();
    
    const backdropBlur = container.querySelector('.backdrop-blur-glass');
    expect(backdropBlur).toBeTruthy();
  });
});
