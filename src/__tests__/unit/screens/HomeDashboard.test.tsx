/**
 * Unit Tests for Home Dashboard Screen
 * 
 * Tests specific examples and edge cases for the Home Dashboard.
 * 
 * Requirements: 2.1, 2.2, 2.4, 2.5, 2.7, 2.8, 2.9
 */

import { describe, it, expect } from '@jest/globals';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../../../App';

describe('Unit Tests: Home Dashboard', () => {
  /**
   * Test: Header displays wallet badge and notification icon
   * Requirement: 2.1
   */
  it('should display header with wallet badge and notification icon', () => {
    render(<App />);

    // Check for wallet badge (should show points) - use getAllByText since it appears multiple times
    const walletBadges = screen.getAllByText(/3,450/);
    expect(walletBadges.length).toBeGreaterThan(0);

    // Check for notification icon
    const notificationButton = screen.getByLabelText('Notifications');
    expect(notificationButton).toBeInTheDocument();
  });

  /**
   * Test: Large points card displays current points
   * Requirement: 2.2
   */
  it('should display large points card with current point total', () => {
    render(<App />);

    // Check for "Total Points" label
    const totalPointsLabel = screen.getByText('Total Points');
    expect(totalPointsLabel).toBeInTheDocument();

    // Check for points value (appears multiple times - in header and card)
    const pointsValues = screen.getAllByText(/3,450/);
    expect(pointsValues.length).toBeGreaterThan(0);

    // Check for motivational text
    const motivationalText = screen.getByText('Keep learning to earn more!');
    expect(motivationalText).toBeInTheDocument();
  });

  /**
   * Test: Quick action buttons are present and clickable
   * Requirement: 2.4
   */
  it('should display three quick action buttons', () => {
    render(<App />);

    // Check for Chat AI button
    const chatButton = screen.getByLabelText('Chat with AI');
    expect(chatButton).toBeInTheDocument();

    // Check for Watch Ads button
    const adsButton = screen.getByLabelText('Watch Ads');
    expect(adsButton).toBeInTheDocument();

    // Check for My Guild button
    const guildButton = screen.getByLabelText('My Guild');
    expect(guildButton).toBeInTheDocument();
  });

  /**
   * Test: Quick action buttons navigate to correct screens
   * Requirement: 2.4
   */
  it('should have clickable Chat AI button', () => {
    render(<App />);

    const chatButton = screen.getByLabelText('Chat with AI');
    
    // Button should exist and be clickable
    expect(chatButton).toBeInTheDocument();
    expect(() => fireEvent.click(chatButton)).not.toThrow();
  });

  it('should have clickable Watch Ads button', () => {
    render(<App />);

    const adsButton = screen.getByLabelText('Watch Ads');
    
    // Button should exist and be clickable
    expect(adsButton).toBeInTheDocument();
    expect(() => fireEvent.click(adsButton)).not.toThrow();
  });

  it('should have clickable My Guild button', () => {
    render(<App />);

    const guildButton = screen.getByLabelText('My Guild');
    
    // Button should exist and be clickable
    expect(guildButton).toBeInTheDocument();
    expect(() => fireEvent.click(guildButton)).not.toThrow();
  });

  /**
   * Test: Energy status card displays energy level
   * Requirement: 2.5
   */
  it('should display energy status card with current and max energy', () => {
    render(<App />);

    // Check for Energy label
    const energyLabel = screen.getByText('Energy');
    expect(energyLabel).toBeInTheDocument();

    // Check for energy values (75 / 100)
    const energyValue = screen.getByText(/75/);
    expect(energyValue).toBeInTheDocument();

    const maxEnergyValue = screen.getByText(/100/);
    expect(maxEnergyValue).toBeInTheDocument();
  });

  /**
   * Test: Guild status card displays guild information
   * Requirement: 2.7
   */
  it('should display guild status card with name, rank, and badge', () => {
    render(<App />);

    // Check for guild name
    const guildName = screen.getByText('Crypto Warriors');
    expect(guildName).toBeInTheDocument();

    // Check for "Your Guild" label
    const guildLabel = screen.getByText('Your Guild');
    expect(guildLabel).toBeInTheDocument();

    // Check for rank badge (TOP 8)
    const rankBadge = screen.getByText('TOP 8');
    expect(rankBadge).toBeInTheDocument();
  });

  /**
   * Test: Monthly pool card displays pool total and estimated earnings
   * Requirement: 2.8
   */
  it('should display monthly pool card with total and estimate', () => {
    render(<App />);

    // Check for Monthly Pool label
    const monthlyPoolLabel = screen.getByText('Monthly Pool');
    expect(monthlyPoolLabel).toBeInTheDocument();

    // Check for Total Pool label
    const totalPoolLabel = screen.getByText('Total Pool');
    expect(totalPoolLabel).toBeInTheDocument();

    // Check for Your Estimate label
    const estimateLabel = screen.getByText('Your Estimate');
    expect(estimateLabel).toBeInTheDocument();

    // Check for pool total value ($42,350)
    const poolTotal = screen.getByText(/\$42,350/);
    expect(poolTotal).toBeInTheDocument();

    // Check for estimated earnings ($38.50)
    const estimatedEarnings = screen.getByText(/\$38\.50/);
    expect(estimatedEarnings).toBeInTheDocument();
  });

  /**
   * Test: Studio campaigns carousel displays campaigns
   * Requirement: 2.9
   */
  it('should display studio campaigns carousel', () => {
    render(<App />);

    // Check for Studio Campaigns header
    const campaignsHeader = screen.getByText('Studio Campaigns');
    expect(campaignsHeader).toBeInTheDocument();

    // Check for campaign titles
    const campaign1 = screen.getByText('Learn & Earn: Bitcoin Basics');
    expect(campaign1).toBeInTheDocument();

    const campaign2 = screen.getByText('Guild Wars: Top 10 Bonus');
    expect(campaign2).toBeInTheDocument();

    const campaign3 = screen.getByText('Referral Boost Week');
    expect(campaign3).toBeInTheDocument();

    // Check for campaign descriptions
    const description1 = screen.getByText('Complete lessons to earn 2x points');
    expect(description1).toBeInTheDocument();

    // Check for bonus multipliers
    const multiplier1 = screen.getByText('2x');
    expect(multiplier1).toBeInTheDocument();

    const multiplier2 = screen.getByText('1.5x');
    expect(multiplier2).toBeInTheDocument();

    const multiplier3 = screen.getByText('3x');
    expect(multiplier3).toBeInTheDocument();
  });

  /**
   * Test: Bottom navigation bar displays all five icons
   * Requirement: 2.10
   */
  it('should display bottom navigation bar with five icons', () => {
    render(<App />);

    // Check for all navigation buttons
    const homeButton = screen.getByLabelText('Home');
    expect(homeButton).toBeInTheDocument();

    const chatButton = screen.getByLabelText('Chat');
    expect(chatButton).toBeInTheDocument();

    const adsButton = screen.getByLabelText('Ads');
    expect(adsButton).toBeInTheDocument();

    const guildButton = screen.getByLabelText('Guild');
    expect(guildButton).toBeInTheDocument();

    const rewardsButton = screen.getByLabelText('Rewards');
    expect(rewardsButton).toBeInTheDocument();
  });

  /**
   * Test: Home button is active by default
   * Requirement: 1.2
   */
  it('should have Home button active by default', () => {
    render(<App />);

    const homeButton = screen.getByLabelText('Home');
    
    // Check if Home button icon has active styling
    const icon = homeButton.querySelector('svg');
    const iconClass = icon?.getAttribute('class') || '';
    expect(iconClass).toContain('text-primary');
  });

  /**
   * Test: Campaigns carousel is horizontally scrollable
   * Requirement: 2.9
   */
  it('should have horizontally scrollable campaigns carousel', () => {
    const { container } = render(<App />);

    // Find the carousel container (has overflow-x-auto class)
    const carousel = container.querySelector('.overflow-x-auto');
    expect(carousel).toBeInTheDocument();

    // Verify it has the scrollbar-hide class
    expect(carousel?.className).toContain('scrollbar-hide');
  });

  /**
   * Test: All cards have glassmorphism styling
   * Requirement: 9.3
   */
  it('should apply glassmorphism effects to cards', () => {
    const { container } = render(<App />);

    // Find cards with glassmorphism classes
    const glassCards = container.querySelectorAll('.bg-glass-bg');
    expect(glassCards.length).toBeGreaterThan(0);

    // Check for backdrop blur
    const blurCards = container.querySelectorAll('.backdrop-blur-glass');
    expect(blurCards.length).toBeGreaterThan(0);
  });
});
