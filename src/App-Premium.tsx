/**
 * AI Training Platform - Peer AI Style UI
 * Light, friendly design with cute AI companion
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  User,
  Globe,
  Sparkles,
  Mic,
  ChevronUp,
  Settings,
  Map,
  MessageCircle,
} from 'lucide-react';

// Import types and mock data
import type { Message } from './types';
import {
  INITIAL_STATE,
  SAMPLE_MESSAGES,
} from './mockData';

const AITrainingPlatformApp: React.FC = () => {
  // State Management
  const [currentScreen, setCurrentScreen] = useState<'home' | 'chat' | 'map' | 'profile'>('home');
  const [, setUserPoints] = useState(INITIAL_STATE.userPoints);
  const [chatMessages, setChatMessages] = useState<Message[]>(SAMPLE_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const navigateToScreen = useCallback((screen: typeof currentScreen) => {
    setCurrentScreen(screen);
  }, []);

  const handleSendMessage = useCallback(() => {
    const trimmedInput = chatInput.trim();
    if (trimmedInput.length === 0) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      type: 'user',
      content: trimmedInput,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        type: 'ai',
        content: "I'm here to help! Let me think about that for you. 🤔",
        timestamp: new Date(),
        pointsEarned: 15,
      };
      setChatMessages((prev) => [...prev, aiMessage]);
      setUserPoints((prev) => prev + 15);
      setIsTyping(false);
    }, 1500);
  }, [chatInput]);

  // ============================================================================
  // HOME SCREEN - Peer AI Style
  // ============================================================================
  const renderHomeScreen = () => {
    return (
      <div className="relative flex flex-col h-full bg-gradient-to-b from-sky-100 via-sky-50 to-white overflow-hidden">
        {/* Floating decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Stars */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-20 right-8 text-2xl"
          >
            ⭐
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute top-32 left-6 text-lg"
          >
            ✨
          </motion.div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute top-16 left-1/4 text-xl"
          >
            💫
          </motion.div>
          {/* Clouds */}
          <motion.div
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-24 right-4 w-16 h-8 bg-white/60 rounded-full blur-sm"
          />
          <motion.div
            animate={{ x: [20, -20, 20] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-40 left-2 w-12 h-6 bg-white/50 rounded-full blur-sm"
          />
        </div>

        {/* Header */}
        <div className="relative z-10 px-5 pt-14 pb-4">
          <div className="flex items-center justify-between">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-black text-slate-800 leading-tight"
            >
              Meet<br />
              your <span className="text-sky-500">AI</span><br />
              friend
            </motion.h1>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <Settings className="w-5 h-5 text-slate-500" />
            </motion.button>
          </div>
        </div>

        {/* Main Content - AI Character */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 relative">
          {/* Chat Bubbles floating around */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-4 right-4 bg-sky-400 text-white px-4 py-2 rounded-2xl rounded-br-sm shadow-lg"
          >
            <p className="text-sm font-semibold">Hi! 👋</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-20 right-8 bg-emerald-400 text-white px-4 py-2 rounded-2xl rounded-br-sm shadow-lg"
          >
            <p className="text-sm font-semibold">Here to help</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-32 left-4 bg-slate-700 text-white px-4 py-2 rounded-2xl rounded-bl-sm shadow-lg"
          >
            <p className="text-sm font-semibold">Howdy? 🤠</p>
          </motion.div>

          {/* AI Robot Character */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-sky-300/30 rounded-full blur-3xl scale-150" />

            {/* Robot Container */}
            <div className="relative">
              {/* Robot Head */}
              <div className="w-44 h-44 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 rounded-[40px] flex items-center justify-center shadow-2xl border-4 border-slate-600 relative overflow-hidden">
                {/* Screen/Face */}
                <div className="w-32 h-24 bg-slate-900 rounded-2xl flex items-center justify-center relative">
                  {/* Eyes */}
                  <div className="flex items-center gap-4">
                    <motion.div
                      animate={{ scaleY: [1, 0.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                      className="w-4 h-4 bg-white rounded-full"
                    />
                    <div className="w-6 h-1 bg-white rounded-full" />
                    <motion.div
                      animate={{ scaleY: [1, 0.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                      className="w-4 h-4 bg-white rounded-full"
                    />
                  </div>
                </div>
                {/* Shine effect */}
                <motion.div
                  animate={{ x: [-100, 200] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 3 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
              </div>

              {/* Robot Ears/Antennas */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-end gap-16">
                <motion.div
                  animate={{ rotate: [-5, 5, -5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-8 h-16 bg-gradient-to-t from-sky-400 to-sky-300 rounded-full shadow-lg origin-bottom"
                >
                  <div className="w-4 h-4 bg-sky-200 rounded-full mx-auto mt-1" />
                </motion.div>
                <motion.div
                  animate={{ rotate: [5, -5, 5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-8 h-16 bg-gradient-to-t from-sky-400 to-sky-300 rounded-full shadow-lg origin-bottom"
                >
                  <div className="w-4 h-4 bg-sky-200 rounded-full mx-auto mt-1" />
                </motion.div>
              </div>

              {/* Robot Arms */}
              <motion.div
                animate={{ rotate: [-10, 10, -10] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -left-8 top-1/2 -translate-y-1/2 w-10 h-24 bg-gradient-to-b from-sky-400 to-sky-500 rounded-full shadow-lg origin-top"
              />
              <motion.div
                animate={{ rotate: [10, -10, 10] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -right-8 top-1/2 -translate-y-1/2 w-10 h-24 bg-gradient-to-b from-sky-400 to-sky-500 rounded-full shadow-lg origin-top"
              />
            </div>

            {/* Hearts floating */}
            <motion.div
              animate={{ y: [-20, -40], opacity: [1, 0], scale: [1, 1.5] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              className="absolute -top-8 -right-4 text-pink-400 text-2xl"
            >
              💗
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Section - Chat Input */}
        <div className="relative z-10 px-5 pb-6">
          {/* Quick prompts */}
          <div className="mb-4">
            <p className="text-slate-800 font-bold text-lg mb-3">Ask Peer ...</p>
            <div className="space-y-2">
              {[
                "I need personal help",
                "Go find new friends nearby",
                "Tell me a story about travel",
              ].map((prompt, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setChatInput(prompt)}
                  className="w-full text-left px-4 py-3 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-600 text-sm hover:bg-slate-50 transition-colors"
                >
                  {prompt}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Chat input */}
          <div className="flex items-center gap-3 bg-white rounded-full shadow-lg border border-slate-100 px-4 py-2">
            <span className="text-xl">🎤</span>
            <input
              type="text"
              placeholder="Ask me anything"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSendMessage}
              className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <ChevronUp className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white border-t border-slate-100 px-6 py-3 pb-8">
          <div className="flex items-center justify-around">
            {[
              { icon: User, label: 'Profile', screen: 'profile' as const },
              { icon: Globe, label: '3D', screen: 'home' as const },
              { icon: Sparkles, label: 'Peer', screen: 'home' as const, active: true },
              { icon: Map, label: 'Maps', screen: 'map' as const },
              { icon: MessageCircle, label: 'Chat', screen: 'chat' as const, badge: 5 },
            ].map((item, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigateToScreen(item.screen)}
                className="flex flex-col items-center gap-1 relative"
              >
                {item.active ? (
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-300/50">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                ) : (
                  <div className="w-12 h-12 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-slate-400" />
                  </div>
                )}
                {item.badge && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{item.badge}</span>
                  </div>
                )}
                <span className={`text-xs font-medium ${item.active ? 'text-sky-500' : 'text-slate-400'}`}>
                  {item.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // CHAT SCREEN
  // ============================================================================
  const renderChatScreen = () => {
    return (
      <div className="relative flex flex-col h-full bg-gradient-to-b from-sky-100 via-sky-50 to-white">
        {/* Header */}
        <div className="relative z-10 px-5 pt-14 pb-4 bg-white/80 backdrop-blur-xl border-b border-slate-100">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center"
            >
              <ChevronUp className="w-5 h-5 text-slate-600 rotate-[-90deg]" />
            </motion.button>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-slate-800">Peer AI</h1>
              <p className="text-sm text-emerald-500 font-medium">Online • Ready to help</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-sky-500 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {chatMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                  msg.type === 'user'
                    ? 'bg-sky-500 text-white rounded-br-sm'
                    : 'bg-white text-slate-700 rounded-bl-sm shadow-sm border border-slate-100'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                {msg.pointsEarned && (
                  <p className="text-xs mt-1 opacity-70">+{msg.pointsEarned} points earned! ⭐</p>
                )}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100">
                <div className="flex gap-1">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="w-2 h-2 bg-slate-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                    className="w-2 h-2 bg-slate-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-slate-400 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-5 py-4 pb-8 bg-white border-t border-slate-100">
          <div className="flex items-center gap-3 bg-slate-50 rounded-full px-4 py-2">
            <input
              type="text"
              placeholder="Ask me anything"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 flex items-center justify-center"
            >
              <Mic className="w-5 h-5 text-slate-400" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSendMessage}
              className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center"
            >
              <Send className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // CHARACTER SELECTION SCREEN
  // ============================================================================
  const renderCharacterScreen = () => {
    const characters = [
      { name: 'Sparky', emoji: '🐱', color: 'from-amber-400 to-orange-500', desc: 'Creative and imaginative' },
      { name: 'Buddy', emoji: '🤖', color: 'from-sky-400 to-blue-500', desc: 'Helpful and friendly' },
      { name: 'Sage', emoji: '🦉', color: 'from-purple-400 to-violet-500', desc: 'Wise and thoughtful' },
      { name: 'Luna', emoji: '🐰', color: 'from-pink-400 to-rose-500', desc: 'Gentle and caring' },
    ];

    return (
      <div className="relative flex flex-col h-full bg-gradient-to-b from-sky-100 via-sky-50 to-white">
        {/* Header */}
        <div className="px-5 pt-14 pb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigateToScreen('home')}
            className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center mb-4"
          >
            <ChevronUp className="w-5 h-5 text-slate-600 rotate-[-90deg]" />
          </motion.button>
          <h1 className="text-2xl font-black text-slate-800">
            Customize<br />
            & train your<br />
            <span className="text-sky-500">Peer!</span>
          </h1>
        </div>

        {/* Floating hearts */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-20 right-6 text-2xl"
        >
          💗
        </motion.div>

        {/* Selected Character Display */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-40 h-40 bg-gradient-to-br from-amber-300 to-orange-400 rounded-[50px] flex items-center justify-center shadow-2xl mb-6"
          >
            <span className="text-7xl">🐱</span>
          </motion.div>

          <h2 className="text-3xl font-black text-slate-800 mb-2">Sparky</h2>
          <p className="text-slate-500 text-center max-w-xs">
            With a creative and imaginative mind, Sparky is always coming up with new and exciting ideas
          </p>
        </div>

        {/* Character Selection */}
        <div className="px-5 pb-8">
          <div className="flex justify-center gap-4">
            {characters.map((char, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`w-16 h-16 bg-gradient-to-br ${char.color} rounded-2xl flex items-center justify-center shadow-lg ${
                  idx === 0 ? 'ring-4 ring-amber-300 ring-offset-2' : ''
                }`}
              >
                <span className="text-3xl">{char.emoji}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Main render based on current screen
  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'chat':
        return renderChatScreen();
      case 'profile':
        return renderCharacterScreen();
      default:
        return renderHomeScreen();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      {/* Mobile Container */}
      <div className="relative w-[393px] h-[852px] bg-white overflow-hidden rounded-[40px] shadow-2xl border-4 border-slate-200">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderCurrentScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AITrainingPlatformApp;
