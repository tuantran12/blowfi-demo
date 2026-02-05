# Implementation Plan: AI Training Platform Mobile App Demo

## Overview

This implementation plan breaks down the AI Training Platform mobile app demo into discrete, incremental coding tasks. The approach follows a bottom-up strategy: first establishing the foundation (types, state, shared components), then building individual screens, and finally wiring everything together with navigation and animations. Each task builds on previous work, ensuring no orphaned code and maintaining a working demo at each checkpoint.

## Tasks

- [x] 1. Set up project structure and core types
  - Create the main React component file structure
  - Define all TypeScript interfaces (AppState, Message, LeaderboardEntry, ClaimEntry, PointsBreakdown, AdCampaign, StudioCampaign)
  - Set up Tailwind CSS configuration with custom colors and design tokens
  - Import required dependencies (React, framer-motion, lucide-react)
  - Create mock data constants for all screens
  - _Requirements: 12.1, 12.3, 12.4, 9.1, 9.2_

- [x] 2. Implement state management and initialization
  - [x] 2.1 Create all state variables using useState hooks
    - Initialize currentScreen, userPoints, energy, claimablePoints, dailyClaimed, adsWatched, guildRank, monthlyPoints
    - Initialize UI state variables (showModal, modalType, toastMessage, isAnimating)
    - Initialize chat state (chatMessages, chatInput)
    - Initialize guild data (guildName, guildPoints, userGuildContribution, userGuildRank)
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8_

  - [x] 2.2 Write property test for state initialization
    - **Property 20: State Persists During Session**
    - **Validates: Requirements 8.10**

  - [x] 2.3 Write unit tests for initial state values
    - Test that all state variables initialize to correct values
    - _Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8_

- [x] 3. Build shared UI components
  - [x] 3.1 Create AnimatedCounter component
    - Implement number animation using framer-motion with spring animation (800ms)
    - Accept value, duration, and format props
    - Handle value changes with smooth transitions
    - _Requirements: 2.3, 7.1_

  - [x] 3.2 Create ProgressBar component
    - Implement animated progress bar with ease-out timing (600ms)
    - Accept current, max, color, and showLabel props
    - Calculate and display percentage
    - _Requirements: 2.6, 7.2_

  - [x] 3.3 Create Button component
    - Implement button with scale animation on press (scale to 0.95)
    - Support variants (primary, secondary, outline) and sizes
    - Apply gradient background for primary variant
    - Ensure minimum 44px × 44px touch target
    - _Requirements: 7.3, 10.1, 10.8_

  - [x] 3.4 Write property test for button press feedback
    - **Property 21: Button Press Provides Feedback**
    - **Validates: Requirements 10.1**

  - [x] 3.5 Create Modal component
    - Implement modal with backdrop blur and glassmorphism
    - Add scale + fade animation on appear/disappear
    - Support different sizes (small, medium, large, fullscreen)
    - Implement click-outside-to-close functionality
    - _Requirements: 7.4_

  - [x] 3.6 Create Toast component
    - Implement toast with slide-from-top animation with bounce
    - Support types (success, error, info) with different colors
    - Add auto-dismiss timer (default 3000ms)
    - _Requirements: 7.5_

  - [x] 3.7 Write unit tests for shared components
    - Test AnimatedCounter value changes
    - Test ProgressBar percentage calculations
    - Test Button variants and disabled states
    - Test Modal open/close behavior
    - Test Toast auto-dismiss
    - _Requirements: 2.3, 2.6, 7.3, 7.4, 7.5_

- [x] 4. Checkpoint - Verify shared components
  - Ensure all shared components render correctly
  - Verify animations work smoothly
  - Ask the user if questions arise

- [x] 5. Implement Home Dashboard screen
  - [x] 5.1 Create HomeDashboard component structure
    - Build header with wallet badge and notification icon
    - Create large points card with AnimatedCounter
    - Add three quick action buttons (Chat AI, Watch Ads, My Guild)
    - Build energy status card with ProgressBar
    - Create guild status card with name, rank, and badge
    - Build monthly pool card with pool total and estimated earnings
    - Add studio campaigns carousel with horizontal scroll
    - _Requirements: 2.1, 2.2, 2.4, 2.5, 2.7, 2.8, 2.9_

  - [x] 5.2 Implement quick action button handlers
    - Create navigation handlers for each quick action button
    - Wire buttons to update currentScreen state
    - _Requirements: 1.3, 2.4_

  - [x] 5.3 Write property test for navigation updates
    - **Property 2: Navigation Updates Current Screen**
    - **Validates: Requirements 1.3, 8.1**

  - [x] 5.4 Write unit tests for Home Dashboard
    - Test that all cards render with correct data
    - Test quick action button clicks
    - Test campaigns carousel scrolling
    - _Requirements: 2.1, 2.2, 2.4, 2.5, 2.7, 2.8, 2.9_

- [x] 6. Implement AI Chat Interface screen
  - [x] 6.1 Create AIChatInterface component structure
    - Build chat header with back button, title, and energy display
    - Create scrollable message area with auto-scroll to bottom
    - Implement message bubbles (purple for AI, gradient for user)
    - Add points earned badges for AI messages
    - Build input bar with attach button, text input, and send button
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.7_

  - [x] 6.2 Implement chat message submission logic
    - Create handleSendMessage function
    - Validate non-empty input
    - Add message to chatMessages array
    - Clear input field after submission
    - Deduct energy and add points
    - Simulate AI response with delay
    - _Requirements: 3.5, 3.8, 3.10_

  - [x] 6.3 Write property test for message submission
    - **Property 3: Message Submission Adds to History**
    - **Validates: Requirements 3.5**

  - [x] 6.4 Write property test for input clearing
    - **Property 4: Message Submission Clears Input**
    - **Validates: Requirements 3.8**

  - [x] 6.5 Implement energy low modal
    - Create modal that appears when energy < 10
    - Prevent message submission when energy is low
    - Display message encouraging user to watch ads
    - _Requirements: 3.9_

  - [x] 6.6 Write property test for low energy prevention
    - **Property 5: Low Energy Prevents Chat**
    - **Validates: Requirements 3.9**

  - [x] 6.7 Write property test for chat state updates
    - **Property 6: Chat Interaction Updates State**
    - **Validates: Requirements 3.10**

  - [x] 6.8 Write property test for points badge display
    - **Property 7: AI Messages Display Points Badge**
    - **Validates: Requirements 3.6**

  - [x] 6.9 Write unit tests for chat interface
    - Test message rendering with correct styling
    - Test empty message validation
    - Test energy deduction on message send
    - Test AI response simulation
    - _Requirements: 3.3, 3.4, 3.5, 3.8, 3.10_

- [x] 7. Checkpoint - Verify chat functionality
  - Test chat message flow end-to-end
  - Verify energy deduction and points addition
  - Ensure low energy modal works correctly
  - Ask the user if questions arise

- [x] 8. Implement Watch Ads screen
  - [x] 8.1 Create WatchAdsScreen component structure
    - Build progress card showing adsWatched / dailyAdLimit
    - Create milestones card with checkmarks and locked icons
    - Add large "Watch Next Ad" button with reward display
    - Build ad queue list showing upcoming ads
    - _Requirements: 4.1, 4.2, 4.3, 4.5_

  - [x] 8.2 Implement ad watching flow
    - Create handleWatchAd function
    - Display full-screen ad playing modal
    - Implement skip timer countdown
    - Enable skip button when timer reaches zero
    - Update adsWatched, energy, and points on completion
    - Display success toast with animated counters
    - _Requirements: 4.4, 4.6, 4.7, 4.8, 4.9_

  - [x] 8.3 Write property test for ad completion updates
    - **Property 8: Ad Completion Updates Counters**
    - **Validates: Requirements 4.9**

  - [x] 8.4 Write property test for daily limit
    - **Property 9: Daily Limit Disables Button**
    - **Validates: Requirements 4.10**

  - [x] 8.5 Write property test for skip timer
    - **Property 10: Ad Timer Enables Skip**
    - **Validates: Requirements 4.7**

  - [x] 8.6 Write property test for milestone checkmarks
    - **Property 11: Milestone Completion Shows Checkmarks**
    - **Validates: Requirements 4.2**

  - [x] 8.7 Implement daily limit handling
    - Disable "Watch Next Ad" button when limit reached
    - Display completion message
    - _Requirements: 4.10_

  - [x] 8.8 Write unit tests for watch ads screen
    - Test progress card display
    - Test milestone rendering
    - Test ad button click
    - Test skip timer countdown
    - Test daily limit reached state
    - _Requirements: 4.1, 4.2, 4.3, 4.6, 4.7, 4.10_

- [ ] 9. Implement Guild Dashboard screen
  - [ ] 9.1 Create GuildDashboard component structure
    - Build guild header card with name, rank, and TOP 10 badge
    - Create user stats card with contribution and rank
    - Build guild performance card with total points and gaps
    - Add leaderboard card with top 5 contributors
    - Create guild chat preview with recent messages
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ] 9.2 Implement leaderboard rendering
    - Display top 5 contributors
    - Show medal icons for top 3 (gold, silver, bronze)
    - Highlight current user's entry
    - _Requirements: 5.4, 5.7_

  - [ ] 9.3 Write property test for guild points updates
    - **Property 12: Guild Points Update All Displays**
    - **Validates: Requirements 5.6**

  - [ ] 9.4 Write property test for medal display
    - **Property 13: Top Three Show Medals**
    - **Validates: Requirements 5.4**

  - [ ] 9.5 Write property test for user highlighting
    - **Property 14: Current User Highlighted**
    - **Validates: Requirements 5.7**

  - [ ] 9.6 Write property test for chat preview
    - **Property 15: Chat Preview Shows Recent Messages**
    - **Validates: Requirements 5.5**

  - [ ] 9.7 Write unit tests for guild dashboard
    - Test guild header rendering
    - Test user stats display
    - Test leaderboard rendering with medals
    - Test chat preview with 3 messages
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.7_

- [ ] 10. Implement Rewards/Claim screen
  - [ ] 10.1 Create RewardsClaimScreen component structure
    - Build current balance card with AnimatedCounter
    - Create breakdown card showing points from different sources
    - Add available to claim card with pulsing highlight
    - Build claim history list
    - _Requirements: 6.1, 6.2, 6.3, 6.6_

  - [ ] 10.2 Implement claim button logic
    - Enable button when claimablePoints > 0
    - Navigate to claim selection screen on click
    - _Requirements: 6.4, 6.5_

  - [ ] 10.3 Write property test for claim button state
    - **Property 16: Positive Claimable Enables Button**
    - **Validates: Requirements 6.4**

  - [ ] 10.4 Create claim selection sub-screen (Screen 5B)
    - Display three reward options (USDC, Partner Tokens, DLOW Credits)
    - Implement radio button selection
    - Add confirm button
    - _Requirements: 6.7, 6.8_

  - [ ] 10.5 Implement claim confirmation logic
    - Process claim on confirm
    - Reset claimablePoints to zero
    - Add entry to claim history
    - Display success animation with confetti
    - Navigate back to rewards screen
    - _Requirements: 6.9, 6.10_

  - [ ] 10.6 Write property test for claim reset
    - **Property 17: Claim Resets Claimable Points**
    - **Validates: Requirements 6.9**

  - [ ] 10.7 Write property test for reward selection
    - **Property 18: Reward Selection Highlights Option**
    - **Validates: Requirements 6.8**

  - [ ] 10.8 Write unit tests for rewards screen
    - Test balance card rendering
    - Test breakdown display
    - Test claim button enabled/disabled states
    - Test reward option selection
    - Test claim confirmation flow
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.8, 6.9_

- [ ] 11. Checkpoint - Verify all screens render
  - Test each screen individually
  - Verify all data displays correctly
  - Ensure all interactions work
  - Ask the user if questions arise

- [ ] 12. Implement navigation system
  - [ ] 12.1 Create bottom navigation bar component
    - Display five navigation icons (Home, Chat, Ads, Guild, Rewards)
    - Highlight active screen
    - Wire navigation to update currentScreen state
    - _Requirements: 1.4, 2.10_

  - [ ] 12.2 Implement screen router
    - Create conditional rendering based on currentScreen
    - Apply fade animation on screen transitions (300ms)
    - Use AnimatePresence from framer-motion
    - _Requirements: 1.2, 1.3, 1.7_

  - [ ] 12.3 Implement back button navigation
    - Add back button handlers for sub-screens
    - Ensure navigation preserves state
    - _Requirements: 1.5_

  - [ ] 12.4 Write property test for state preservation
    - **Property 1: Screen Navigation Preserves State**
    - **Validates: Requirements 1.5**

  - [ ] 12.5 Write unit tests for navigation
    - Test bottom nav renders with 5 icons
    - Test screen transitions
    - Test back button navigation
    - Test active screen highlighting
    - _Requirements: 1.2, 1.3, 1.4, 1.5, 1.7_

- [ ] 13. Implement global state update reactivity
  - [ ] 13.1 Ensure all UI elements react to state changes
    - Verify points updates reflect across all screens
    - Verify energy updates reflect in header and chat
    - Verify guild points update all guild displays
    - _Requirements: 8.9_

  - [ ] 13.2 Write property test for reactive updates
    - **Property 19: State Changes Trigger UI Updates**
    - **Validates: Requirements 8.9**

  - [ ] 13.3 Write integration tests for state flow
    - Test points earned in chat reflect on home screen
    - Test energy gained from ads reflect in chat
    - Test guild points update across guild screen
    - _Requirements: 8.9, 8.10_

- [ ] 14. Add error handling and edge cases
  - [ ] 14.1 Implement error states
    - Add error state display with retry button
    - Handle failed operations gracefully
    - _Requirements: 10.4_

  - [ ] 14.2 Write property test for error display
    - **Property 23: Errors Display Error State**
    - **Validates: Requirements 10.4**

  - [ ] 14.3 Implement empty states
    - Add empty state for empty chat history
    - Add empty state for empty claim history
    - Display friendly messages
    - _Requirements: 10.5_

  - [ ] 14.4 Write property test for empty states
    - **Property 22: Empty Lists Show Empty State**
    - **Validates: Requirements 10.5**

  - [ ] 14.5 Add input validation
    - Validate chat message input (non-empty, max length)
    - Validate state boundaries (energy max, negative values)
    - Display validation errors inline
    - _Requirements: 3.8_

  - [ ] 14.6 Write unit tests for error handling
    - Test error state rendering
    - Test empty state rendering
    - Test input validation
    - _Requirements: 10.4, 10.5, 3.8_

- [ ] 15. Implement accessibility features
  - [ ] 15.1 Add ARIA labels to interactive elements
    - Add labels to icon buttons
    - Add labels to navigation items
    - Add labels to form inputs
    - _Requirements: 11.7_

  - [ ] 15.2 Write property test for ARIA labels
    - **Property 26: Interactive Elements Have ARIA Labels**
    - **Validates: Requirements 11.7**

  - [ ] 15.3 Implement keyboard navigation
    - Ensure all interactive elements are keyboard accessible
    - Add proper tab order
    - Support Enter/Space for button activation
    - _Requirements: 11.3_

  - [ ] 15.4 Write property test for keyboard navigation
    - **Property 27: Keyboard Navigation Supported**
    - **Validates: Requirements 11.3**

  - [ ] 15.5 Add focus indicators
    - Style focus states for all interactive elements
    - Ensure visible focus indicators
    - _Requirements: 11.2_

  - [ ] 15.6 Verify touch target sizes
    - Ensure all buttons meet 44px × 44px minimum
    - Adjust sizing where needed
    - _Requirements: 10.8_

  - [ ] 15.7 Write property test for touch targets
    - **Property 25: Interactive Elements Have Touch Targets**
    - **Validates: Requirements 10.8**

  - [ ] 15.8 Write accessibility tests
    - Test ARIA labels presence
    - Test keyboard navigation
    - Test focus indicators
    - Test touch target sizes
    - Test color contrast ratios
    - _Requirements: 11.1, 11.2, 11.3, 11.7, 10.8_

- [ ] 16. Add points earned badge with confetti
  - [ ] 16.1 Create confetti animation component
    - Implement particle effect using framer-motion
    - Trigger on points earned events
    - _Requirements: 7.6_

  - [ ] 16.2 Wire confetti to point-earning actions
    - Show confetti on chat response
    - Show confetti on ad completion
    - Show confetti on claim confirmation
    - _Requirements: 7.6, 6.10_

  - [ ] 16.3 Write property test for points badge
    - **Property 24: Points Earned Shows Badge**
    - **Validates: Requirements 7.6**

  - [ ] 16.4 Write unit tests for confetti
    - Test confetti triggers on point events
    - Test confetti animation completes
    - _Requirements: 7.6, 6.10_

- [ ] 17. Polish and optimization
  - [ ] 17.1 Apply design system consistently
    - Verify all colors match design tokens
    - Verify all typography uses correct sizes
    - Verify all spacing uses 4px base unit
    - Verify all border radii are correct (16px cards, 12px buttons)
    - _Requirements: 9.1, 9.2, 9.4, 9.5, 9.6, 9.7_

  - [ ] 17.2 Add glassmorphism effects
    - Apply backdrop blur to cards
    - Add semi-transparent backgrounds
    - Ensure visual hierarchy
    - _Requirements: 9.3_

  - [ ] 17.3 Optimize performance
    - Add useMemo for expensive calculations
    - Add useCallback for event handlers
    - Ensure animations run smoothly
    - _Requirements: 11.5_

  - [ ] 17.4 Add loading states
    - Create skeleton screens for data loading
    - Add loading indicators where appropriate
    - _Requirements: 10.3_

  - [ ] 17.5 Write unit tests for design system
    - Test color usage
    - Test typography
    - Test spacing
    - Test border radii
    - _Requirements: 9.1, 9.2, 9.4, 9.5, 9.6, 9.7_

- [ ] 18. Final checkpoint and testing
  - [ ] 18.1 Run all unit tests
    - Verify 80%+ code coverage
    - Fix any failing tests
    - _Requirements: All_

  - [ ] 18.2 Run all property tests
    - Verify all 27 properties pass with 100 iterations
    - Fix any failing properties
    - _Requirements: All correctness properties_

  - [ ] 18.3 Manual testing of user flows
    - Test complete chat flow (send message, earn points, run out of energy)
    - Test complete ad watching flow (watch ad, earn energy, reach daily limit)
    - Test complete guild flow (view leaderboard, check stats)
    - Test complete claim flow (select reward, confirm, see history)
    - Test navigation between all screens
    - _Requirements: All_

  - [ ] 18.4 Verify demo quality
    - Check all animations are smooth
    - Verify all interactions provide feedback
    - Ensure mobile dimensions are correct (393px × 852px)
    - Test on different browsers
    - _Requirements: 1.6, 7.1, 7.2, 7.3, 7.4, 7.5, 10.1_

  - [ ] 18.5 Final polish
    - Fix any visual inconsistencies
    - Adjust timing of animations if needed
    - Ensure investor-ready quality
    - _Requirements: All_

- [ ] 19. Final checkpoint - Complete demo verification
  - Ensure all tests pass
  - Verify demo works immediately when rendered
  - Confirm all requirements are met
  - Ask the user if questions arise

## Notes

- All tasks are required for comprehensive implementation
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties (27 total)
- Unit tests validate specific examples and edge cases
- The implementation follows a bottom-up approach: foundation → screens → integration → polish
- All code should be production-quality with clear organization and comments
- The final demo should work immediately when rendered without additional setup
