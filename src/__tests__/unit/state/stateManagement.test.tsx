/**
 * Unit Tests: State Management and Initialization
 * 
 * Tests that all state variables initialize to correct values as specified
 * in the requirements.
 * 
 * Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8
 */

import { describe, it, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import React from 'react';
import AITrainingPlatformApp from '../../../App';
import { INITIAL_STATE } from '../../../mockData';

describe('State Management: Initial Values', () => {
  /**
   * Test initial state values match requirements
   * Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8
   */
  
  it('should initialize userPoints to 3450', () => {
    // Requirement 8.2: THE System SHALL maintain a userPoints state variable initialized to 3450
    expect(INITIAL_STATE.userPoints).toBe(3450);
  });

  it('should initialize energy to 75 out of maxEnergy 100', () => {
    // Requirement 8.4: THE System SHALL maintain an energy state variable initialized to 75/100
    expect(INITIAL_STATE.energy).toBe(75);
    expect(INITIAL_STATE.maxEnergy).toBe(100);
  });

  it('should initialize dailyClaimed to 40 out of dailyClaimLimit 64', () => {
    // Requirement 8.3: THE System SHALL maintain a dailyClaimed state variable tracking daily progress (initialized to 40/64)
    expect(INITIAL_STATE.dailyClaimed).toBe(40);
    expect(INITIAL_STATE.dailyClaimLimit).toBe(64);
  });

  it('should initialize adsWatched to 23 out of dailyAdLimit 40', () => {
    // Requirement 8.5: THE System SHALL maintain an adsWatched state variable initialized to 23/40
    expect(INITIAL_STATE.adsWatched).toBe(23);
    expect(INITIAL_STATE.dailyAdLimit).toBe(40);
  });

  it('should initialize guildRank to 8', () => {
    // Requirement 8.6: THE System SHALL maintain a guildRank state variable initialized to 8
    expect(INITIAL_STATE.guildRank).toBe(8);
  });

  it('should initialize monthlyPoints to 7000', () => {
    // Requirement 8.7: THE System SHALL maintain a monthlyPoints state variable initialized to 7000
    expect(INITIAL_STATE.monthlyPoints).toBe(7000);
  });

  it('should initialize claimablePoints to 11450', () => {
    // Requirement 8.8: THE System SHALL maintain a claimablePoints state variable initialized to 11450
    expect(INITIAL_STATE.claimablePoints).toBe(11450);
  });

  it('should initialize guild data correctly', () => {
    // Additional guild state variables
    expect(INITIAL_STATE.guildName).toBe("Crypto Warriors");
    expect(INITIAL_STATE.guildPoints).toBe(456789);
    expect(INITIAL_STATE.userGuildContribution).toBe(1450);
    expect(INITIAL_STATE.userGuildRank).toBe(45);
  });

  it('should initialize monthly pool data correctly', () => {
    // Additional monthly data
    expect(INITIAL_STATE.monthlyPoolTotal).toBe(42350);
    expect(INITIAL_STATE.estimatedEarnings).toBe(38.50);
  });

  it('should initialize currentScreen to home by default', () => {
    // Requirement 1.2: WHEN the app initializes, THE System SHALL display the Home Dashboard as the default screen
    // This is tested by rendering the component and checking the initial screen
    render(<AITrainingPlatformApp />);
    // The component should render without errors and show home screen by default
    // We can verify this by checking for home screen specific content like "Total Points"
    expect(screen.getByText('Total Points')).toBeInTheDocument();
  });
});

describe('State Management: State Variable Types', () => {
  /**
   * Test that state variables have correct types
   */
  
  it('should have numeric state variables as numbers', () => {
    expect(typeof INITIAL_STATE.userPoints).toBe('number');
    expect(typeof INITIAL_STATE.energy).toBe('number');
    expect(typeof INITIAL_STATE.maxEnergy).toBe('number');
    expect(typeof INITIAL_STATE.claimablePoints).toBe('number');
    expect(typeof INITIAL_STATE.dailyClaimed).toBe('number');
    expect(typeof INITIAL_STATE.dailyClaimLimit).toBe('number');
    expect(typeof INITIAL_STATE.adsWatched).toBe('number');
    expect(typeof INITIAL_STATE.dailyAdLimit).toBe('number');
    expect(typeof INITIAL_STATE.guildRank).toBe('number');
    expect(typeof INITIAL_STATE.monthlyPoints).toBe('number');
  });

  it('should have string state variables as strings', () => {
    expect(typeof INITIAL_STATE.guildName).toBe('string');
  });

  it('should have non-negative values for count-based state', () => {
    expect(INITIAL_STATE.userPoints).toBeGreaterThanOrEqual(0);
    expect(INITIAL_STATE.energy).toBeGreaterThanOrEqual(0);
    expect(INITIAL_STATE.claimablePoints).toBeGreaterThanOrEqual(0);
    expect(INITIAL_STATE.dailyClaimed).toBeGreaterThanOrEqual(0);
    expect(INITIAL_STATE.adsWatched).toBeGreaterThanOrEqual(0);
    expect(INITIAL_STATE.monthlyPoints).toBeGreaterThanOrEqual(0);
  });

  it('should have energy within valid range', () => {
    expect(INITIAL_STATE.energy).toBeLessThanOrEqual(INITIAL_STATE.maxEnergy);
    expect(INITIAL_STATE.energy).toBeGreaterThanOrEqual(0);
  });

  it('should have dailyClaimed within valid range', () => {
    expect(INITIAL_STATE.dailyClaimed).toBeLessThanOrEqual(INITIAL_STATE.dailyClaimLimit);
    expect(INITIAL_STATE.dailyClaimed).toBeGreaterThanOrEqual(0);
  });

  it('should have adsWatched within valid range', () => {
    expect(INITIAL_STATE.adsWatched).toBeLessThanOrEqual(INITIAL_STATE.dailyAdLimit);
    expect(INITIAL_STATE.adsWatched).toBeGreaterThanOrEqual(0);
  });
});

describe('State Management: Boundary Values', () => {
  /**
   * Test edge cases and boundary conditions for state initialization
   */
  
  it('should have guildRank as a positive integer', () => {
    expect(INITIAL_STATE.guildRank).toBeGreaterThan(0);
    expect(Number.isInteger(INITIAL_STATE.guildRank)).toBe(true);
  });

  it('should have maxEnergy greater than zero', () => {
    expect(INITIAL_STATE.maxEnergy).toBeGreaterThan(0);
  });

  it('should have dailyClaimLimit greater than zero', () => {
    expect(INITIAL_STATE.dailyClaimLimit).toBeGreaterThan(0);
  });

  it('should have dailyAdLimit greater than zero', () => {
    expect(INITIAL_STATE.dailyAdLimit).toBeGreaterThan(0);
  });

  it('should have guild name as non-empty string', () => {
    expect(INITIAL_STATE.guildName).toBeTruthy();
    expect(INITIAL_STATE.guildName.length).toBeGreaterThan(0);
  });
});
