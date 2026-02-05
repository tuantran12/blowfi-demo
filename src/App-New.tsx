/**
 * AI Training Platform - Game-Like Interface
 * Clean white design with orange/purple accents
 * Character-centered layout
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  MessageSquare,
  Play,
  Users,
  Gift,
  Zap,
  Trophy,
  TrendingUp,
  Coins,
  Send,
  ArrowLeft,
  Star,
  Award,
  Target,
} from 'lucide-react';

// Import shared components
import AnimatedCounter from './components/AnimatedCounter';
import ProgressBar from './components/ProgressBar';
import Button from './components/Button';

// Import types and mock data
import type { Message } from './types';
import { INITIAL_STATE, SAMPLE_MESSAGES, SAMPLE_AD_QUEUE, AD_MILESTONES } from './mockData';

const AITrainingPlatformApp: React.FC = () => {
  // State Management
  const [currentScreen, setCurrentScreen] = useState<'home' | 'chat' | 'ads' | 'guild' | 'rewards'>('home');
  const [userPoints, setUserPoints] = useState(INITIAL_STATE.userPoints);
  const [energy, setEnergy] = useState(INITIAL_STATE.energy);
  const [maxEnergy] = useState(INITIAL_STATE.maxEnergy);
  const [adsWatched, setAdsWatched] = useState(INITIAL_STATE.adsWatched);
  const [dailyAdLimit] = useState(INITIAL_STATE.dailyAdLimit);
  const [chatMessages, setChatMessages] = useState<Message[]>(SAMPLE_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [adTimer, setAdTimer] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const navigateToScreen = useCallback((screen: typeof currentScreen) => {
    setCurrentScreen(screen);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const handleSendMessage = useCallback(() => {
    const trimmedInput = chatInput.trim();
    if (trimmedInput.length === 0) return;

    if (energy < 10) {
      setModalType('energy-low');
      setShowModal(true);
      return;
    }

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      type: 'user',
      content: trimmedInput,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setEnergy((prev) => Math.max(0, prev - 10));

    setTimeout(() => {
      const pointsEarned = Math.floor(Math.random() * 10) + 15;
      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        type: 'ai',
        content: "That's a great question! Let me help you understand this concept better.",
        timestamp: new Date(),
        pointsEarned,
      };
      setChatMessages((prev) => [...prev, aiMessage]);
      setUserPoints((prev) => prev + pointsEarned);
    }, 1000);
  }, [chatInput, energy]);

  const handleCompleteAd = useCallback(() => {
    const nextAd = SAMPLE_AD_QUEUE[0];
    if (!nextAd) return;

    setAdsWatched((prev) => prev + 1);
    setEnergy((prev) => Math.min(maxEnergy, prev + nextAd.energyReward));
    setUserPoints((prev) => prev + nextAd.pointsReward);
    setShowModal(false);
    setModalType(null);
    showToast(`+${nextAd.energyReward} Energy, +${nextAd.pointsReward} Points!`);
  }, [maxEnergy, showToast]);

  // ============================================================================
  // HOME DASHBOARD - Game-like with character space
  // ============================================================================
  const renderHomeDashboard = () => {
    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-bg to-bg-secondary">
        {/* Top Stats Bar */}
        <div className="px-6 pt-8 pb-4">
          <div className="flex items-center justify-between gap-3">
            {/* Points */}
            <div className="flex-1 bg-white rounded-button shadow-card p-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-text-secondary text-tiny">Points</p>
                <p className="text-text-primary font-bold text-sm">
                  <AnimatedCounter value={userPoints} format={(n) => n.toLocaleString()} />
                </p>
              </div>
            </div>

            {/* Energy */}
            <div className="flex-1 bg-white rounded-button shadow-card p-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-warning to-primary rounded-full flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-text-secondary text-tiny">Energy</p>
                <p className="text-text-primary font-bold text-sm">
                  <AnimatedCounter value={energy} /> / {maxEnergy}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Character Area - Center Space */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center">
            {/* Character Placeholder */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center border-4 border-white shadow-float"
            >
              <div className="text-6xl">🎮</div>
            </motion.div>

            {/* Welcome Message */}
            <h2 className="text-text-primary text-h2 font-bold mb-2">
              Welcome Back!
            </h2>
            <p className="text-text-secondary text-small mb-6">
              Ready to learn and earn?
            </p>

            {/* Quick Stats */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-1">
                  <Trophy className="w-6 h-6 text-success" />
                </div>
                <p className="text-text-primary font-bold text-sm">Rank #8</p>
                <p className="text-text-secondary text-tiny">Guild</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-1">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <p className="text-text-primary font-bold text-sm">{adsWatched}/{dailyAdLimit}</p>
                <p className="text-text-secondary text-tiny">Ads Today</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 pb-24">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <button
              onClick={() => navigateToScreen('chat')}
              className="bg-gradient-to-br from-secondary to-secondary-light text-white rounded-button p-4 shadow-card hover:shadow-card-hover transition-all active:scale-95"
            >
              <MessageSquare className="w-6 h-6 mx-auto mb-2" />
              <p className="font-semibold text-sm">Chat AI</p>
              <p className="text-xs opacity-80">Learn & Earn</p>
            </button>

            <button
              onClick={() => navigateToScreen('ads')}
              className="bg-gradient-to-br from-primary to-primary-light text-white rounded-button p-4 shadow-card hover:shadow-card-hover transition-all active:scale-95"
            >
              <Play className="w-6 h-6 mx-auto mb-2" />
              <p className="font-semibold text-sm">Watch Ads</p>
              <p className="text-xs opacity-80">Get Energy</p>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigateToScreen('guild')}
              className="bg-white text-text-primary rounded-button p-4 shadow-card hover:shadow-card-hover transition-all active:scale-95 border-2 border-border"
            >
              <Users className="w-6 h-6 mx-auto mb-2 text-info" />
              <p className="font-semibold text-sm">My Guild</p>
              <p className="text-xs text-text-secondary">Compete</p>
            </button>

            <button
              onClick={() => navigateToScreen('rewards')}
              className="bg-white text-text-primary rounded-button p-4 shadow-card hover:shadow-card-hover transition-all active:scale-95 border-2 border-border"
            >
              <Gift className="w-6 h-6 mx-auto mb-2 text-success" />
              <p className="font-semibold text-sm">Rewards</p>
              <p className="text-xs text-text-secondary">Claim</p>
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        {renderBottomNavigation()}
      </div>
    );
  };

  // ============================================================================
  // CHAT INTERFACE - Clean & Minimal
  // ============================================================================
  const renderAIChatInterface = () => {
    return (
      <div className="flex flex-col h-full bg-bg">
        {/* Header */}
        <div className="px-6 pt-8 pb-4 bg-white border-b border-border">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-secondary transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5 text-text-primary" />
            </button>
            <h2 className="text-text-primary text-h3 font-bold">AI Chat</h2>
            <div className="flex items-center gap-2 bg-warning/10 rounded-full px-3 py-1.5">
              <Zap className="w-4 h-4 text-warning" />
              <span className="text-text-primary text-sm font-semibold">
                <AnimatedCounter value={energy} />
              </span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-[80%]">
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-primary to-primary-light text-white'
                      : 'bg-white border-2 border-border text-text-primary shadow-card'
                  }`}
                >
                  <p className="text-small leading-relaxed">{message.content}</p>
                </div>

                {message.type === 'ai' && message.pointsEarned && message.pointsEarned > 0 && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="mt-2 inline-flex items-center gap-1 bg-success text-white rounded-full px-3 py-1"
                  >
                    <Star className="w-3 h-3" />
                    <span className="text-xs font-bold">+{message.pointsEarned} points</span>
                  </motion.div>
                )}

                <p className={`text-xs text-text-light mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-6 py-4 bg-white border-t border-border">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Ask me anything..."
              className="flex-1 bg-bg-secondary border-2 border-border rounded-input px-4 py-3 text-text-primary placeholder-text-light focus:outline-none focus:border-primary transition-colors"
            />
            <button
              onClick={handleSendMessage}
              disabled={chatInput.trim().length === 0}
              className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light text-white rounded-input flex items-center justify-center hover:shadow-button transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // WATCH ADS - Game-like Progress
  // ============================================================================
  const renderWatchAdsScreen = () => {
    const nextAd = SAMPLE_AD_QUEUE[0];
    const isLimitReached = adsWatched >= dailyAdLimit;

    return (
      <div className="flex flex-col h-full bg-bg">
        {/* Header */}
        <div className="px-6 pt-8 pb-4 bg-white border-b border-border">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-secondary transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-text-primary" />
            </button>
            <h2 className="text-text-primary text-h3 font-bold">Watch Ads</h2>
            <div className="w-10" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 pb-24 space-y-4">
          {/* Progress */}
          <div className="bg-white rounded-card p-5 shadow-card border-2 border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-text-primary font-bold">Daily Progress</p>
                  <p className="text-text-secondary text-tiny">
                    {isLimitReached ? 'Completed!' : `${dailyAdLimit - adsWatched} remaining`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-text-primary font-bold text-h3">
                  <AnimatedCounter value={adsWatched} />
                </p>
                <p className="text-text-secondary text-tiny">/ {dailyAdLimit}</p>
              </div>
            </div>
            <ProgressBar
              current={adsWatched}
              max={dailyAdLimit}
              color="bg-gradient-to-r from-primary to-primary-light"
              showLabel={false}
              height="h-3"
            />
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-card p-5 shadow-card border-2 border-border">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-warning" />
              <p className="text-text-primary font-bold">Milestones</p>
            </div>
            <div className="space-y-2">
              {AD_MILESTONES.map((milestone, index) => {
                const isCompleted = adsWatched >= milestone.threshold;
                return (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-button ${
                      isCompleted
                        ? 'bg-success/10 border-2 border-success/30'
                        : 'bg-bg-secondary border-2 border-border'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted ? 'bg-success' : 'bg-border'
                        }`}
                      >
                        {isCompleted ? (
                          <Star className="w-4 h-4 text-white" />
                        ) : (
                          <span className="text-text-light text-xs font-bold">{milestone.threshold}</span>
                        )}
                      </div>
                      <div>
                        <p className="text-text-primary text-sm font-semibold">
                          {milestone.threshold} Ads
                        </p>
                        <p className="text-text-secondary text-tiny">{milestone.reward}</p>
                      </div>
                    </div>
                    {isCompleted && (
                      <span className="text-success text-xs font-bold">✓</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Watch Button */}
          {!isLimitReached && nextAd && (
            <div className="bg-gradient-to-br from-primary to-primary-light rounded-card p-6 shadow-float text-white">
              <div className="text-center mb-4">
                <p className="text-sm opacity-90 mb-1">Next Ad</p>
                <h3 className="text-xl font-bold mb-3">{nextAd.title}</h3>
                <div className="flex items-center justify-center gap-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Zap className="w-5 h-5" />
                      <span className="text-2xl font-bold">+{nextAd.energyReward}</span>
                    </div>
                    <p className="text-xs opacity-80">Energy</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Coins className="w-5 h-5" />
                      <span className="text-2xl font-bold">+{nextAd.pointsReward}</span>
                    </div>
                    <p className="text-xs opacity-80">Points</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setAdTimer(nextAd.duration);
                  setShowModal(true);
                  setModalType('ad-playing');
                }}
                className="w-full bg-white text-primary rounded-button py-4 font-bold text-lg hover:shadow-button transition-all active:scale-95"
              >
                Watch Ad ({nextAd.duration}s)
              </button>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        {renderBottomNavigation()}
      </div>
    );
  };

  // ============================================================================
  // BOTTOM NAVIGATION
  // ============================================================================
  const renderBottomNavigation = () => {
    const navItems = [
      { id: 'home', icon: Home, label: 'Home' },
      { id: 'chat', icon: MessageSquare, label: 'Chat' },
      { id: 'ads', icon: Play, label: 'Ads' },
      { id: 'guild', icon: Users, label: 'Guild' },
      { id: 'rewards', icon: Gift, label: 'Rewards' },
    ];

    return (
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-border">
        <div className="flex items-center justify-around px-4 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateToScreen(item.id as typeof currentScreen)}
                className="flex flex-col items-center gap-1 min-w-[60px] py-2"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isActive ? 'bg-primary text-white' : 'bg-transparent text-text-light'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-text-light'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'home':
        return renderHomeDashboard();
      case 'chat':
        return renderAIChatInterface();
      case 'ads':
        return renderWatchAdsScreen();
      case 'guild':
        return <div className="flex items-center justify-center h-full bg-bg"><p className="text-text-secondary">Guild Dashboard - Coming Soon</p></div>;
      case 'rewards':
        return <div className="flex items-center justify-center h-full bg-bg"><p className="text-text-secondary">Rewards - Coming Soon</p></div>;
      default:
        return renderHomeDashboard();
    }
  };

  // ============================================================================
  // MAIN RENDER
  // ============================================================================
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-bg-secondary to-bg-tertiary">
      {/* Mobile Container */}
      <div className="relative w-[393px] h-[852px] bg-white overflow-hidden rounded-[40px] shadow-float">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {renderCurrentScreen()}
          </motion.div>
        </AnimatePresence>

        {/* Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 20, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              className="absolute top-0 left-0 right-0 mx-4 z-50"
            >
              <div className="bg-text-primary text-white rounded-button px-4 py-3 shadow-float text-center">
                <p className="text-small font-medium">{toastMessage}</p>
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
              className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 px-6"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-white rounded-card p-6 max-w-sm w-full shadow-float"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-warning" />
                  </div>
                  <h3 className="text-text-primary text-xl font-bold mb-2">Energy Low!</h3>
                  <p className="text-text-secondary text-sm mb-6">
                    You need at least 10 energy to chat. Watch ads to earn more!
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 bg-bg-secondary text-text-primary rounded-button py-3 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setShowModal(false);
                        navigateToScreen('ads');
                      }}
                      className="flex-1 bg-gradient-to-br from-primary to-primary-light text-white rounded-button py-3 font-semibold"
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
              className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center z-50"
            >
              <div className="text-center text-white p-6">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Play className="w-16 h-16" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{SAMPLE_AD_QUEUE[0]?.title}</h3>
                <p className="text-sm opacity-80 mb-8">Advertisement Playing...</p>
                <div className="mb-8">
                  <div className="text-6xl font-bold mb-2">
                    <AnimatedCounter value={adTimer} />
                  </div>
                  <p className="text-sm opacity-80">seconds remaining</p>
                </div>
                <button
                  onClick={handleCompleteAd}
                  disabled={adTimer > 0}
                  className="bg-white text-primary rounded-button py-4 px-8 font-bold text-lg disabled:opacity-50 hover:shadow-button transition-all active:scale-95"
                >
                  {adTimer > 0 ? `Skip in ${adTimer}s` : 'Skip Ad'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AITrainingPlatformApp;
