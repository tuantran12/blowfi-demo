/**
 * AI Training Platform - Cute & Friendly Style
 * Inspired by Peer AI app design
 */

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Play,
  Zap,
  Trophy,
  Coins,
  Sparkles,
  Heart,
  Star,
} from 'lucide-react';

// Import shared components
import AnimatedCounter from './components/AnimatedCounter';

// Import assets
import characterImage from './assets/Nhân vật.png';
import avatarImage from './assets/Avatar.png';
import guildIcon from './assets/Guild.png';
import inviteIcon from './assets/Invite.png';
import rewardIcon from './assets/reward.png';

// Import mock data
import { INITIAL_STATE } from './mockData';

const AITrainingPlatformApp: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'chat' | 'ads' | 'guild' | 'rewards'>('home');
  const [userPoints] = useState(INITIAL_STATE.userPoints);
  const [energy] = useState(INITIAL_STATE.energy);
  const [maxEnergy] = useState(INITIAL_STATE.maxEnergy);
  const [adsWatched] = useState(INITIAL_STATE.adsWatched);
  const [dailyAdLimit] = useState(INITIAL_STATE.dailyAdLimit);

  const navigateToScreen = useCallback((screen: typeof currentScreen) => {
    setCurrentScreen(screen);
  }, []);

  const renderHomeDashboard = () => {
    const trainingProgress = 75;

    return (
      <div className="relative flex flex-col h-full overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
        
        {/* Decorative Stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-blue-200"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
