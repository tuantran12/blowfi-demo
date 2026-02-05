/**
 * Mock Data for AI Training Platform
 * 
 * This file contains all sample data used for demonstration purposes.
 * Requirements: 12.6
 */

import {
  Message,
  LeaderboardEntry,
  ClaimEntry,
  PointsBreakdown,
  AdCampaign,
  StudioCampaign,
  GuildChatMessage,
  Milestone,
  RewardOption,
} from './types';

/**
 * Initial state values
 * Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8
 */
export const INITIAL_STATE = {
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
  estimatedEarnings: 38.50,
};

/**
 * Sample chat messages
 * Requirements: 3.1, 3.2, 3.3, 3.4
 */
export const SAMPLE_MESSAGES: Message[] = [
  {
    id: '1',
    type: 'ai',
    content: 'Hello! I\'m your AI finance tutor. What would you like to learn about today?',
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: '2',
    type: 'user',
    content: 'Can you explain what DeFi is?',
    timestamp: new Date(Date.now() - 240000),
  },
  {
    id: '3',
    type: 'ai',
    content: 'DeFi stands for Decentralized Finance. It refers to financial services built on blockchain technology that operate without traditional intermediaries like banks. Key features include transparency, accessibility, and programmability through smart contracts.',
    timestamp: new Date(Date.now() - 180000),
    pointsEarned: 15,
  },
  {
    id: '4',
    type: 'user',
    content: 'That\'s interesting! How does it differ from traditional finance?',
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: '5',
    type: 'ai',
    content: 'Great question! Traditional finance relies on centralized institutions, while DeFi uses decentralized protocols. This means: 1) No middlemen needed, 2) 24/7 availability, 3) Global access, 4) Transparent transactions, and 5) Programmable money through smart contracts.',
    timestamp: new Date(Date.now() - 60000),
    pointsEarned: 20,
  },
];

/**
 * Sample leaderboard data
 * Requirements: 5.4
 */
export const SAMPLE_LEADERBOARD: LeaderboardEntry[] = [
  {
    userId: '1',
    username: 'CryptoKing',
    points: 12450,
    rank: 1,
    isCurrentUser: false,
  },
  {
    userId: '2',
    username: 'BlockchainPro',
    points: 11230,
    rank: 2,
    isCurrentUser: false,
  },
  {
    userId: '3',
    username: 'DeFiMaster',
    points: 9870,
    rank: 3,
    isCurrentUser: false,
  },
  {
    userId: '4',
    username: 'TokenTrader',
    points: 8560,
    rank: 4,
    isCurrentUser: false,
  },
  {
    userId: '5',
    username: 'NFTCollector',
    points: 7340,
    rank: 5,
    isCurrentUser: false,
  },
  {
    userId: 'current',
    username: 'You',
    points: 1450,
    rank: 45,
    isCurrentUser: true,
  },
];

/**
 * Sample ad queue
 * Requirements: 4.5
 */
export const SAMPLE_AD_QUEUE: AdCampaign[] = [
  {
    id: 'ad1',
    title: 'Crypto Exchange Promo',
    duration: 15,
    energyReward: 50,
    pointsReward: 30,
  },
  {
    id: 'ad2',
    title: 'NFT Marketplace Launch',
    duration: 20,
    energyReward: 60,
    pointsReward: 40,
  },
  {
    id: 'ad3',
    title: 'DeFi Protocol Update',
    duration: 10,
    energyReward: 40,
    pointsReward: 25,
  },
  {
    id: 'ad4',
    title: 'Web3 Gaming Platform',
    duration: 15,
    energyReward: 50,
    pointsReward: 35,
  },
  {
    id: 'ad5',
    title: 'Blockchain Security Tool',
    duration: 12,
    energyReward: 45,
    pointsReward: 28,
  },
];

/**
 * Sample studio campaigns
 * Requirements: 2.9
 */
export const SAMPLE_CAMPAIGNS: StudioCampaign[] = [
  {
    id: 'camp1',
    title: 'Learn & Earn: Bitcoin Basics',
    description: 'Complete lessons to earn 2x points',
    bonusMultiplier: 2.0,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'camp2',
    title: 'Guild Wars: Top 10 Bonus',
    description: 'Extra rewards for top guilds',
    bonusMultiplier: 1.5,
    expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'camp3',
    title: 'Referral Boost Week',
    description: 'Get 3x points for referrals',
    bonusMultiplier: 3.0,
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  },
];

/**
 * Sample guild chat messages
 * Requirements: 5.5
 */
export const SAMPLE_GUILD_CHAT: GuildChatMessage[] = [
  {
    id: 'gc1',
    username: 'CryptoKing',
    content: 'Great work everyone! We\'re climbing the ranks!',
    timestamp: new Date(Date.now() - 180000),
  },
  {
    id: 'gc2',
    username: 'BlockchainPro',
    content: 'Let\'s push for top 5 this month! 💪',
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: 'gc3',
    username: 'DeFiMaster',
    content: 'Just earned 500 points from the new campaign!',
    timestamp: new Date(Date.now() - 60000),
  },
];

/**
 * Sample claim history
 * Requirements: 6.6
 */
export const SAMPLE_CLAIM_HISTORY: ClaimEntry[] = [
  {
    id: 'claim1',
    date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    amount: 8500,
    rewardType: 'Gift Card',
    status: 'completed',
  },
  {
    id: 'claim2',
    date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
    amount: 12300,
    rewardType: 'Partner Rewards',
    status: 'completed',
  },
  {
    id: 'claim3',
    date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
    amount: 6750,
    rewardType: 'Platform Credits',
    status: 'completed',
  },
];

/**
 * Points breakdown
 * Requirements: 6.2
 */
export const SAMPLE_POINTS_BREAKDOWN: PointsBreakdown = {
  personalFarming: 1850,
  guildBonuses: 920,
  campaigns: 480,
  referrals: 200,
};

/**
 * Ad watching milestones
 * Requirements: 4.2
 */
export const AD_MILESTONES: Milestone[] = [
  {
    threshold: 10,
    reward: '+100 Bonus Points',
    completed: true,
  },
  {
    threshold: 20,
    reward: '+50 Energy',
    completed: true,
  },
  {
    threshold: 30,
    reward: '+200 Bonus Points',
    completed: false,
  },
  {
    threshold: 40,
    reward: 'Premium Badge',
    completed: false,
  },
];

/**
 * Reward options for claiming
 * Requirements: 6.7
 */
export const REWARD_OPTIONS: RewardOption[] = [
  {
    id: 'giftcard',
    type: 'Gift Card',
    title: 'Digital Gift Card',
    description: 'Redeem as gift cards',
    icon: 'DollarSign',
  },
  {
    id: 'partner',
    type: 'Partner Rewards',
    title: 'Partner Rewards',
    description: 'Get bonus rewards from partners',
    icon: 'Coins',
  },
  {
    id: 'credits',
    type: 'Platform Credits',
    title: 'Platform Credits',
    description: 'In-app credits with 10% bonus',
    icon: 'Zap',
  },
];
