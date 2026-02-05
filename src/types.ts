/**
 * Type Definitions for AI Training Platform
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * Requirements: 12.1, 12.3
 */

/**
 * Main application state interface
 * Centralizes all state variables for the app
 */
export interface AppState {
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

/**
 * Chat message interface
 * Represents a single message in the chat conversation
 */
export interface Message {
  id: string;              // Unique identifier (UUID)
  type: 'user' | 'ai';     // Message sender type
  content: string;         // Message text content
  timestamp: Date;         // When message was sent
  pointsEarned?: number;   // Points awarded (AI messages only)
}

/**
 * Leaderboard entry interface
 * Represents a user's position in the guild leaderboard
 */
export interface LeaderboardEntry {
  userId: string;          // User identifier
  username: string;        // Display name
  points: number;          // Contribution points
  rank: number;            // Position in leaderboard (1-based)
  avatar?: string;         // Optional avatar URL
  isCurrentUser: boolean;  // Highlight flag
}

/**
 * Claim entry interface
 * Represents a historical claim transaction
 */
export interface ClaimEntry {
  id: string;              // Unique identifier
  date: Date;              // Claim date
  amount: number;          // Points claimed
  rewardType: 'Gift Card' | 'Partner Rewards' | 'Platform Credits';
  status: 'completed' | 'pending' | 'failed';
}

/**
 * Points breakdown interface
 * Shows sources of earned points
 */
export interface PointsBreakdown {
  personalFarming: number;  // Points from chat interactions
  guildBonuses: number;     // Points from guild participation
  campaigns: number;        // Points from studio campaigns
  referrals: number;        // Points from referral program
}

/**
 * Ad campaign interface
 * Represents an advertisement that can be watched
 */
export interface AdCampaign {
  id: string;              // Unique identifier
  title: string;           // Ad title
  duration: number;        // Duration in seconds
  energyReward: number;    // Energy earned
  pointsReward: number;    // Points earned
  thumbnailUrl?: string;   // Optional thumbnail
}

/**
 * Studio campaign interface
 * Represents a promotional campaign with bonus rewards
 */
export interface StudioCampaign {
  id: string;              // Unique identifier
  title: string;           // Campaign title
  description: string;     // Campaign description
  bonusMultiplier: number; // Points multiplier (e.g., 1.5x)
  imageUrl?: string;       // Optional campaign image
  expiresAt: Date;         // Campaign end date
}

/**
 * Guild chat message interface
 * Represents a message in guild chat
 */
export interface GuildChatMessage {
  id: string;              // Unique identifier
  username: string;        // Sender's username
  content: string;         // Message content
  timestamp: Date;         // When message was sent
}

/**
 * Milestone interface
 * Represents an ad watching milestone
 */
export interface Milestone {
  threshold: number;       // Number of ads required
  reward: string;          // Reward description
  completed: boolean;      // Whether milestone is reached
}

/**
 * Reward option interface
 * Represents a claimable reward type
 */
export interface RewardOption {
  id: string;
  type: 'Gift Card' | 'Partner Rewards' | 'Platform Credits';
  title: string;
  description: string;
  icon: string;
}
