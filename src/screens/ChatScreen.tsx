/**
 * Chat Screen Component
 * Clean design matching Home Dashboard
 */

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, Zap, Coins } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import type { Message } from '../types';

interface ChatScreenProps {
  messages: Message[];
  chatInput: string;
  energy: number;
  maxEnergy: number;
  userPoints: number;
  onBack: () => void;
  onSendMessage: () => void;
  onInputChange: (value: string) => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({
  messages,
  chatInput,
  energy,
  maxEnergy,
  userPoints,
  onBack,
  onSendMessage,
  onInputChange,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-500 px-3 py-3 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">

            <motion.button
              onClick={onBack}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>
            <h1 className="text-white text-lg font-bold">AI Training Chat</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white/20 rounded-full px-2 py-1">
              <Zap className="w-3 h-3 text-white" fill="currentColor" />
              <span className="text-white text-xs font-bold">
                <AnimatedCounter value={energy} />/{maxEnergy}
              </span>
            </div>
            <div className="flex items-center gap-1 bg-white/20 rounded-full px-2 py-1">
              <Coins className="w-3 h-3 text-white" />
              <span className="text-white text-xs font-bold">
                <AnimatedCounter value={userPoints} format={(n) => n.toLocaleString()} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[75%] ${msg.type === 'user' ? 'bg-gradient-to-br from-primary to-orange-500' : 'bg-gray-100'} rounded-2xl px-4 py-3 shadow-sm`}>
              <p className={`text-sm ${msg.type === 'user' ? 'text-white' : 'text-gray-800'}`}>
                {msg.content}
              </p>
              {msg.pointsEarned && (
                <div className="mt-2 flex items-center gap-1 bg-white/20 rounded-full px-2 py-1 w-fit">
                  <Coins className="w-3 h-3 text-white" />
                  <span className="text-white text-xs font-bold">+{msg.pointsEarned}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-gray-200 bg-white">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about finance..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <motion.button
            onClick={onSendMessage}
            whileTap={{ scale: 0.95 }}
            disabled={!chatInput.trim() || energy < 10}
            className="w-12 h-12 bg-gradient-to-br from-primary to-orange-500 rounded-full flex items-center justify-center shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5 text-white" />
          </motion.button>
        </div>
        {energy < 10 && (
          <p className="text-xs text-orange-600 mt-2 text-center">
            Low energy! Watch ads to continue chatting.
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatScreen;
