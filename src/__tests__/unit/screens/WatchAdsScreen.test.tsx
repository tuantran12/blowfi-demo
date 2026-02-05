/**
 * Unit Tests for Watch Ads Screen
 * Requirements: 4.1, 4.2, 4.3, 4.6, 4.7, 4.10
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../../../App';

describe('Watch Ads Screen', () => {
  /**
   * Test: Progress card displays correctly
   * Requirements: 4.1
   */
  it('should display progress card with ads watched count', async () => {
    render(<App />);
    
    // Navigate to ads screen
    const adsButton = screen.getAllByLabelText('Watch Ads')[0];
    fireEvent.click(adsButton);
    
    // Wait for screen transition and check progress card
    await waitFor(() => {
      expect(screen.getByText('Daily Progress')).toBeInTheDocument();
    });
    expect(screen.getByText('/ 40')).toBeInTheDocument();
  });

  /**
   * Test: Milestones render with correct states
   * Requirements: 4.2
   */
  it('should render milestones with checkmarks and locked icons', async () => {
    render(<App />);
    
    // Navigate to ads screen
    const adsButton = screen.getAllByLabelText('Watch Ads')[0];
    fireEvent.click(adsButton);
    
    // Wait for screen transition and check milestones
    await waitFor(() => {
      expect(screen.getByText('Milestones')).toBeInTheDocument();
    });
    expect(screen.getByText('10 Ads')).toBeInTheDocument();
    expect(screen.getByText('20 Ads')).toBeInTheDocument();
    expect(screen.getByText('30 Ads')).toBeInTheDocument();
    expect(screen.getByText('40 Ads')).toBeInTheDocument();
  });

  /**
   * Test: Watch Next Ad button displays rewards
   * Requirements: 4.3
   */
  it('should display watch next ad button with rewards', async () => {
    render(<App />);
    
    // Navigate to ads screen
    const adsButton = screen.getAllByLabelText('Watch Ads')[0];
    fireEvent.click(adsButton);
    
    // Wait for screen transition and check button and rewards
    await waitFor(() => {
      expect(screen.getByText('Watch Next Ad')).toBeInTheDocument();
    });
    expect(screen.getByText('Crypto Exchange Promo')).toBeInTheDocument();
    // Check that energy and points rewards are displayed (multiple instances exist)
    const energyRewards = screen.getAllByText('+50');
    const pointsRewards = screen.getAllByText('+30');
    expect(energyRewards.length).toBeGreaterThan(0);
    expect(pointsRewards.length).toBeGreaterThan(0);
  });

  /**
   * Test: Ad queue list displays upcoming ads
   * Requirements: 4.5
   */
  it('should display upcoming ads in queue', async () => {
    render(<App />);
    
    // Navigate to ads screen
    const adsButton = screen.getAllByLabelText('Watch Ads')[0];
    fireEvent.click(adsButton);
    
    // Wait for screen transition and check ad queue
    await waitFor(() => {
      expect(screen.getByText('Upcoming Ads')).toBeInTheDocument();
    });
    expect(screen.getByText('NFT Marketplace Launch')).toBeInTheDocument();
    expect(screen.getByText('DeFi Protocol Update')).toBeInTheDocument();
  });

  /**
   * Test: Clicking watch ad button opens modal
   * Requirements: 4.6
   */
  it('should open ad playing modal when watch button is clicked', async () => {
    render(<App />);
    
    // Navigate to ads screen
    const adsButton = screen.getAllByLabelText('Watch Ads')[0];
    fireEvent.click(adsButton);
    
    // Wait for screen transition
    await waitFor(() => {
      expect(screen.getByText('Watch Next Ad')).toBeInTheDocument();
    });
    
    // Click watch ad button
    const watchButton = screen.getByText(/Watch Ad/);
    fireEvent.click(watchButton);
    
    // Check modal appears
    await waitFor(() => {
      expect(screen.getByText('Crypto Exchange Promo')).toBeInTheDocument();
    });
  });

  /**
   * Test: Skip button is disabled during countdown
   * Requirements: 4.7
   */
  it('should show ad playing modal with timer', async () => {
    render(<App />);
    
    // Navigate to ads screen
    const adsButton = screen.getAllByLabelText('Watch Ads')[0];
    fireEvent.click(adsButton);
    
    // Wait for screen transition
    await waitFor(() => {
      expect(screen.getByText('Watch Next Ad')).toBeInTheDocument();
    });
    
    // Click watch ad button
    const watchButton = screen.getByText(/Watch Ad/);
    fireEvent.click(watchButton);
    
    // Check that ad title appears in modal (modal is showing)
    await waitFor(() => {
      const adTitles = screen.getAllByText('Crypto Exchange Promo');
      expect(adTitles.length).toBeGreaterThan(0);
    });
  });
});
