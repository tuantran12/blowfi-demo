# Requirements Document: AI Training Platform Mobile App Demo

## Introduction

The AI Training Platform is an interactive mobile app UI demo designed for investor presentations. The app demonstrates a gamified learning platform where users chat with AI about finance, watch advertisements to earn energy, compete in guilds, and claim monthly rewards. The demo must be production-quality, fully functional, and impressive enough to showcase the platform's potential to investors.

## Glossary

- **System**: The AI Training Platform mobile app demo
- **User**: A person interacting with the mobile app demo
- **Energy**: A consumable resource required to interact with the AI chat feature
- **Points**: The primary currency earned through various activities (chatting, watching ads, guild participation)
- **Guild**: A team-based competitive group where users collaborate to earn collective points
- **Ad_Campaign**: A video advertisement that users watch to earn energy and points
- **Claimable_Points**: Points that have been earned and are ready to be converted to rewards
- **Monthly_Pool**: The total reward pool distributed to users at the end of each month
- **Studio_Campaign**: Special promotional campaigns offering bonus rewards
- **Navigation_System**: The bottom navigation bar and screen transition mechanism
- **Animation_Engine**: The system responsible for all visual animations and transitions
- **Modal**: An overlay dialog that appears on top of the current screen
- **Toast**: A temporary notification message that appears briefly

## Requirements

### Requirement 1: Screen Navigation and Layout

**User Story:** As a user, I want to navigate between different screens seamlessly, so that I can access all features of the app.

#### Acceptance Criteria

1. THE System SHALL display five primary screens: Home Dashboard, AI Chat Interface, Watch Ads Screen, Guild Dashboard, and Rewards/Claim Screen
2. WHEN the app initializes, THE System SHALL display the Home Dashboard as the default screen
3. WHEN a user taps a navigation element, THE System SHALL transition to the target screen within 300ms with a fade animation
4. THE System SHALL maintain a bottom navigation bar with five icons visible on applicable screens
5. WHEN a user navigates to a new screen, THE System SHALL preserve the previous screen's state for back navigation
6. THE System SHALL render all screens at mobile dimensions (393px width × 852px height) optimized for iPhone 14 Pro
7. WHEN a screen transition occurs, THE System SHALL apply a fade animation with 300ms duration

### Requirement 2: Home Dashboard Display

**User Story:** As a user, I want to see an overview of my account status and quick actions, so that I can understand my progress and access key features.

#### Acceptance Criteria

1. THE System SHALL display a header with wallet badge and notification icon
2. THE System SHALL display a large points card showing the user's current point total with animated counter
3. WHEN the points value changes, THE System SHALL animate the counter using spring animation over 800ms
4. THE System SHALL display three quick action buttons: Chat AI, Watch Ads, and My Guild
5. THE System SHALL display an energy status card showing current energy (numerator) out of maximum energy (denominator) with a progress bar
6. WHEN energy level changes, THE System SHALL animate the progress bar over 600ms with ease-out timing
7. THE System SHALL display a guild status card showing guild name, current rank, and rank badge
8. THE System SHALL display a monthly pool card showing total pool amount and user's estimated earnings
9. THE System SHALL display a studio campaigns carousel with horizontally scrollable campaign cards
10. THE System SHALL display a bottom navigation bar with five navigation icons

### Requirement 3: AI Chat Interface

**User Story:** As a user, I want to chat with an AI about finance topics, so that I can learn and earn points through interaction.

#### Acceptance Criteria

1. THE System SHALL display a chat header with back button, title, and current energy display
2. THE System SHALL display a scrollable message area containing conversation history
3. WHEN displaying AI messages, THE System SHALL render them in purple bubbles aligned to the left
4. WHEN displaying user messages, THE System SHALL render them in gradient bubbles aligned to the right
5. WHEN a user sends a message, THE System SHALL add the message to the conversation history immediately
6. WHEN the AI responds, THE System SHALL display a points earned badge showing the points awarded (e.g., "+15 points")
7. THE System SHALL display an input bar at the bottom with attach button, text input field, and send button
8. WHEN a user taps the send button with valid input, THE System SHALL submit the message and clear the input field
9. IF the user's energy is less than 10, THEN THE System SHALL display an energy low modal preventing further chat interactions
10. WHEN a chat interaction completes, THE System SHALL deduct energy and add points to the user's total with animated counters

### Requirement 4: Watch Ads Feature

**User Story:** As a user, I want to watch advertisements to earn energy and points, so that I can continue using the app's features.

#### Acceptance Criteria

1. THE System SHALL display a progress card showing ads watched today (numerator) out of daily maximum (denominator)
2. THE System SHALL display a milestones card showing reward milestones with checkmarks for completed milestones and locked icons for incomplete milestones
3. THE System SHALL display a large "Watch Next Ad" button showing the energy and points to be earned
4. WHEN a user taps the "Watch Next Ad" button, THE System SHALL display a full-screen ad playing modal
5. THE System SHALL display an ad queue list showing upcoming advertisements with their reward values
6. WHEN an ad is playing, THE System SHALL display a skip timer counting down from the required watch duration
7. WHEN the skip timer reaches zero, THE System SHALL enable a skip/close button
8. WHEN a user completes watching an ad, THE System SHALL display a success toast notification with animated energy and points counters
9. WHEN an ad completes, THE System SHALL increment the ads watched counter and update the user's energy and points totals
10. WHEN the daily ad limit is reached, THE System SHALL disable the "Watch Next Ad" button and display a completion message

### Requirement 5: Guild System

**User Story:** As a user, I want to participate in a guild and see competitive rankings, so that I can collaborate with others and compete for rewards.

#### Acceptance Criteria

1. THE System SHALL display a guild header card showing guild name, current rank, and rank badge (e.g., "TOP 10")
2. THE System SHALL display a user stats card showing the user's point contribution to the guild and their rank within the guild
3. THE System SHALL display a guild performance card showing total guild points and point gaps to adjacent ranks
4. THE System SHALL display a leaderboard card showing the top 5 contributors with medal icons for top 3 positions
5. THE System SHALL display a guild chat preview showing the 3 most recent messages
6. WHEN guild points change, THE System SHALL update all guild-related displays with animated counters
7. THE System SHALL highlight the user's position in the leaderboard with a distinct visual treatment

### Requirement 6: Rewards and Claiming

**User Story:** As a user, I want to view my earned points and claim rewards, so that I can convert my points into tangible value.

#### Acceptance Criteria

1. THE System SHALL display a current balance card showing total points earned with animated counter
2. THE System SHALL display a breakdown card showing points from different sources: personal farming, guild bonuses, campaigns, and referrals
3. THE System SHALL display an available to claim card showing claimable points with a pulsing highlight animation
4. WHEN claimable points are greater than zero, THE System SHALL enable the claim button
5. WHEN a user taps the claim button, THE System SHALL navigate to the claim selection screen (Screen 5B)
6. THE System SHALL display a claim history list showing previous claim transactions with dates and amounts
7. ON the claim selection screen, THE System SHALL display three reward options: USDC, Partner Tokens, and DLOW Credits
8. WHEN a user selects a reward option, THE System SHALL highlight the selected option with radio button selection
9. WHEN a user confirms a claim, THE System SHALL process the claim, update the claimable points to zero, and add an entry to claim history
10. WHEN a claim is processed, THE System SHALL display a success animation with confetti effect

### Requirement 7: Animation and Visual Feedback

**User Story:** As a user, I want smooth animations and visual feedback, so that the app feels polished and responsive.

#### Acceptance Criteria

1. WHEN numeric values change (points, energy, counters), THE System SHALL animate the transition using spring animation over 800ms
2. WHEN progress bars update, THE System SHALL animate the fill using ease-out timing over 600ms
3. WHEN a user taps a button, THE System SHALL scale the button to 0.95 for the duration of the press
4. WHEN a modal appears, THE System SHALL animate it with combined scale and fade effects
5. WHEN a toast notification appears, THE System SHALL slide it from the top with a bounce effect
6. WHEN points are earned, THE System SHALL display a badge with confetti particle effect
7. THE System SHALL apply all transitions with smooth timing functions to avoid jarring visual changes
8. WHEN hover effects are applicable, THE System SHALL provide visual feedback on interactive elements

### Requirement 8: State Management

**User Story:** As a developer, I want centralized state management, so that the app maintains consistency across all screens.

#### Acceptance Criteria

1. THE System SHALL maintain a currentScreen state variable tracking the active screen
2. THE System SHALL maintain a userPoints state variable initialized to 3450
3. THE System SHALL maintain a dailyClaimed state variable tracking daily progress (initialized to 40/64)
4. THE System SHALL maintain an energy state variable initialized to 75/100
5. THE System SHALL maintain an adsWatched state variable initialized to 23/40
6. THE System SHALL maintain a guildRank state variable initialized to 8
7. THE System SHALL maintain a monthlyPoints state variable initialized to 7000
8. THE System SHALL maintain a claimablePoints state variable initialized to 11450
9. WHEN any state variable changes, THE System SHALL update all dependent UI elements reactively
10. THE System SHALL persist state changes throughout the user session

### Requirement 9: Design System Implementation

**User Story:** As a developer, I want a consistent design system, so that the app maintains visual coherence across all screens.

#### Acceptance Criteria

1. THE System SHALL use a primary gradient from #6366f1 to #8b5cf6 for primary actions and highlights
2. THE System SHALL use #0f172a as the dark background color for the main app background
3. THE System SHALL apply glassmorphism effects to card backgrounds with appropriate backdrop blur
4. THE System SHALL use the Inter font family for all text elements
5. THE System SHALL apply font sizes: H1 at 28px bold, H2 at 24px bold, Body at 16px regular
6. THE System SHALL use a 4px base spacing unit with common gaps of 12px and 24px
7. THE System SHALL apply 16px border radius to cards and 12px border radius to buttons
8. THE System SHALL maintain consistent spacing, typography, and color usage across all screens
9. THE System SHALL use lucide-react icons consistently throughout the interface

### Requirement 10: Interactive Elements and User Feedback

**User Story:** As a user, I want all interactive elements to be functional and provide feedback, so that I understand my actions are registered.

#### Acceptance Criteria

1. WHEN a user taps any button, THE System SHALL provide immediate visual feedback through scale animation
2. WHEN a user performs an action that changes state, THE System SHALL update the UI within 100ms
3. THE System SHALL display loading states with skeleton screens during data transitions
4. IF an error occurs, THEN THE System SHALL display an error state with a retry button
5. WHEN a list or section is empty, THE System SHALL display an empty state with a friendly message
6. THE System SHALL provide hover effects on interactive elements when applicable
7. THE System SHALL animate icon state changes (e.g., notification badge appearance)
8. THE System SHALL ensure all interactive elements have sufficient touch target size (minimum 44px × 44px)

### Requirement 11: Accessibility and Performance

**User Story:** As a user with accessibility needs, I want the app to be usable with assistive technologies, so that I can access all features.

#### Acceptance Criteria

1. THE System SHALL maintain high contrast ratios between text and backgrounds (minimum 4.5:1 for body text)
2. THE System SHALL provide visible focus indicators for keyboard navigation
3. THE System SHALL support keyboard navigation for all interactive elements
4. THE System SHALL implement lazy loading for off-screen content to optimize performance
5. THE System SHALL use React memoization techniques to prevent unnecessary re-renders
6. THE System SHALL ensure animations run at 60fps without janking
7. THE System SHALL provide appropriate ARIA labels for screen readers on interactive elements

### Requirement 12: Technical Implementation

**User Story:** As a developer, I want the app to be built with modern React practices, so that it is maintainable and performant.

#### Acceptance Criteria

1. THE System SHALL be implemented as a single fully functional React component
2. THE System SHALL use React hooks for all state management
3. THE System SHALL use Tailwind CSS for all styling
4. THE System SHALL use lucide-react for all icon elements
5. THE System SHALL use either react-spring or framer-motion for animations
6. THE System SHALL include all necessary mock data within the component
7. THE System SHALL be production-quality code with clear organization and comments
8. THE System SHALL work immediately when rendered without requiring additional setup or configuration
9. THE System SHALL organize code into logical sections with clear separation of concerns
10. THE System SHALL follow React best practices including proper key usage, effect dependencies, and component composition
