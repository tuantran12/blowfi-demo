/**
 * AI Training Platform - Complete Implementation
 * Clean, minimalist design with orange theme
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Play,
  Zap,
  Trophy,
  Coins,
  Target,
  Award,
  Star,
  ArrowLeft,
  Send,
  Check,
  Lock,
  Medal,
  Users,
  TrendingUp,
  DollarSign,
  X,
} from 'lucide-react';

// Import shared components
import AnimatedCounter from './components/AnimatedCounter';
import ProgressBar from './components/ProgressBar';
import Button from './components/Button';
import Modal from './components/Modal';
import Toast from './components/Toast';

// Import assets
import backgroundImage from './assets/Background.png';
import characterImage from './assets/Nhân vật.png';
import avatarImage from './assets/Avatar.png';
import guildIcon from './assets/Guild.png';
import inviteIcon from './assets/Invite.png';
import rewardIcon from './assets/reward.png';

// Import mock data
import {
  INITIAL_STATE,
  SAMPLE_MESSAGES,
  SAMPLE_LEADERBOARD,
  SAMPLE_AD_QUEUE,
  SAMPLE_GUILD_CHAT,
  SAMPLE_CLAIM_HISTORY,
  SAMPLE_POINTS_BREAKDOWN,
  AD_MILESTONES,
  REWARD_OPTIONS,
} from './mockData';

import type { Message } from './types';

const AITrainingPlatformApp: React.FC = () => {
  // State Management
  const [currentScreen, setCurrentScreen] = useState<'home' | 'chat' | 'ads' | 'guild' | 'rewards' | 'claim-selection'>('home');
  const [userPoints, setUserPoints] = useState(INITIAL_STATE.userPoints);
  const [energy, setEnergy] = useState(INITIAL_STATE.energy);
  const [maxEnergy] = useState(INITIAL_STATE.maxEnergy);
  const [adsWatched, setAdsWatched] = useState(INITIAL_STATE.adsWatched);
  const [dailyAdLimit] = useState(INITIAL_STATE.dailyAdLimit);
  const [claimablePoints, setClaimablePoints] = useState(INITIAL_STATE.claimablePoints);
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<Message[]>(SAMPLE_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  
  // UI state
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [adTimer, setAdTimer] = useState(0);
  const [isPlayingAd, setIsPlayingAd] = useState(false);
  const [selectedReward, setSelectedReward] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const navigateToScreen = useCallback((screen: typeof currentScreen) => {
    setCurrentScreen(screen);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);
