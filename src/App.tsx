/**
 * AI Training Platform Mobile App Demo
 * 
 * A fully functional React component demonstrating a gamified learning platform
 * where users chat with AI about finance, watch advertisements to earn energy,
 * compete in guilds, and claim monthly rewards.
 * 
 * Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.7, 12.8, 12.9, 12.10
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  MessageSquare,
  Play,
  Users,
  Gift,
  Wallet,
  Bell,
  Send,
  Paperclip,
  ArrowLeft,
  Zap,
  Trophy,
  TrendingUp,
  DollarSign,
  Coins,
  Check,
  Lock,
  Medal,
  X,
  ChevronRight,
} from 'lucide-react';

// Import shared components
import AnimatedCounter from './components/AnimatedCounter';
import ProgressBar from './components/ProgressBar';
import Button from './components/Button';

// Import types and mock data
import type {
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

// Import assets
import backgroundImage from './assets/Background.png';
import characterImage from './assets/Nhân vật.png';

import {
  INITIAL_STATE,
  SAMPLE_MESSAGES,
  SAMPLE_LEADERBOARD,
  SAMPLE_AD_QUEUE,
  SAMPLE_CAMPAIGNS,
  SAMPLE_GUILD_CHAT,
  SAMPLE_CLAIM_HISTORY,
  SAMPLE_POINTS_BREAKDOWN,
  AD_MILESTONES,
  REWARD_OPTIONS,
} from './mockData';

/**
 * Main App Component
 * 
 * This is the root component that contains all application logic and UI.
 * It uses React hooks for state management and framer-motion for animations.
 */
const AITrainingPlatformApp: React.FC = () => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================
  // Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8

  // Navigation state
  const [currentScreen, setCurrentScreen] = useState<'home' | 'chat' | 'ads' | 'guild' | 'rewards' | 'claim-selection'>('home');

  // User data state
  const [userPoints, setUserPoints] = useState(INITIAL_STATE.userPoints);
  const [energy, setEnergy] = useState(INITIAL_STATE.energy);
  const [maxEnergy] = useState(INITIAL_STATE.maxEnergy);
  const [claimablePoints, setClaimablePoints] = useState(INITIAL_STATE.claimablePoints);

  // Daily progress state
  const [dailyClaimed, setDailyClaimed] = useState(INITIAL_STATE.dailyClaimed);
  const [dailyClaimLimit] = useState(INITIAL_STATE.dailyClaimLimit);
  const [adsWatched, setAdsWatched] = useState(INITIAL_STATE.adsWatched);
  const [dailyAdLimit] = useState(INITIAL_STATE.dailyAdLimit);

  // Guild data state
  const [guildName] = useState(INITIAL_STATE.guildName);
  const [guildRank] = useState(INITIAL_STATE.guildRank);
  const [guildPoints] = useState(INITIAL_STATE.guildPoints);
  const [userGuildContribution] = useState(INITIAL_STATE.userGuildContribution);
  const [userGuildRank] = useState(INITIAL_STATE.userGuildRank);

  // Monthly data state
  const [monthlyPoints] = useState(INITIAL_STATE.monthlyPoints);
  const [monthlyPoolTotal] = useState(INITIAL_STATE.monthlyPoolTotal);
  const [estimatedEarnings] = useState(INITIAL_STATE.estimatedEarnings);

  // UI state
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Chat state
  const [chatMessages, setChatMessages] = useState<Message[]>(SAMPLE_MESSAGES);
  const [chatInput, setChatInput] = useState('');

  // Additional state for features
  const [selectedReward, setSelectedReward] = useState<string | null>(null);
  const [adTimer, setAdTimer] = useState(0);
  const [isPlayingAd, setIsPlayingAd] = useState(false);

  // Ref for auto-scrolling chat messages
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (messagesEndRef.current && typeof messagesEndRef.current.scrollIntoView === 'function') {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================

  /**
   * Navigate to a different screen
   * Requirements: 1.3, 8.1
   */
  const navigateToScreen = useCallback((screen: typeof currentScreen) => {
    setCurrentScreen(screen);
  }, []);

  /**
   * Show a toast notification
   * Requirements: 7.5
   */
  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  /**
   * Handle sending a chat message
   * Requirements: 3.5, 3.8, 3.10
   */
  const handleSendMessage = useCallback(() => {
    const trimmedInput = chatInput.trim();
    
    // Validate non-empty input
    if (trimmedInput.length === 0) {
      return;
    }

    // Check if energy is too low (< 10)
    // Requirements: 3.9
    if (energy < 10) {
      setModalType('energy-low');
      setShowModal(true);
      return;
    }

    // Add user message to chat
    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      type: 'user',
      content: trimmedInput,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    
    // Clear input field
    setChatInput('');

    // Deduct energy (10 per message)
    const energyCost = 10;
    setEnergy((prev) => Math.max(0, prev - energyCost));

    // Simulate AI response after a delay
    setTimeout(() => {
      const pointsEarned = Math.floor(Math.random() * 10) + 15; // 15-24 points
      
      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        type: 'ai',
        content: generateAIResponse(trimmedInput),
        timestamp: new Date(),
        pointsEarned,
      };

      setChatMessages((prev) => [...prev, aiMessage]);
      
      // Add points to user total
      setUserPoints((prev) => prev + pointsEarned);
    }, 1000 + Math.random() * 1000); // 1-2 second delay
  }, [chatInput, energy]);

  /**
   * Generate a simulated AI response
   * This is a simple mock function for demo purposes
   */
  const generateAIResponse = (userInput: string): string => {
    const responses = [
      "That's a great question! In finance, understanding the fundamentals is key to making informed decisions.",
      "Let me explain that concept. It's important to consider both the risks and rewards in any financial strategy.",
      "Excellent point! This relates to several key principles in modern finance and investment theory.",
      "I'm glad you asked about that. This is a crucial topic for anyone interested in financial literacy.",
      "That's an interesting perspective. Let's explore how this applies to real-world financial scenarios.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  /**
   * Handle watching an ad
   * Requirements: 4.4, 4.6, 4.7, 4.8, 4.9
   */
  const handleWatchAd = useCallback(() => {
    const nextAd = SAMPLE_AD_QUEUE[0];
    if (!nextAd || adsWatched >= dailyAdLimit) {
      return;
    }

    // Start ad playback
    setIsPlayingAd(true);
    setAdTimer(nextAd.duration);
    setShowModal(true);
    setModalType('ad-playing');

    // Countdown timer
    const timerInterval = setInterval(() => {
      setAdTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Store interval ID for cleanup
    return () => clearInterval(timerInterval);
  }, [adsWatched, dailyAdLimit]);

  /**
   * Handle skipping/completing an ad
   * Requirements: 4.7, 4.8, 4.9
   */
  const handleCompleteAd = useCallback(() => {
    const nextAd = SAMPLE_AD_QUEUE[0];
    if (!nextAd) return;

    // Update counters
    setAdsWatched((prev) => prev + 1);
    setEnergy((prev) => Math.min(maxEnergy, prev + nextAd.energyReward));
    setUserPoints((prev) => prev + nextAd.pointsReward);

    // Close modal
    setIsPlayingAd(false);
    setShowModal(false);
    setModalType(null);

    // Show success toast
    showToast(`+${nextAd.energyReward} Energy, +${nextAd.pointsReward} Points!`);
  }, [maxEnergy, showToast]);

  // ============================================================================
  // RENDER METHODS
  // ============================================================================

  /**
   * Render Home Dashboard Screen
   * Requirements: 2.1, 2.2, 2.4, 2.5, 2.7, 2.8, 2.9
   */
  const renderHomeDashboard = () => {
    return (
      <div className="relative flex flex-col h-full overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        </div>

        {/* Content with relative positioning */}
        <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-12 pb-4">
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 shadow-2xl">
            <Wallet className="w-4 h-4 text-primary" />
            <span className="text-white text-sm font-semibold">
              <AnimatedCounter value={userPoints} format={(n) => n.toLocaleString()} />
            </span>
          </div>
          <button
            className="relative p-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-4">
          {/* Large Points Card with Character */}
          <div className="relative bg-gradient-to-br from-primary to-secondary rounded-card p-6 shadow-2xl overflow-hidden">
            {/* Character Image */}
            <div className="absolute right-0 bottom-0 w-32 h-32 opacity-30">
              <img 
                src={characterImage} 
                alt="AI Character" 
                className="w-full h-full object-contain"
              />
            </div>
            
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-2">Total Points</p>
              <h1 className="text-white text-h1 font-bold">
                <AnimatedCounter value={userPoints} format={(n) => n.toLocaleString()} />
              </h1>
              <p className="text-white/60 text-xs mt-2">Keep learning to earn more!</p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => navigateToScreen('chat')}
              className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-button p-4 flex flex-col items-center gap-2 hover:bg-glass-border transition-colors"
              aria-label="Chat with AI"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xs font-medium">Chat AI</span>
            </button>

            <button
              onClick={() => navigateToScreen('ads')}
              className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-button p-4 flex flex-col items-center gap-2 hover:bg-glass-border transition-colors"
              aria-label="Watch Ads"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xs font-medium">Watch Ads</span>
            </button>

            <button
              onClick={() => navigateToScreen('guild')}
              className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-button p-4 flex flex-col items-center gap-2 hover:bg-glass-border transition-colors"
              aria-label="My Guild"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xs font-medium">My Guild</span>
            </button>
          </div>

          {/* Energy Status Card */}
          <div className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-card p-4 shadow-glass">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-semibold">Energy</span>
              </div>
              <span className="text-white text-sm">
                <AnimatedCounter value={energy} /> / {maxEnergy}
              </span>
            </div>
            <ProgressBar
              current={energy}
              max={maxEnergy}
              color="bg-gradient-to-r from-yellow-400 to-orange-500"
              showLabel={false}
              height="h-3"
            />
          </div>

          {/* Guild Status Card */}
          <div className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-card p-4 shadow-glass">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{guildName}</h3>
                  <p className="text-gray-400 text-xs">Your Guild</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full px-3 py-1">
                  <span className="text-dark-bg text-xs font-bold">TOP {guildRank}</span>
                </div>
                <Trophy className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
          </div>

          {/* Monthly Pool Card */}
          <div className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-card p-4 shadow-glass">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-white font-semibold">Monthly Pool</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-xs mb-1">Total Pool</p>
                <p className="text-white text-xl font-bold">
                  <AnimatedCounter value={monthlyPoolTotal} format={(n) => `$${n.toLocaleString()}`} />
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs mb-1">Your Estimate</p>
                <p className="text-green-400 text-xl font-bold">
                  <AnimatedCounter value={estimatedEarnings} format={(n) => `$${n.toFixed(2)}`} />
                </p>
              </div>
            </div>
          </div>

          {/* Studio Campaigns Carousel */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-semibold">Studio Campaigns</h3>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {SAMPLE_CAMPAIGNS.map((campaign) => (
                <div
                  key={campaign.id}
                  className="flex-shrink-0 w-64 bg-gradient-to-br from-purple-600 to-pink-600 rounded-card p-4 shadow-glass"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-white/20 rounded-full px-3 py-1">
                      <span className="text-white text-xs font-bold">{campaign.bonusMultiplier}x</span>
                    </div>
                    <Zap className="w-5 h-5 text-yellow-300" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1">{campaign.title}</h4>
                  <p className="text-white/80 text-xs mb-3">{campaign.description}</p>
                  <div className="flex items-center gap-1 text-white/60 text-xs">
                    <span>Expires: {Math.ceil((campaign.expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24))}d</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        {renderBottomNavigation()}
        </div>
      </div>
    );
  };

  /**
   * Render Bottom Navigation Bar
   * Requirements: 1.4, 2.10
   */
  const renderBottomNavigation = () => {
    const navItems = [
      { id: 'home', icon: Home, label: 'Home' },
      { id: 'chat', icon: MessageSquare, label: 'Chat' },
      { id: 'ads', icon: Play, label: 'Ads' },
      { id: 'guild', icon: Users, label: 'Guild' },
      { id: 'rewards', icon: Gift, label: 'Rewards' },
    ];

    return (
      <div className="absolute bottom-0 left-0 right-0 bg-glass-bg backdrop-blur-glass border-t border-glass-border">
        <div className="flex items-center justify-around px-6 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateToScreen(item.id as typeof currentScreen)}
                className="flex flex-col items-center gap-1 min-w-[44px] min-h-[44px] justify-center"
                aria-label={item.label}
              >
                <Icon
                  className={`w-6 h-6 ${
                    isActive ? 'text-primary' : 'text-gray-400'
                  } transition-colors`}
                />
                <span
                  className={`text-xs ${
                    isActive ? 'text-primary font-semibold' : 'text-gray-400'
                  } transition-colors`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  /**
   * Render AI Chat Interface Screen
   * Requirements: 3.1, 3.2, 3.3, 3.4, 3.7
   */
  const renderAIChatInterface = () => {
    return (
      <div className="flex flex-col h-full bg-dark-bg">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-6 pt-12 pb-4 bg-glass-bg backdrop-blur-glass border-b border-glass-border">
          <button
            onClick={() => navigateToScreen('home')}
            className="p-2 hover:bg-glass-border rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white text-h2 font-bold">AI Chat</h2>
          <div className="flex items-center gap-2 bg-glass-bg backdrop-blur-glass border border-glass-border rounded-full px-3 py-1.5">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-white text-sm font-semibold">
              <AnimatedCounter value={energy} />
            </span>
          </div>
        </div>

        {/* Scrollable Message Area */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-[80%]">
                {/* Message Bubble */}
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-primary to-secondary text-white'
                      : 'bg-purple-600 text-white'
                  }`}
                >
                  <p className="text-small leading-relaxed">{message.content}</p>
                </div>

                {/* Points Earned Badge for AI messages */}
                {message.type === 'ai' && message.pointsEarned && message.pointsEarned > 0 && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="mt-2 inline-flex items-center gap-1 bg-green-500 rounded-full px-3 py-1"
                  >
                    <span className="text-white text-xs font-bold">+{message.pointsEarned} points</span>
                  </motion.div>
                )}

                {/* Timestamp */}
                <p className={`text-xs text-gray-400 mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {/* Invisible element for auto-scroll */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="px-6 py-4 bg-glass-bg backdrop-blur-glass border-t border-glass-border">
          <div className="flex items-center gap-3">
            <button
              className="p-2 hover:bg-glass-border rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Attach file"
            >
              <Paperclip className="w-5 h-5 text-gray-400" />
            </button>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Ask me anything about finance..."
              className="flex-1 bg-glass-bg border border-glass-border rounded-full px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
              aria-label="Chat message input"
            />
            <button
              onClick={handleSendMessage}
              disabled={chatInput.trim().length === 0}
              className="p-3 bg-gradient-to-br from-primary to-secondary rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Send message"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render Watch Ads Screen
   * Requirements: 4.1, 4.2, 4.3, 4.5
   */
  const renderWatchAdsScreen = () => {
    const nextAd = SAMPLE_AD_QUEUE[0];
    const isLimitReached = adsWatched >= dailyAdLimit;

    return (
      <div className="flex flex-col h-full bg-dark-bg">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-12 pb-4 bg-glass-bg backdrop-blur-glass border-b border-glass-border">
          <button
            onClick={() => navigateToScreen('home')}
            className="p-2 hover:bg-glass-border rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white text-h2 font-bold">Watch Ads</h2>
          <div className="w-10" /> {/* Spacer for alignment */}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 space-y-4">
          {/* Progress Card */}
          <div className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-card p-4 shadow-glass">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Play className="w-5 h-5 text-green-400" />
                <span className="text-white font-semibold">Daily Progress</span>
              </div>
              <span className="text-white text-sm">
                <AnimatedCounter value={adsWatched} /> / {dailyAdLimit}
              </span>
            </div>
            <ProgressBar
              current={adsWatched}
              max={dailyAdLimit}
              color="bg-gradient-to-r from-green-400 to-emerald-500"
              showLabel={false}
              height="h-3"
            />
            <p className="text-gray-400 text-xs mt-2">
              {isLimitReached
                ? '🎉 Daily limit reached! Come back tomorrow.'
                : `${dailyAdLimit - adsWatched} ads remaining today`}
            </p>
          </div>

          {/* Milestones Card */}
          <div className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-card p-4 shadow-glass">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-semibold">Milestones</span>
            </div>
            <div className="space-y-3">
              {AD_MILESTONES.map((milestone, index) => {
                const isCompleted = adsWatched >= milestone.threshold;
                const isLocked = !isCompleted;

                return (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-button ${
                      isCompleted
                        ? 'bg-green-500/20 border border-green-500/30'
                        : 'bg-glass-border border border-glass-border'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? 'bg-green-500'
                            : 'bg-gray-600'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-5 h-5 text-white" />
                        ) : (
                          <Lock className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">
                          {milestone.threshold} Ads
                        </p>
                        <p className="text-gray-400 text-xs">{milestone.reward}</p>
                      </div>
                    </div>
                    {isCompleted && (
                      <span className="text-green-400 text-xs font-bold">CLAIMED</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Watch Next Ad Button */}
          {!isLimitReached && nextAd && (
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-card p-6 shadow-glass">
              <div className="text-center mb-4">
                <h3 className="text-white text-xl font-bold mb-2">Watch Next Ad</h3>
                <p className="text-white/80 text-sm">{nextAd.title}</p>
              </div>
              <div className="flex items-center justify-center gap-6 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Zap className="w-5 h-5 text-yellow-300" />
                    <span className="text-white text-2xl font-bold">+{nextAd.energyReward}</span>
                  </div>
                  <p className="text-white/60 text-xs">Energy</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Coins className="w-5 h-5 text-yellow-300" />
                    <span className="text-white text-2xl font-bold">+{nextAd.pointsReward}</span>
                  </div>
                  <p className="text-white/60 text-xs">Points</p>
                </div>
              </div>
              <Button
                onClick={() => {
                  setIsPlayingAd(true);
                  setAdTimer(nextAd.duration);
                  setShowModal(true);
                  setModalType('ad-playing');
                }}
                variant="primary"
                size="large"
                className="w-full bg-white hover:bg-gray-100 text-green-600"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Ad ({nextAd.duration}s)
              </Button>
            </div>
          )}

          {/* Ad Queue List */}
          <div>
            <h3 className="text-white font-semibold mb-3">Upcoming Ads</h3>
            <div className="space-y-2">
              {SAMPLE_AD_QUEUE.slice(1, 5).map((ad, index) => (
                <div
                  key={ad.id}
                  className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-button p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-button flex items-center justify-center">
                      <Play className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{ad.title}</p>
                      <p className="text-gray-400 text-xs">{ad.duration}s</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      <span className="text-white text-xs">+{ad.energyReward}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Coins className="w-4 h-4 text-yellow-400" />
                      <span className="text-white text-xs">+{ad.pointsReward}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        {renderBottomNavigation()}
      </div>
    );
  };

  /**
   * Render the current screen based on navigation state
   * Requirements: 1.1, 1.2
   */
  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'home':
        return renderHomeDashboard();
      case 'chat':
        return renderAIChatInterface();
      case 'ads':
        return renderWatchAdsScreen();
      case 'guild':
        return <div>Guild Dashboard (To be implemented)</div>;
      case 'rewards':
        return <div>Rewards/Claim Screen (To be implemented)</div>;
      case 'claim-selection':
        return <div>Claim Selection Screen (To be implemented)</div>;
      default:
        return renderHomeDashboard();
    }
  };

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Mobile Container - iPhone 14 Pro dimensions */}
      <div className="relative w-[393px] h-[852px] bg-dark-bg overflow-hidden rounded-[40px] shadow-2xl">
        {/* Screen Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {renderCurrentScreen()}
          </motion.div>
        </AnimatePresence>

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 20, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="absolute top-0 left-0 right-0 mx-4 mt-4 z-50"
            >
              <div className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-button px-4 py-3 shadow-glass">
                <p className="text-white text-small text-center">{toastMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Energy Low Modal */}
        <AnimatePresence>
          {showModal && modalType === 'energy-low' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-6"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 20 }}
                className="bg-glass-bg backdrop-blur-glass border border-glass-border rounded-card p-6 max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-4">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">Energy Low!</h3>
                  <p className="text-gray-300 text-sm mb-6">
                    You need at least 10 energy to chat with the AI. Watch ads to earn more energy!
                  </p>
                  <div className="flex gap-3 w-full">
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 bg-glass-border hover:bg-glass-border/80 text-white rounded-button py-3 px-4 font-semibold transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setShowModal(false);
                        navigateToScreen('ads');
                      }}
                      className="flex-1 bg-gradient-to-br from-primary to-secondary hover:opacity-90 text-white rounded-button py-3 px-4 font-semibold transition-opacity"
                    >
                      Watch Ads
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ad Playing Modal */}
        <AnimatePresence>
          {showModal && modalType === 'ad-playing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 20 }}
                className="w-full h-full flex flex-col items-center justify-center p-6"
              >
                {/* Ad Content Placeholder */}
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                      <Play className="w-16 h-16 text-white" />
                    </div>
                    <h3 className="text-white text-2xl font-bold mb-2">
                      {SAMPLE_AD_QUEUE[0]?.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-8">Advertisement Playing...</p>
                    
                    {/* Timer Display */}
                    <div className="mb-8">
                      <div className="text-white text-6xl font-bold mb-2">
                        <AnimatedCounter value={adTimer} />
                      </div>
                      <p className="text-gray-400 text-sm">seconds remaining</p>
                    </div>
                  </div>
                </div>

                {/* Skip Button */}
                <Button
                  onClick={handleCompleteAd}
                  disabled={adTimer > 0}
                  variant="primary"
                  size="large"
                  className="w-full max-w-xs"
                >
                  {adTimer > 0 ? `Skip in ${adTimer}s` : 'Skip Ad'}
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AITrainingPlatformApp;
