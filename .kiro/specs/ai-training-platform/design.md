# Design Document: AI Training Platform Mobile App Demo

## Overview

The AI Training Platform is a single-page React application that simulates a complete mobile app experience for investor demonstrations. The application uses a component-based architecture with centralized state management through React hooks, providing seamless navigation between five primary screens while maintaining consistent visual design and smooth animations.

The demo is built to feel like a production-ready mobile app, with all interactive elements functional, realistic data flows, and polished animations. The architecture prioritizes immediate usability (no build step required), maintainability (clean code organization), and visual impact (investor-ready polish).

### Key Design Principles

1. **Single Component Architecture**: All functionality contained in one self-contained React component for easy deployment
2. **State-Driven UI**: All screens and interactions driven by centralized React state
3. **Animation-First**: Every interaction includes appropriate visual feedback and smooth transitions
4. **Mobile-First**: Optimized for iPhone 14 Pro dimensions (393px × 852px) with touch-friendly interactions
5. **Production Quality**: Clean code, proper error handling, accessibility considerations, and performance optimizations

## Architecture

### Component Structure

```
AITrainingPlatformApp (Root Component)
├── State Management (React hooks)
├── Screen Router (conditional rendering based on currentScreen)
├── Screen Components
│   ├── HomeDashboard
│   ├── AIChatInterface
│   ├── WatchAdsScreen
│   ├── GuildDashboard
│   └── RewardsClaimScreen
├── Shared Components
│   ├── BottomNavigation
│   ├── AnimatedCounter
│   ├── ProgressBar
│   ├── Modal
│   ├── Toast
│   └── Button
└── Animation Utilities
```

### State Management Architecture

The application uses React's `useState` hook for all state management. State is centralized at the root component level and passed down to child components via props. This approach ensures:

- Single source of truth for all application data
- Predictable state updates
- Easy debugging and testing
- No external dependencies (Redux, MobX, etc.)

### Navigation System

Navigation is implemented through a state-based router:
- `currentScreen` state variable determines which screen component to render
- Navigation functions update `currentScreen` and trigger screen transitions
- Screen transitions use fade animations (300ms) for smooth visual flow
- Bottom navigation bar provides quick access to primary screens
- Back buttons and contextual navigation maintain user flow

### Data Flow

```
User Interaction → Event Handler → State Update → UI Re-render → Animation
```

All data flows unidirectionally from state to UI, following React's declarative paradigm.

## Components and Interfaces

### Core State Interface

```typescript
interface AppState {
  // Navigation
  currentScreen: 'home' | 'chat' | 'ads' | 'guild' | 'rewards' | 'claim-selection';
  
  // User Data
  userPoints: number;           // Total points earned (initial: 3450)
  energy: number;               // Current energy (initial: 75)
  maxEnergy: number;            // Maximum energy capacity (100)
  claimablePoints: number;      // Points ready to claim (initial: 11450)
  
  // Daily Progress
  dailyClaimed: number;         // Daily claims made (initial: 40)
  dailyClaimLimit: number;      // Maximum daily claims (64)
  adsWatched: number;          // Ads watched today (initial: 23)
  dailyAdLimit: number;        // Maximum daily ads (40)
  
  // Guild Data
  guildName: string;           // User's guild name
  guildRank: number;           // Guild's rank (initial: 8)
  guildPoints: number;         // Total guild points
  userGuildContribution: number; // User's contribution to guild
  userGuildRank: number;       // User's rank within guild
  
  // Monthly Data
  monthlyPoints: number;       // Points earned this month (initial: 7000)
  monthlyPoolTotal: number;    // Total monthly reward pool
  estimatedEarnings: number;   // User's estimated monthly earnings
  
  // UI State
  showModal: boolean;          // Modal visibility
  modalType: string | null;    // Type of modal to display
  toastMessage: string | null; // Toast notification message
  isAnimating: boolean;        // Animation in progress flag
  
  // Chat State
  chatMessages: Message[];     // Chat conversation history
  chatInput: string;           // Current chat input text
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  pointsEarned?: number;
}
```

### Screen Components

#### 1. HomeDashboard Component

**Purpose**: Primary landing screen showing overview of user status and quick actions

**Props**:
- `userPoints: number`
- `energy: number`
- `maxEnergy: number`
- `guildName: string`
- `guildRank: number`
- `monthlyPoolTotal: number`
- `estimatedEarnings: number`
- `onNavigate: (screen: string) => void`

**Layout Structure**:
```
Header (wallet badge, notifications)
  ↓
Points Card (large, animated counter)
  ↓
Quick Actions (3 buttons in row)
  ↓
Energy Status Card (progress bar)
  ↓
Guild Status Card (name, rank, badge)
  ↓
Monthly Pool Card (pool total, estimate)
  ↓
Studio Campaigns Carousel (horizontal scroll)
  ↓
Bottom Navigation
```

**Key Interactions**:
- Points counter animates on mount and updates
- Quick action buttons navigate to respective screens
- Campaign cards scroll horizontally
- All cards have glassmorphism effect with hover states

#### 2. AIChatInterface Component

**Purpose**: Interactive chat interface for AI conversations

**Props**:
- `messages: Message[]`
- `energy: number`
- `chatInput: string`
- `onSendMessage: (message: string) => void`
- `onInputChange: (value: string) => void`
- `onBack: () => void`

**Layout Structure**:
```
Chat Header (back button, title, energy display)
  ↓
Message Area (scrollable, auto-scroll to bottom)
  ├── AI Messages (purple bubble, left-aligned)
  └── User Messages (gradient bubble, right-aligned)
  ↓
Input Bar (attach button, text input, send button)
```

**Key Interactions**:
- Send button submits message and clears input
- Messages auto-scroll to bottom on new message
- Points earned badge appears after AI response with animation
- Energy low modal appears when energy < 10
- Message bubbles have appropriate alignment and styling

#### 3. WatchAdsScreen Component

**Purpose**: Ad watching interface for earning energy and points

**Props**:
- `adsWatched: number`
- `dailyAdLimit: number`
- `onWatchAd: () => void`

**Layout Structure**:
```
Progress Card (ads watched / daily limit)
  ↓
Milestones Card (checkmarks and locked rewards)
  ↓
Watch Next Ad Button (large, prominent)
  ↓
Ad Queue List (upcoming ads with rewards)
```

**Key Interactions**:
- Watch button opens full-screen ad modal
- Skip timer counts down (e.g., 5 seconds)
- Success toast appears on completion
- Progress updates with animation
- Button disables when daily limit reached

#### 4. GuildDashboard Component

**Purpose**: Guild information and competitive rankings

**Props**:
- `guildName: string`
- `guildRank: number`
- `guildPoints: number`
- `userContribution: number`
- `userGuildRank: number`
- `leaderboard: LeaderboardEntry[]`
- `recentMessages: ChatMessage[]`

**Layout Structure**:
```
Guild Header Card (name, rank, badge)
  ↓
Your Stats Card (contribution, rank)
  ↓
Guild Performance Card (total points, gaps)
  ↓
Leaderboard Card (top 5 with medals)
  ↓
Guild Chat Preview (recent messages)
```

**Key Interactions**:
- Leaderboard highlights user's position
- Top 3 positions show medal icons
- Points animate on updates
- Chat preview shows last 3 messages

#### 5. RewardsClaimScreen Component

**Purpose**: View earned points and claim rewards

**Props**:
- `totalPoints: number`
- `claimablePoints: number`
- `pointsBreakdown: PointsBreakdown`
- `claimHistory: ClaimEntry[]`
- `onClaim: () => void`

**Layout Structure**:
```
Current Balance Card (animated total)
  ↓
Breakdown Card (sources: farming, guild, campaigns, referrals)
  ↓
Available to Claim Card (pulsing highlight)
  ↓
Claim History List (past transactions)
```

**Sub-screen: Claim Selection (5B)**:
```
Reward Options (3 cards with radio selection)
  ├── USDC
  ├── Partner Tokens
  └── DLOW Credits
  ↓
Confirm Button
```

**Key Interactions**:
- Claim button navigates to selection screen
- Radio buttons for reward selection
- Confirm triggers success animation with confetti
- History list shows past claims with dates

### Shared Components

#### AnimatedCounter Component

**Purpose**: Smoothly animate numeric value changes

**Props**:
- `value: number` - Target value to animate to
- `duration: number` - Animation duration (default: 800ms)
- `format: (n: number) => string` - Optional formatter

**Implementation**: Uses spring animation to interpolate from current to target value

#### ProgressBar Component

**Purpose**: Visual progress indicator with animation

**Props**:
- `current: number` - Current progress value
- `max: number` - Maximum value
- `color: string` - Bar color (gradient or solid)
- `showLabel: boolean` - Show numeric label

**Implementation**: Animated width transition with ease-out timing (600ms)

#### Modal Component

**Purpose**: Overlay dialog for contextual interactions

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `children: ReactNode`
- `size: 'small' | 'medium' | 'large' | 'fullscreen'`

**Implementation**: Scale + fade animation on appear/disappear, backdrop blur, click-outside to close

#### Toast Component

**Purpose**: Temporary notification messages

**Props**:
- `message: string`
- `type: 'success' | 'error' | 'info'`
- `duration: number` - Auto-dismiss duration (default: 3000ms)
- `onDismiss: () => void`

**Implementation**: Slide from top with bounce, auto-dismiss timer, swipe to dismiss

#### Button Component

**Purpose**: Consistent interactive button with animations

**Props**:
- `label: string`
- `onClick: () => void`
- `variant: 'primary' | 'secondary' | 'outline'`
- `size: 'small' | 'medium' | 'large'`
- `disabled: boolean`
- `icon?: ReactNode`

**Implementation**: Scale to 0.95 on press, gradient or solid background, proper touch targets

## Data Models

### Message Model

```typescript
interface Message {
  id: string;              // Unique identifier (UUID)
  type: 'user' | 'ai';     // Message sender type
  content: string;         // Message text content
  timestamp: Date;         // When message was sent
  pointsEarned?: number;   // Points awarded (AI messages only)
}
```

**Validation Rules**:
- `id` must be unique
- `content` must not be empty
- `pointsEarned` only present for AI messages
- `timestamp` must be valid Date object

### LeaderboardEntry Model

```typescript
interface LeaderboardEntry {
  userId: string;          // User identifier
  username: string;        // Display name
  points: number;          // Contribution points
  rank: number;            // Position in leaderboard (1-based)
  avatar?: string;         // Optional avatar URL
  isCurrentUser: boolean;  // Highlight flag
}
```

**Validation Rules**:
- `rank` must be positive integer
- `points` must be non-negative
- `username` must not be empty

### ClaimEntry Model

```typescript
interface ClaimEntry {
  id: string;              // Unique identifier
  date: Date;              // Claim date
  amount: number;          // Points claimed
  rewardType: 'USDC' | 'Partner Tokens' | 'DLOW Credits';
  status: 'completed' | 'pending' | 'failed';
}
```

**Validation Rules**:
- `amount` must be positive
- `date` must not be in future
- `rewardType` must be one of allowed values

### PointsBreakdown Model

```typescript
interface PointsBreakdown {
  personalFarming: number;  // Points from chat interactions
  guildBonuses: number;     // Points from guild participation
  campaigns: number;        // Points from studio campaigns
  referrals: number;        // Points from referral program
}
```

**Validation Rules**:
- All values must be non-negative
- Sum should equal total points (within rounding)

### AdCampaign Model

```typescript
interface AdCampaign {
  id: string;              // Unique identifier
  title: string;           // Ad title
  duration: number;        // Duration in seconds
  energyReward: number;    // Energy earned
  pointsReward: number;    // Points earned
  thumbnailUrl?: string;   // Optional thumbnail
}
```

**Validation Rules**:
- `duration` must be positive
- `energyReward` and `pointsReward` must be non-negative
- `title` must not be empty

### StudioCampaign Model

```typescript
interface StudioCampaign {
  id: string;              // Unique identifier
  title: string;           // Campaign title
  description: string;     // Campaign description
  bonusMultiplier: number; // Points multiplier (e.g., 1.5x)
  imageUrl?: string;       // Optional campaign image
  expiresAt: Date;         // Campaign end date
}
```

**Validation Rules**:
- `bonusMultiplier` must be >= 1.0
- `expiresAt` must be in future
- `title` and `description` must not be empty

## Mock Data

The application includes comprehensive mock data for demonstration purposes:

### Initial State Values

```typescript
const INITIAL_STATE = {
  userPoints: 3450,
  energy: 75,
  maxEnergy: 100,
  claimablePoints: 11450,
  dailyClaimed: 40,
  dailyClaimLimit: 64,
  adsWatched: 23,
  dailyAdLimit: 40,
  guildName: "Crypto Warriors",
  guildRank: 8,
  guildPoints: 456789,
  userGuildContribution: 1450,
  userGuildRank: 45,
  monthlyPoints: 7000,
  monthlyPoolTotal: 42350,
  estimatedEarnings: 38.50
};
```

### Sample Chat Messages

```typescript
const SAMPLE_MESSAGES = [
  {
    id: '1',
    type: 'ai',
    content: 'Hello! I\'m your AI finance tutor. What would you like to learn about today?',
    timestamp: new Date(Date.now() - 300000)
  },
  {
    id: '2',
    type: 'user',
    content: 'Can you explain what DeFi is?',
    timestamp: new Date(Date.now() - 240000)
  },
  {
    id: '3',
    type: 'ai',
    content: 'DeFi stands for Decentralized Finance. It refers to financial services built on blockchain technology...',
    timestamp: new Date(Date.now() - 180000),
    pointsEarned: 15
  }
];
```

### Sample Leaderboard

```typescript
const SAMPLE_LEADERBOARD = [
  { userId: '1', username: 'CryptoKing', points: 12450, rank: 1, isCurrentUser: false },
  { userId: '2', username: 'BlockchainPro', points: 11230, rank: 2, isCurrentUser: false },
  { userId: '3', username: 'DeFiMaster', points: 9870, rank: 3, isCurrentUser: false },
  { userId: '4', username: 'TokenTrader', points: 8560, rank: 4, isCurrentUser: false },
  { userId: '5', username: 'You', points: 1450, rank: 45, isCurrentUser: true }
];
```

### Sample Ad Queue

```typescript
const SAMPLE_AD_QUEUE = [
  { id: 'ad1', title: 'Crypto Exchange Promo', duration: 15, energyReward: 50, pointsReward: 30 },
  { id: 'ad2', title: 'NFT Marketplace Launch', duration: 20, energyReward: 60, pointsReward: 40 },
  { id: 'ad3', title: 'DeFi Protocol Update', duration: 10, energyReward: 40, pointsReward: 25 }
];
```

### Sample Studio Campaigns

```typescript
const SAMPLE_CAMPAIGNS = [
  {
    id: 'camp1',
    title: 'Learn & Earn: Bitcoin Basics',
    description: 'Complete lessons to earn 2x points',
    bonusMultiplier: 2.0,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'camp2',
    title: 'Guild Wars: Top 10 Bonus',
    description: 'Extra rewards for top guilds',
    bonusMultiplier: 1.5,
    expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
  }
];
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I identified several areas of redundancy:

1. **Initial state properties (8.2-8.8)** can be combined into a single comprehensive initialization property
2. **UI element existence tests** (many "SHALL display" criteria) are better tested as examples rather than properties
3. **Animation timing properties (7.1-7.5)** are edge cases that will be handled by the animation library configuration
4. **Design system properties (9.1-9.7)** are better tested as examples since they're static configuration
5. **State update properties** across different features can be generalized into broader state management properties

The following properties focus on universal behaviors that should hold across all inputs and interactions:

### Navigation Properties

**Property 1: Screen Navigation Preserves State**

*For any* screen transition, when a user navigates from Screen A to Screen B and back to Screen A, all state values on Screen A should remain unchanged from before the navigation.

**Validates: Requirements 1.5**

**Property 2: Navigation Updates Current Screen**

*For any* navigation action (button click, back button, quick action), the currentScreen state variable should update to reflect the target screen within one render cycle.

**Validates: Requirements 1.3, 8.1**

### Chat Interface Properties

**Property 3: Message Submission Adds to History**

*For any* non-empty message content, when a user submits the message through the chat interface, the message should appear in the conversation history with correct type ('user'), timestamp, and content.

**Validates: Requirements 3.5**

**Property 4: Message Submission Clears Input**

*For any* valid message submission, the chat input field should be cleared (empty string) immediately after submission.

**Validates: Requirements 3.8**

**Property 5: Low Energy Prevents Chat**

*For any* energy value less than 10, attempting to send a chat message should display the energy low modal and prevent the message from being sent.

**Validates: Requirements 3.9**

**Property 6: Chat Interaction Updates State**

*For any* completed chat interaction, the user's energy should decrease by the interaction cost and the user's points should increase by the points earned.

**Validates: Requirements 3.10**

**Property 7: AI Messages Display Points Badge**

*For any* AI message with a pointsEarned value greater than zero, the message should display a points earned badge showing the correct point value.

**Validates: Requirements 3.6**

### Ad Watching Properties

**Property 8: Ad Completion Updates Counters**

*For any* ad completion event, the adsWatched counter should increment by 1, energy should increase by the ad's energyReward, and points should increase by the ad's pointsReward.

**Validates: Requirements 4.9**

**Property 9: Daily Limit Disables Button**

*For any* state where adsWatched equals or exceeds dailyAdLimit, the "Watch Next Ad" button should be disabled and display a completion message.

**Validates: Requirements 4.10**

**Property 10: Ad Timer Enables Skip**

*For any* ad playback, when the skip timer reaches zero, the skip/close button should transition from disabled to enabled state.

**Validates: Requirements 4.7**

**Property 11: Milestone Completion Shows Checkmarks**

*For any* milestone where adsWatched is greater than or equal to the milestone threshold, the milestone should display a checkmark icon instead of a locked icon.

**Validates: Requirements 4.2**

### Guild Properties

**Property 12: Guild Points Update All Displays**

*For any* change to guildPoints state, all guild-related UI elements (header card, performance card, leaderboard) should reflect the updated value within one render cycle.

**Validates: Requirements 5.6**

**Property 13: Top Three Show Medals**

*For any* leaderboard entry with rank 1, 2, or 3, the entry should display a medal icon (gold for 1st, silver for 2nd, bronze for 3rd).

**Validates: Requirements 5.4**

**Property 14: Current User Highlighted**

*For any* leaderboard display, the entry where isCurrentUser is true should have distinct visual styling (highlight) compared to other entries.

**Validates: Requirements 5.7**

**Property 15: Chat Preview Shows Recent Messages**

*For any* guild chat message array, the chat preview should display only the 3 most recent messages (last 3 elements of the array).

**Validates: Requirements 5.5**

### Rewards and Claiming Properties

**Property 16: Positive Claimable Enables Button**

*For any* claimablePoints value greater than zero, the claim button should be enabled; for claimablePoints equal to zero, the button should be disabled.

**Validates: Requirements 6.4**

**Property 17: Claim Resets Claimable Points**

*For any* successful claim confirmation, the claimablePoints should be set to zero and a new entry should be added to the claim history with the claimed amount.

**Validates: Requirements 6.9**

**Property 18: Reward Selection Highlights Option**

*For any* reward option selection on the claim selection screen, the selected option should be visually highlighted with a radio button indicator, and previously selected options should be deselected.

**Validates: Requirements 6.8**

### State Management Properties

**Property 19: State Changes Trigger UI Updates**

*For any* state variable change (points, energy, screen, etc.), all UI elements that depend on that state should re-render with the updated value within one render cycle.

**Validates: Requirements 8.9**

**Property 20: State Persists During Session**

*For any* state variable update, the new value should remain unchanged until explicitly updated again by user interaction or system event.

**Validates: Requirements 8.10**

### Interactive Feedback Properties

**Property 21: Button Press Provides Feedback**

*For any* button click event, the button should provide immediate visual feedback through a scale animation (scale to 0.95) during the press.

**Validates: Requirements 10.1**

**Property 22: Empty Lists Show Empty State**

*For any* list or collection that is empty (length === 0), the UI should display an empty state message instead of an empty list container.

**Validates: Requirements 10.5**

**Property 23: Errors Display Error State**

*For any* error condition that occurs during an operation, the system should display an error state with a descriptive message and a retry button.

**Validates: Requirements 10.4**

**Property 24: Points Earned Shows Badge**

*For any* action that awards points (chat response, ad completion, etc.), a points earned badge should appear with the correct point value and confetti animation.

**Validates: Requirements 7.6**

### Accessibility Properties

**Property 25: Interactive Elements Have Touch Targets**

*For any* interactive element (button, link, input), the element should have a minimum touch target size of 44px × 44px to ensure accessibility.

**Validates: Requirements 10.8**

**Property 26: Interactive Elements Have ARIA Labels**

*For any* interactive element that doesn't have visible text (icon buttons, etc.), the element should have an appropriate ARIA label for screen readers.

**Validates: Requirements 11.7**

**Property 27: Keyboard Navigation Supported**

*For any* interactive element, the element should be reachable and operable via keyboard navigation (Tab key and Enter/Space keys).

**Validates: Requirements 11.3**

## Error Handling

### Error Categories

1. **State Validation Errors**: Invalid state transitions or values
2. **User Input Errors**: Invalid or malformed user input
3. **Boundary Errors**: Exceeding limits (daily ad limit, energy maximum, etc.)
4. **Animation Errors**: Failed animations or timing issues

### Error Handling Strategies

#### State Validation

- **Validation**: All state updates validate new values before applying
- **Bounds Checking**: Numeric values checked against min/max bounds
- **Type Safety**: TypeScript interfaces enforce type correctness
- **Fallback Values**: Invalid states fall back to safe defaults

Example:
```typescript
const updateEnergy = (newEnergy: number) => {
  // Validate bounds
  const validEnergy = Math.max(0, Math.min(maxEnergy, newEnergy));
  setEnergy(validEnergy);
};
```

#### User Input Validation

- **Empty Input**: Prevent submission of empty messages
- **Length Limits**: Enforce maximum input lengths
- **Sanitization**: Clean user input before processing
- **Visual Feedback**: Show validation errors inline

Example:
```typescript
const handleSendMessage = () => {
  const trimmed = chatInput.trim();
  if (trimmed.length === 0) {
    // Show error: "Message cannot be empty"
    return;
  }
  if (trimmed.length > 500) {
    // Show error: "Message too long (max 500 characters)"
    return;
  }
  // Process message
};
```

#### Boundary Conditions

- **Daily Limits**: Disable actions when limits reached
- **Energy Depletion**: Show modal when energy too low
- **Maximum Values**: Cap values at defined maximums
- **Minimum Values**: Prevent negative values

Example:
```typescript
const watchAd = () => {
  if (adsWatched >= dailyAdLimit) {
    showToast("Daily ad limit reached. Come back tomorrow!", "info");
    return;
  }
  if (energy >= maxEnergy) {
    showToast("Energy already at maximum", "info");
    return;
  }
  // Proceed with ad
};
```

#### Animation Failures

- **Graceful Degradation**: If animations fail, show final state immediately
- **Timeout Protection**: Animations have maximum duration timeouts
- **Fallback Rendering**: Static rendering if animation library fails
- **Error Boundaries**: React error boundaries catch rendering errors

### Error Display Patterns

1. **Toast Notifications**: Temporary messages for non-critical errors
2. **Inline Validation**: Real-time feedback on input fields
3. **Modal Dialogs**: Blocking errors that require user acknowledgment
4. **Empty States**: Friendly messages when no data available
5. **Error States**: Retry buttons for recoverable errors

### Error Recovery

- **Retry Mechanisms**: Failed operations can be retried
- **State Reset**: Option to reset to initial state if corrupted
- **Partial Success**: Handle partial operation success gracefully
- **User Guidance**: Clear instructions on how to resolve errors

## Testing Strategy

### Dual Testing Approach

The AI Training Platform requires both unit testing and property-based testing for comprehensive coverage:

- **Unit Tests**: Verify specific examples, edge cases, and error conditions
- **Property Tests**: Verify universal properties across all inputs

Both testing approaches are complementary and necessary. Unit tests catch concrete bugs in specific scenarios, while property tests verify general correctness across a wide range of inputs.

### Unit Testing Focus

Unit tests should focus on:

1. **Specific Examples**: Concrete scenarios that demonstrate correct behavior
   - Initial render shows Home Dashboard
   - Clicking "Chat AI" navigates to chat screen
   - Sending a message adds it to history

2. **Edge Cases**: Boundary conditions and special cases
   - Energy exactly at 10 (boundary for low energy modal)
   - Ads watched exactly at daily limit
   - Empty message submission attempt
   - Claimable points exactly at zero

3. **Error Conditions**: Error handling and validation
   - Invalid state transitions
   - Malformed user input
   - Exceeded limits

4. **Integration Points**: Component interactions
   - Navigation between screens
   - State updates across components
   - Modal and toast triggering

### Property-Based Testing Focus

Property tests should focus on:

1. **Universal Properties**: Rules that hold for all valid inputs
   - Any message submission clears input field
   - Any ad completion increments counters correctly
   - Any state change triggers UI update

2. **Invariants**: Properties that remain constant
   - Energy never exceeds maxEnergy
   - Points never decrease (only increase)
   - Ads watched never exceeds daily limit

3. **State Transitions**: Valid state changes
   - Any navigation preserves previous screen state
   - Any claim resets claimable points to zero

4. **Comprehensive Input Coverage**: Test across many generated inputs
   - Random message contents
   - Random point values
   - Random energy levels

### Property-Based Testing Configuration

**Library Selection**: Use `@fast-check/jest` for TypeScript/React property-based testing

**Test Configuration**:
- Minimum 100 iterations per property test (due to randomization)
- Each property test references its design document property
- Tag format: `// Feature: ai-training-platform, Property {number}: {property_text}`

**Example Property Test Structure**:

```typescript
import fc from 'fast-check';

describe('Property Tests: Chat Interface', () => {
  // Feature: ai-training-platform, Property 3: Message Submission Adds to History
  it('should add any non-empty message to conversation history', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 500 }),
        (messageContent) => {
          const initialLength = messages.length;
          sendMessage(messageContent);
          expect(messages.length).toBe(initialLength + 1);
          expect(messages[messages.length - 1].content).toBe(messageContent);
          expect(messages[messages.length - 1].type).toBe('user');
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: ai-training-platform, Property 4: Message Submission Clears Input
  it('should clear input field after any valid message submission', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 500 }),
        (messageContent) => {
          setChatInput(messageContent);
          sendMessage(messageContent);
          expect(chatInput).toBe('');
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Testing Coverage Goals

- **Unit Tests**: 80%+ code coverage
- **Property Tests**: All 27 correctness properties implemented
- **Integration Tests**: All screen transitions and user flows
- **Accessibility Tests**: ARIA labels, keyboard navigation, contrast ratios

### Test Organization

```
tests/
├── unit/
│   ├── screens/
│   │   ├── HomeDashboard.test.tsx
│   │   ├── AIChatInterface.test.tsx
│   │   ├── WatchAdsScreen.test.tsx
│   │   ├── GuildDashboard.test.tsx
│   │   └── RewardsClaimScreen.test.tsx
│   ├── components/
│   │   ├── AnimatedCounter.test.tsx
│   │   ├── ProgressBar.test.tsx
│   │   ├── Modal.test.tsx
│   │   └── Toast.test.tsx
│   └── state/
│       └── stateManagement.test.tsx
├── property/
│   ├── navigation.property.test.tsx
│   ├── chat.property.test.tsx
│   ├── ads.property.test.tsx
│   ├── guild.property.test.tsx
│   ├── rewards.property.test.tsx
│   ├── state.property.test.tsx
│   └── accessibility.property.test.tsx
└── integration/
    └── userFlows.test.tsx
```

### Mock Data for Testing

All tests use consistent mock data defined in a shared test utilities file:

```typescript
// testUtils.ts
export const mockInitialState = {
  userPoints: 3450,
  energy: 75,
  maxEnergy: 100,
  claimablePoints: 11450,
  // ... all other initial values
};

export const mockMessages = [
  // Sample chat messages
];

export const mockLeaderboard = [
  // Sample leaderboard entries
];

// ... other mock data
```

### Performance Testing

While not part of automated tests, manual performance validation should verify:

- Animations run at 60fps
- Screen transitions complete within 300ms
- State updates reflect in UI within 100ms
- No memory leaks during extended use
- Smooth scrolling in message and campaign lists

### Accessibility Testing

Automated accessibility tests should verify:

- Color contrast ratios (WCAG AA compliance)
- ARIA labels on interactive elements
- Keyboard navigation functionality
- Focus indicators visibility
- Touch target sizes (minimum 44px × 44px)

Use `@testing-library/jest-dom` and `jest-axe` for automated accessibility testing.

## Implementation Notes

### Technology Stack

- **React**: 18.x (with hooks)
- **TypeScript**: For type safety (optional but recommended)
- **Tailwind CSS**: For styling
- **lucide-react**: For icons
- **framer-motion**: For animations (chosen for ease of use and comprehensive features)
- **@fast-check/jest**: For property-based testing

### Code Organization

The single component should be organized into clear sections:

1. **Imports**: All dependencies at top
2. **Type Definitions**: Interfaces and types
3. **Mock Data**: All sample data constants
4. **Main Component**: AITrainingPlatformApp
5. **State Initialization**: All useState hooks
6. **Event Handlers**: All interaction functions
7. **Screen Components**: Individual screen render functions
8. **Shared Components**: Reusable UI components
9. **Main Render**: Conditional screen rendering and layout

### Animation Implementation

Using framer-motion for all animations:

```typescript
import { motion, AnimatePresence } from 'framer-motion';

// Screen transitions
<AnimatePresence mode="wait">
  <motion.div
    key={currentScreen}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    {renderCurrentScreen()}
  </motion.div>
</AnimatePresence>

// Number counter animation
<motion.span
  key={userPoints}
  initial={{ scale: 1.2, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ type: 'spring', duration: 0.8 }}
>
  {userPoints.toLocaleString()}
</motion.span>

// Button press feedback
<motion.button
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.1 }}
>
  Click Me
</motion.button>
```

### Responsive Considerations

While optimized for iPhone 14 Pro (393px × 852px), the component should:

- Use fixed container width/height for demo consistency
- Center the mobile viewport on larger screens
- Maintain aspect ratio and layout integrity
- Use relative units (rem, %) within the mobile container

### Performance Optimizations

1. **Memoization**: Use `useMemo` for expensive calculations
2. **Callback Stability**: Use `useCallback` for event handlers passed to children
3. **Lazy Rendering**: Render only the current screen (not all screens)
4. **Animation Performance**: Use CSS transforms (translate, scale) for animations
5. **List Virtualization**: Not needed for small lists in demo

### Browser Compatibility

Target modern browsers with ES6+ support:
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

No IE11 support required for demo purposes.

### Deployment Considerations

The component should be:
- Self-contained (no external API calls)
- Immediately renderable (no build step for demo)
- Embeddable in any React application
- Exportable as standalone HTML file with React CDN

### Future Enhancements (Out of Scope for Demo)

- Backend API integration
- Real-time guild chat
- Actual ad video playback
- User authentication
- Data persistence (localStorage/database)
- Push notifications
- Social sharing features
- Analytics tracking
