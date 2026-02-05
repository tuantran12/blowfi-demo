/**
 * AI Training Platform - Peer AI Style UI
 * Full app with all screens
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Zap,
  Trophy,
  Coins,
  Target,
  Award,
  Star,
  Users,
  Gift,
  UserPlus,
  Bot,
  ArrowLeft,
  Send,
  Check,
  Lock,
  Plus,
  Paperclip,
  Clock,
  X,
  FileText,
  Image as ImageIcon,
  ChevronRight,
} from 'lucide-react';

// Import shared components
import AnimatedCounter from './components/AnimatedCounter';
import ProgressBar from './components/ProgressBar';

// Import assets
import backgroundImage from './assets/Background.png';
import characterImage from './assets/Character.png';
import avatarHeaderImage from './assets/Avatar Header.png';
import energyIcon from './assets/Energy.svg';
import pointIcon from './assets/Point.svg';
import rewardVideoIcon from './assets/Reward Video.svg';
import blowfiLogo from './assets/LOGO.svg';
import guildIcon from './assets/Guild.svg';
import trainingIcon from './assets/Training.svg';
import watchVideoIcon from './assets/Watch Video.svg';
import top1Icon from './assets/Top 1.svg';
import top2Icon from './assets/Top 2.svg';
import top3Icon from './assets/Top 3.svg';

// Import mock data and types
import type { Message } from './types';
import { INITIAL_STATE, SAMPLE_MESSAGES, SAMPLE_AD_QUEUE } from './mockData';

// Chat session type
interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  totalPoints: number;
  createdAt: Date;
  updatedAt: Date;
}

// Bot messages for dynamic chat bubble (English & Chinese)
const BOT_MESSAGES = {
  en: [
    { text: "Hi there! 👋", type: "greeting", icon: "👋" },
    { text: "Let's train & earn! 🎯", type: "tip", icon: "🎯" },
    { text: "BTC +2.5% 📈", type: "tip", icon: "📈" },
    { text: "ETH -5% Alert!", type: "warning", icon: "⚠️" },
    { text: "Watch videos for energy! 🎁", type: "tip", icon: "🎁" },
    { text: "Your guild is #8! 🏆", type: "greeting", icon: "🏆" },
    { text: "Market volatile!", type: "warning", icon: "⚠️" },
    { text: "80 energy left! ⚡", type: "tip", icon: "⚡" },
    { text: "Good morning! ☀️", type: "greeting", icon: "☀️" },
    { text: "Keep going! 💪", type: "tip", icon: "💪" },
    { text: "New quest available!", type: "greeting", icon: "🎮" },
  ],
  zh: [
    { text: "你好！👋", type: "greeting", icon: "👋" },
    { text: "一起训练赚钱！🎯", type: "tip", icon: "🎯" },
    { text: "BTC +2.5% 📈", type: "tip", icon: "📈" },
    { text: "ETH -5% 警报！", type: "warning", icon: "⚠️" },
    { text: "看视频获得能量！🎁", type: "tip", icon: "🎁" },
    { text: "你的公会排名 #8！🏆", type: "greeting", icon: "🏆" },
    { text: "市场波动！", type: "warning", icon: "⚠️" },
    { text: "还剩 80 能量！⚡", type: "tip", icon: "⚡" },
    { text: "早安！☀️", type: "greeting", icon: "☀️" },
    { text: "加油！💪", type: "tip", icon: "💪" },
    { text: "新任务可用！", type: "greeting", icon: "🎮" },
  ],
};

// Translations for all UI text
const TRANSLATIONS = {
  en: {
    // Onboard
    tagline: "The New Model AI Training",
    connectAccount: "Connect Account",
    connectYourAccount: "Connect Your Account",
    connectWith: "Connect with",
    
    // Connecting
    connectingTo: "Connecting to",
    pleaseWait: "Please wait...",
    
    // Tutorial
    skip: "Skip",
    next: "Next",
    getStarted: "Get Started",
    chatLearnTitle: "Chat & Learn",
    chatLearnDesc: "Chat with AI to learn about finance and earn points for every conversation!",
    watchEarnTitle: "Watch & Earn",
    watchEarnDesc: "Watch videos to earn energy and bonus points. Use energy to chat more!",
    joinGuildTitle: "Join Guild",
    joinGuildDesc: "Team up with others in guilds, compete for rankings, and share rewards!",
    
    // Home
    earn: "Earn",
    challenge: "Challenge",
    premium: "Premium",
    rank: "Rank",
    train: "Train",
    guild: "Guild",
    invite: "Invite",
    reward: "Reward",
    
    // Chat
    newChat: "New Chat",
    startTraining: "Start Training!",
    askAnything: "Ask me anything to begin earning points. Each message costs 10 energy.",
    askMeAnything: "Ask me anything...",
    notEnoughEnergy: "Not enough energy! Watch videos to earn more.",
    chatHistory: "Chat History",
    messages: "messages",
    active: "ACTIVE",
    
    // Earn/Videos
    earnRewards: "Earn Rewards",
    dailyProgress: "Daily Progress",
    videoTasks: "Video Tasks",
    dailyTasks: "Daily Tasks",
    milestones: "Milestones",
    watchShortVideo: "Watch Short Video",
    watchMediumVideo: "Watch Medium Video",
    watchLongVideo: "Watch Long Video",
    watchPremiumVideo: "Watch Premium Video",
    unlockAt: "Unlock at",
    videos: "videos",
    dailyCheckIn: "Daily Check-in",
    loginEveryDay: "Login every day",
    shareToSocial: "Share to Social",
    shareOnSocial: "Share on social media",
    inviteFriend: "Invite Friend",
    inviteNewFriend: "Invite 1 new friend",
    energyBonus: "Energy Bonus",
    pointsBonus: "Points Bonus",
    premiumBadge: "Premium Badge",
    claimed: "CLAIMED",
    dailyLimitReached: "🎉 Daily limit reached! Come back tomorrow.",
    
    // Premium
    premiumPlans: "Premium Plans",
    unlockPremium: "Unlock Premium",
    boostEarnings: "Boost your earnings & progress faster",
    basicPremium: "Basic Premium",
    proPremium: "Pro Premium",
    month: "/month",
    mostPopular: "MOST POPULAR",
    energyBonusFeature: "Energy Bonus",
    pointsMultiplier: "Points Multiplier",
    exclusiveTasks: "Exclusive Daily Tasks",
    allExclusiveTasks: "All Exclusive Tasks",
    guildBoost: "Guild Boost",
    prioritySupport: "Priority Support",
    vipSupport: "VIP Support 24/7",
    premiumBadgeFeature: "Premium Badge",
    subscribeNow: "Subscribe Now",
    top10Refund: "🎉 Top 10 Guild Refund Policy",
    refundPolicyDesc: "If your guild reaches Top 10 in the monthly rankings, you'll receive a full refund of your premium subscription!",
    moneyBackGuarantee: "✓ 100% Money Back Guarantee",
    validForTop10: "Valid for guilds ranked 1-10 at month end",
    termsConditions: "Terms & Conditions:",
    termsText: "Premium subscriptions auto-renew monthly. Cancel anytime. Refund policy applies to guilds ranked 1-10 at the end of each calendar month. Refunds processed within 7 business days.",
    
    // Guild
    myGuild: "My Guild",
    members: "Members",
    guildPoints: "Guild Points",
    yourContribution: "Your Contribution",
    pendingMembers: "Pending Members",
    invitedBy: "Invited by",
    yourGuildRank: "Your Guild Rank",
    viewGuilds: "View Guilds",
    topMembers: "Top Members",
    viewAll: "View All",
    guildChat: "Guild Chat",
    you: "YOU",
    points: "points",
    pts: "pts",
    
    // Guild Leaderboard
    guildRankings: "Guild Rankings",
    topGuilds: "Top Guilds",
    otherGuilds: "Other Guilds",
    
    // Guild Members
    memberHierarchy: "Member Hierarchy",
    referral: "referral",
    referralPlural: "referrals",
    
    // Guild Chat
    guildChatTitle: "Guild Chat",
    chatWith: "Chat with",
    allChat: "All Chat",
    private: "Private",
    messageToGuild: "Message to guild...",
    messageTo: "Message to",
    
    // Rewards
    rewards: "Rewards",
    availableToClaim: "Available to Claim",
    claimRewards: "Claim Rewards",
    monthlyPool: "Monthly Pool",
    totalPool: "Total Pool",
    yourEstimate: "Your Estimate",
    pointsBreakdown: "Points Breakdown",
    personalFarming: "Personal Farming",
    guildBonuses: "Guild Bonuses",
    campaigns: "Campaigns",
    referrals: "Referrals",
    claimAs: "Claim As",
    claimHistory: "Claim History",
    completed: "Completed",
    giftCard: "Digital Gift Card",
    giftCardDesc: "Redeem as gift cards",
    partnerRewards: "Partner Rewards",
    partnerRewardsDesc: "Get bonus rewards from partners",
    platformCredits: "Platform Credits",
    platformCreditsDesc: "In-app credits with 10% bonus",
    
    // Invite
    inviteFriends: "Invite Friends",
    inviteTo: "Invite to",
    earnRewardsReferral: "Earn rewards for every referral!",
    yourInviteLink: "Your Invite Link",
    copyLink: "Copy Link",
    share: "Share",
    totalReferrals: "Total Referrals",
    totalEarnings: "Total Earnings",
    myReferralTree: "My Referral Tree",
    referralRewards: "Referral Rewards",
    direct: "(Direct)",
    ofTheirEarnings: "of their earnings",
  },
  zh: {
    // Onboard
    tagline: "新模型 AI 训练",
    connectAccount: "连接账户",
    connectYourAccount: "连接您的账户",
    connectWith: "连接",
    
    // Connecting
    connectingTo: "正在连接到",
    pleaseWait: "请稍候...",
    
    // Tutorial
    skip: "跳过",
    next: "下一步",
    getStarted: "开始使用",
    chatLearnTitle: "聊天学习",
    chatLearnDesc: "与 AI 聊天学习金融知识，每次对话都能赚取积分！",
    watchEarnTitle: "观看赚钱",
    watchEarnDesc: "观看视频赚取能量和奖励积分。使用能量进行更多聊天！",
    joinGuildTitle: "加入公会",
    joinGuildDesc: "与其他人组队加入公会，竞争排名，分享奖励！",
    
    // Home
    earn: "赚钱",
    challenge: "挑战",
    premium: "高级",
    rank: "排名",
    train: "训练",
    guild: "公会",
    invite: "邀请",
    reward: "奖励",
    
    // Chat
    newChat: "新聊天",
    startTraining: "开始训练！",
    askAnything: "问我任何问题开始赚取积分。每条消息消耗 10 能量。",
    askMeAnything: "问我任何问题...",
    notEnoughEnergy: "能量不足！观看视频获得更多能量。",
    chatHistory: "聊天历史",
    messages: "条消息",
    active: "活跃",
    
    // Earn/Videos
    earnRewards: "赚取奖励",
    dailyProgress: "每日进度",
    videoTasks: "视频任务",
    dailyTasks: "每日任务",
    milestones: "里程碑",
    watchShortVideo: "观看短视频",
    watchMediumVideo: "观看中等视频",
    watchLongVideo: "观看长视频",
    watchPremiumVideo: "观看高级视频",
    unlockAt: "解锁于",
    videos: "个视频",
    dailyCheckIn: "每日签到",
    loginEveryDay: "每天登录",
    shareToSocial: "分享到社交",
    shareOnSocial: "分享到社交媒体",
    inviteFriend: "邀请好友",
    inviteNewFriend: "邀请 1 位新朋友",
    energyBonus: "能量奖励",
    pointsBonus: "积分奖励",
    premiumBadge: "高级徽章",
    claimed: "已领取",
    dailyLimitReached: "🎉 已达每日上限！明天再来。",
    
    // Premium
    premiumPlans: "高级套餐",
    unlockPremium: "解锁高级",
    boostEarnings: "提升收益并更快进步",
    basicPremium: "基础高级",
    proPremium: "专业高级",
    month: "/月",
    mostPopular: "最受欢迎",
    energyBonusFeature: "能量奖励",
    pointsMultiplier: "积分倍数",
    exclusiveTasks: "专属每日任务",
    allExclusiveTasks: "所有专属任务",
    guildBoost: "公会加成",
    prioritySupport: "优先支持",
    vipSupport: "VIP 24/7 支持",
    premiumBadgeFeature: "高级徽章",
    subscribeNow: "立即订阅",
    top10Refund: "🎉 前 10 公会退款政策",
    refundPolicyDesc: "如果您的公会在月度排名中达到前 10，您将获得高级订阅的全额退款！",
    moneyBackGuarantee: "✓ 100% 退款保证",
    validForTop10: "适用于月末排名 1-10 的公会",
    termsConditions: "条款和条件：",
    termsText: "高级订阅每月自动续订。随时取消。退款政策适用于每个日历月末排名 1-10 的公会。退款在 7 个工作日内处理。",
    
    // Guild
    myGuild: "我的公会",
    members: "成员",
    guildPoints: "公会积分",
    yourContribution: "您的贡献",
    pendingMembers: "待审核成员",
    invitedBy: "邀请人",
    yourGuildRank: "您的公会排名",
    viewGuilds: "查看公会",
    topMembers: "顶级成员",
    viewAll: "查看全部",
    guildChat: "公会聊天",
    you: "您",
    points: "积分",
    pts: "分",
    
    // Guild Leaderboard
    guildRankings: "公会排名",
    topGuilds: "顶级公会",
    otherGuilds: "其他公会",
    
    // Guild Members
    memberHierarchy: "成员层级",
    referral: "推荐",
    referralPlural: "推荐",
    
    // Guild Chat
    guildChatTitle: "公会聊天",
    chatWith: "与...聊天",
    allChat: "全部聊天",
    private: "私聊",
    messageToGuild: "发送消息到公会...",
    messageTo: "发送消息给",
    
    // Rewards
    rewards: "奖励",
    availableToClaim: "可领取",
    claimRewards: "领取奖励",
    monthlyPool: "月度奖池",
    totalPool: "总奖池",
    yourEstimate: "您的预估",
    pointsBreakdown: "积分明细",
    personalFarming: "个人挖矿",
    guildBonuses: "公会奖励",
    campaigns: "活动",
    referrals: "推荐",
    claimAs: "领取为",
    claimHistory: "领取历史",
    completed: "已完成",
    giftCard: "数字礼品卡",
    giftCardDesc: "兑换为礼品卡",
    partnerRewards: "合作伙伴奖励",
    partnerRewardsDesc: "从合作伙伴获得奖励",
    platformCredits: "平台积分",
    platformCreditsDesc: "应用内积分，额外 10% 奖励",
    
    // Invite
    inviteFriends: "邀请好友",
    inviteTo: "邀请加入",
    earnRewardsReferral: "每次推荐都能获得奖励！",
    yourInviteLink: "您的邀请链接",
    copyLink: "复制链接",
    share: "分享",
    totalReferrals: "总推荐",
    totalEarnings: "总收益",
    myReferralTree: "我的推荐树",
    referralRewards: "推荐奖励",
    direct: "(直接)",
    ofTheirEarnings: "他们收益的",
  },
};

const AITrainingPlatformApp: React.FC = () => {
  // Screen navigation
  const [currentScreen, setCurrentScreen] = useState<'onboard' | 'connecting' | 'tutorial' | 'home' | 'chat' | 'ads' | 'guild' | 'rewards' | 'guild-leaderboard' | 'guild-chat' | 'guild-members' | 'premium' | 'invite'>('onboard');
  const [activeNav, setActiveNav] = useState<'home' | 'guild' | 'invite' | 'rewards'>('home');
  
  // Language state
  const [language, setLanguage] = useState<'en' | 'zh'>('en');
  
  // Helper to get translated text
  const t = (key: keyof typeof TRANSLATIONS.en) => TRANSLATIONS[language][key];
  
  // Onboarding state
  const [selectedPlatform, setSelectedPlatform] = useState<'qq' | 'gmail' | 'twitter' | 'telegram' | null>(null);
  const [connectProgress, setConnectProgress] = useState(0);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [showConnectSheet, setShowConnectSheet] = useState(false);
  
  // Guild chat state
  const [guildChatMode, setGuildChatMode] = useState<'all' | 'private'>('all');
  const [selectedChatMember, setSelectedChatMember] = useState<string | null>(null);
  const [guildChatInput, setGuildChatInput] = useState('');
  
  // Member hierarchy state
  const [expandedMembers, setExpandedMembers] = useState<Set<string>>(new Set());
  
  // Pending members state
  const [pendingMembers, setPendingMembers] = useState([
    { id: 'p1', username: 'NewTrader123', points: 850, referredBy: 'CryptoKing', joinDate: new Date(Date.now() - 3600000) },
    { id: 'p2', username: 'CryptoNinja', points: 1200, referredBy: 'BlockchainPro', joinDate: new Date(Date.now() - 7200000) },
    { id: 'p3', username: 'BlockchainFan', points: 650, referredBy: 'DeFiMaster', joinDate: new Date(Date.now() - 10800000) },
  ]);
  
  const toggleMemberExpand = (memberId: string) => {
    setExpandedMembers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(memberId)) {
        newSet.delete(memberId);
      } else {
        newSet.add(memberId);
      }
      return newSet;
    });
  };

  // Handle member approval
  const handleApproveMember = (memberId: string) => {
    setPendingMembers(prev => prev.filter(m => m.id !== memberId));
    // Show success feedback
  };

  // Handle member rejection
  const handleRejectMember = (memberId: string) => {
    setPendingMembers(prev => prev.filter(m => m.id !== memberId));
    // Show rejection feedback
  };

  // Handle platform connection
  const handleConnectPlatform = (platform: 'qq' | 'gmail' | 'twitter' | 'telegram') => {
    setSelectedPlatform(platform);
    setShowConnectSheet(false);
    setCurrentScreen('connecting');
    setConnectProgress(0);

    // Simulate connection progress
    const interval = setInterval(() => {
      setConnectProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setCurrentScreen('tutorial'), 500);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  // Handle tutorial navigation
  const handleNextTutorial = () => {
    if (tutorialStep < 2) {
      setTutorialStep(tutorialStep + 1);
    } else {
      setCurrentScreen('home');
    }
  };

  const handleSkipTutorial = () => {
    setCurrentScreen('home');
  };

  // Bot message rotation
  const [botMessageIndex, setBotMessageIndex] = useState(0);

  // User data
  const [userPoints, setUserPoints] = useState(INITIAL_STATE.userPoints);
  const [energy, setEnergy] = useState(INITIAL_STATE.energy);
  const [maxEnergy] = useState(INITIAL_STATE.maxEnergy);
  const [adsWatched, setAdsWatched] = useState(INITIAL_STATE.adsWatched);
  const [dailyAdLimit] = useState(INITIAL_STATE.dailyAdLimit);

  // Chat sessions state
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    {
      id: 'session-1',
      title: 'Getting Started',
      messages: SAMPLE_MESSAGES,
      totalPoints: 45,
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 86400000),
    },
  ]);
  const [currentSessionId, setCurrentSessionId] = useState<string>('session-1');
  const [showHistorySheet, setShowHistorySheet] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get current session
  const currentSession = chatSessions.find(s => s.id === currentSessionId);
  const chatMessages = currentSession?.messages || [];

  // Auto-scroll chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // Rotate bot messages every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBotMessageIndex((prev) => (prev + 1) % BOT_MESSAGES[language].length);
    }, 4000);
    return () => clearInterval(interval);
  }, [language]);

  const navigateToScreen = useCallback((screen: typeof currentScreen) => {
    setCurrentScreen(screen);
    if (screen === 'home') setActiveNav('home');
    else if (screen === 'guild') setActiveNav('guild');
    else if (screen === 'rewards') setActiveNav('rewards');
  }, []);

  const handleNavClick = (nav: typeof activeNav) => {
    setActiveNav(nav);
    if (nav === 'guild') navigateToScreen('guild');
    else if (nav === 'rewards') navigateToScreen('rewards');
    else if (nav === 'invite') navigateToScreen('invite');
    else navigateToScreen('home');
  };

  // Create new chat session
  const createNewChat = useCallback(() => {
    const newSession: ChatSession = {
      id: `session-${Date.now()}`,
      title: 'New Chat',
      messages: [],
      totalPoints: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setChatSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setShowHistorySheet(false);
  }, []);

  // Switch to a chat session
  const switchToSession = useCallback((sessionId: string) => {
    setCurrentSessionId(sessionId);
    setShowHistorySheet(false);
  }, []);

  // Handle file selection
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setAttachedFiles(prev => [...prev, ...Array.from(files)]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  // Remove attached file
  const removeFile = useCallback((index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  }, []);

  // Generate title from first message
  const generateTitle = (content: string) => {
    const words = content.split(' ').slice(0, 5).join(' ');
    return words.length > 30 ? words.substring(0, 30) + '...' : words;
  };

  const handleSendMessage = useCallback(() => {
    const trimmedInput = chatInput.trim();
    if ((trimmedInput.length === 0 && attachedFiles.length === 0) || energy < 10) return;

    // Build message content
    let content = trimmedInput;
    if (attachedFiles.length > 0) {
      const fileNames = attachedFiles.map(f => f.name).join(', ');
      content = content ? `${content}\n📎 ${fileNames}` : `📎 ${fileNames}`;
    }

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      type: 'user',
      content,
      timestamp: new Date(),
    };

    // Update session
    setChatSessions(prev => prev.map(session => {
      if (session.id === currentSessionId) {
        const isFirstMessage = session.messages.length === 0;
        return {
          ...session,
          messages: [...session.messages, userMessage],
          title: isFirstMessage ? generateTitle(trimmedInput || 'File Upload') : session.title,
          updatedAt: new Date(),
        };
      }
      return session;
    }));

    setChatInput('');
    setAttachedFiles([]);
    setEnergy((prev) => Math.max(0, prev - 10));

    setTimeout(() => {
      const pointsEarned = Math.floor(Math.random() * 10) + 15;
      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        type: 'ai',
        content: "Great question! I'm here to help you learn. Keep training to earn more points! 🎯",
        timestamp: new Date(),
        pointsEarned,
      };

      setChatSessions(prev => prev.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, aiMessage],
            totalPoints: session.totalPoints + pointsEarned,
            updatedAt: new Date(),
          };
        }
        return session;
      }));

      setUserPoints((prev) => prev + pointsEarned);
    }, 1000);
  }, [chatInput, energy, attachedFiles, currentSessionId]);

  const handleWatchAd = useCallback(() => {
    const nextAd = SAMPLE_AD_QUEUE[0];
    if (!nextAd || adsWatched >= dailyAdLimit) return;

    setAdsWatched((prev) => prev + 1);
    setEnergy((prev) => Math.min(maxEnergy, prev + nextAd.energyReward));
    setUserPoints((prev) => prev + nextAd.pointsReward);
  }, [adsWatched, dailyAdLimit, maxEnergy]);

  // ============================================================================
  // ONBOARD SCREEN
  // ============================================================================
  const renderOnboardScreen = () => {
    return (
      <div className="flex flex-col h-full bg-white relative">
        {/* Main Content - Centered */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          {/* BLOWFI Logo SVG */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-4">
            <img src={blowfiLogo} alt="BLOWFI" className="h-16 w-auto" />
          </motion.div>

          {/* Tagline */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-slate-600 text-center text-base">
            The New Model AI Training
          </motion.p>
        </div>

        {/* Connect Account Button - Bottom */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="px-6 pb-12">
          <motion.button onClick={() => setShowConnectSheet(true)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-white border-2 border-slate-200 text-slate-800 font-bold py-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            Connect Account
          </motion.button>
        </motion.div>

        {/* Connect Options Bottom Sheet */}
        <AnimatePresence>
          {showConnectSheet && (
            <>
              {/* Backdrop */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowConnectSheet(false)} className="absolute inset-0 bg-black/30 z-40" />

              {/* Sheet */}
              <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 300 }} className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 shadow-2xl">
                {/* Handle */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-10 h-1 bg-slate-300 rounded-full" />
                </div>

                {/* Header */}
                <div className="px-6 pb-4 border-b border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800 text-center">Connect Your Account</h3>
                </div>

                {/* Platform Options */}
                <div className="px-6 py-6 space-y-3">
                  {/* QQ */}
                  <motion.button onClick={() => handleConnectPlatform('qq')} whileTap={{ scale: 0.98 }} className="w-full flex items-center gap-4 p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 transition-colors">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.395 15.035a39.548 39.548 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39.548 39.548 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673z"/>
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-800 font-semibold">QQ</p>
                      <p className="text-slate-500 text-sm">Connect with QQ</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </motion.button>

                  {/* Gmail */}
                  <motion.button onClick={() => handleConnectPlatform('gmail')} whileTap={{ scale: 0.98 }} className="w-full flex items-center gap-4 p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 transition-colors">
                    <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-800 font-semibold">Gmail</p>
                      <p className="text-slate-500 text-sm">Connect with Google</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </motion.button>

                  {/* Twitter */}
                  <motion.button onClick={() => handleConnectPlatform('twitter')} whileTap={{ scale: 0.98 }} className="w-full flex items-center gap-4 p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 transition-colors">
                    <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center">
                      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-800 font-semibold">Twitter</p>
                      <p className="text-slate-500 text-sm">Connect with Twitter</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </motion.button>

                  {/* Telegram */}
                  <motion.button onClick={() => handleConnectPlatform('telegram')} whileTap={{ scale: 0.98 }} className="w-full flex items-center gap-4 p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 transition-colors">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-800 font-semibold">Telegram</p>
                      <p className="text-slate-500 text-sm">Connect with Telegram</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </motion.button>
                </div>

                {/* Bottom Padding */}
                <div className="h-8" />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // ============================================================================
  // CONNECTING SCREEN
  // ============================================================================
  const renderConnectingScreen = () => {
    const platformInfo = {
      qq: { 
        name: 'QQ', 
        color: 'from-blue-400 to-blue-500',
        svg: (
          <svg className="w-16 h-16 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.395 15.035a39.548 39.548 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39.548 39.548 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673z"/>
          </svg>
        )
      },
      gmail: { 
        name: 'Gmail', 
        color: 'from-red-400 to-red-500',
        svg: (
          <svg className="w-16 h-16 text-red-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
          </svg>
        )
      },
      twitter: { 
        name: 'Twitter', 
        color: 'from-sky-400 to-sky-500',
        svg: (
          <svg className="w-16 h-16 text-sky-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
        )
      },
      telegram: { 
        name: 'Telegram', 
        color: 'from-blue-500 to-blue-600',
        svg: (
          <svg className="w-16 h-16 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
          </svg>
        )
      },
    };

    const platform = selectedPlatform ? platformInfo[selectedPlatform] : platformInfo.gmail;

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-100 to-white items-center justify-center px-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.6 }} className="flex flex-col items-center">
          {/* Platform Icon - No rotation, just static */}
          <div className="mb-6">
            {platform.svg}
          </div>

          {/* Loading Text */}
          <h2 className="text-slate-800 font-bold text-xl mb-2">Connecting to {platform.name}</h2>
          <p className="text-slate-500 text-sm mb-8">Please wait...</p>

          {/* Progress Bar */}
          <div className="w-64 bg-slate-200 rounded-full h-3 overflow-hidden shadow-inner">
            <motion.div initial={{ width: 0 }} animate={{ width: `${connectProgress}%` }} transition={{ duration: 0.3 }} className={`h-full bg-gradient-to-r ${platform.color} rounded-full`} />
          </div>
          <p className="text-slate-600 text-sm font-semibold mt-3">{connectProgress}%</p>
        </motion.div>
      </div>
    );
  };

  // ============================================================================
  // TUTORIAL SCREEN
  // ============================================================================
  const renderTutorialScreen = () => {
    const tutorials = [
      {
        title: language === 'en' ? 'Chat & Learn' : '聊天学习',
        description: language === 'en' 
          ? 'Chat with AI to learn about finance and earn points for every conversation!'
          : '与 AI 聊天学习金融知识，每次对话都能赚取积分！',
        image: trainingIcon,
        color: 'from-purple-400 to-purple-500',
      },
      {
        title: language === 'en' ? 'Watch & Earn' : '观看赚钱',
        description: language === 'en'
          ? 'Watch videos to earn energy and bonus points. Use energy to chat more!'
          : '观看视频赚取能量和奖励积分。使用能量进行更多聊天！',
        image: watchVideoIcon,
        color: 'from-amber-400 to-orange-500',
      },
      {
        title: language === 'en' ? 'Join Guild' : '加入公会',
        description: language === 'en'
          ? 'Team up with others in guilds, compete for rankings, and share rewards!'
          : '与其他人组队加入公会，竞争排名，分享奖励！',
        image: guildIcon,
        color: 'from-sky-400 to-blue-500',
      },
    ];

    const currentTutorial = tutorials[tutorialStep];

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Skip Button */}
        <div className="flex justify-end px-6 pt-12">
          <motion.button onClick={handleSkipTutorial} whileTap={{ scale: 0.95 }} className="text-slate-500 font-semibold text-sm">
            {language === 'en' ? 'Skip' : '跳过'}
          </motion.button>
        </div>

        {/* Tutorial Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <motion.div key={tutorialStep} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.4 }} className="flex flex-col items-center text-center">
            {/* Image Icon - No background, larger size */}
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }} 
              transition={{ duration: 2, repeat: Infinity }} 
              className="w-56 h-56 flex items-center justify-center mb-8"
            >
              <img src={currentTutorial.image} alt={currentTutorial.title} className="w-full h-full object-contain drop-shadow-2xl" />
            </motion.div>

            {/* Title & Description */}
            <h2 className="text-2xl font-black text-slate-800 mb-4">{currentTutorial.title}</h2>
            <p className="text-slate-600 text-base leading-relaxed max-w-sm">{currentTutorial.description}</p>
          </motion.div>
        </div>

        {/* Bottom Navigation */}
        <div className="px-6 pb-12">
          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mb-6">
            {tutorials.map((_, idx) => (
              <div key={idx} className={`h-2 rounded-full transition-all ${idx === tutorialStep ? 'w-8 bg-sky-500' : 'w-2 bg-slate-300'}`} />
            ))}
          </div>

          {/* Next Button */}
          <motion.button onClick={handleNextTutorial} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-gradient-to-r from-sky-400 to-sky-500 text-white font-bold py-4 rounded-2xl shadow-lg">
            {tutorialStep < 2 ? (language === 'en' ? 'Next' : '下一步') : (language === 'en' ? 'Get Started' : '开始使用')}
          </motion.button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // HOME SCREEN
  // ============================================================================
  const renderHomeDashboard = () => {
    const trainingProgress = 75;

    return (
      <div className="relative flex flex-col h-full overflow-hidden">
        {/* Background Image - Bottom Layer */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${backgroundImage})` }} />

        {/* Floating decorations */}
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-20 right-8 text-2xl z-10">⭐</motion.div>
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className="absolute top-28 left-8 text-lg z-10">✨</motion.div>

        {/* Bottom Half - White Area - Shorter, just enough for icons */}
        <div className="absolute bottom-0 left-0 right-0 h-[240px] bg-white rounded-t-[32px] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]" />

        <div className="relative z-10 flex flex-col h-full">
          {/* Header - Dark Glassmorphism */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mx-3 mt-4 bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-2.5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="relative">
                  <div className="w-9 h-9 rounded-lg overflow-hidden border-2 border-sky-400 shadow-md">
                    <img src={avatarHeaderImage} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gradient-to-br from-sky-400 to-sky-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                    <span className="text-white text-[7px] font-bold">12</span>
                  </div>
                </div>
                <div className="min-w-[50px]">
                  <p className="text-white text-[10px] font-bold truncate">Cristamatic</p>
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-0.5">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${trainingProgress}%` }} className="h-full bg-gradient-to-r from-sky-400 to-sky-500 rounded-full" />
                  </div>
                </div>
              </div>

              <div className="w-px h-6 bg-white/20" />

              <div className="flex items-center gap-1.5 flex-1">
                <div className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-sm rounded-lg px-1.5 py-1 border border-amber-400/30">
                  <img src={energyIcon} alt="Energy" className="w-3.5 h-3.5" />
                  <span className="text-white text-[9px] font-bold"><AnimatedCounter value={energy} />/{maxEnergy}</span>
                </div>
                <div className="flex items-center gap-1 bg-emerald-500/20 backdrop-blur-sm rounded-lg px-1.5 py-1 border border-emerald-400/30">
                  <img src={rewardVideoIcon} alt="Ads" className="w-3.5 h-3.5" />
                  <span className="text-white text-[9px] font-bold">{adsWatched}/{dailyAdLimit}</span>
                </div>
                <div className="flex items-center gap-1 bg-sky-500/20 backdrop-blur-sm rounded-lg px-1.5 py-1 border border-sky-400/30">
                  <img src={pointIcon} alt="Points" className="w-3.5 h-3.5" />
                  <span className="text-white text-[9px] font-bold"><AnimatedCounter value={userPoints} format={(n) => n >= 1000 ? `${(n/1000).toFixed(1)}k` : n.toString()} /></span>
                </div>
              </div>

              {/* Language Switcher - Flag style with white text */}
              <motion.button
                onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
                whileTap={{ scale: 0.9 }}
                className="flex items-center justify-center w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30"
              >
                <span className="text-xl">{language === 'en' ? '🇺🇸' : '🇨🇳'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Character - Centered and Prominent */}
          <div className="flex-1 flex items-end justify-center pb-4">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="relative">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-10 bg-gradient-to-r from-transparent via-sky-300/60 to-transparent rounded-full blur-xl" />
              <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-br from-sky-300 to-blue-400 rounded-full blur-3xl" />
              <div className="relative w-72 h-72">
                <img src={characterImage} alt="AI Character" className="w-full h-full object-contain drop-shadow-2xl" />
              </div>
              <motion.div animate={{ y: [-10, -30], opacity: [1, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -top-2 right-4 text-pink-400 text-2xl">💗</motion.div>
              {/* Dynamic Chat Bubble - Centered above bot */}
              <div className="absolute -top-6 left-0 right-0 flex justify-center pointer-events-none">
                <motion.div
                  key={botMessageIndex}
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className={`px-4 py-2 rounded-2xl shadow-lg bg-white border-2 ${
                    BOT_MESSAGES[language][botMessageIndex].type === 'warning'
                      ? 'border-red-400'
                      : BOT_MESSAGES[language][botMessageIndex].type === 'tip'
                      ? 'border-amber-400'
                      : 'border-sky-400'
                  }`}
                >
                  <p className={`text-xs font-semibold text-center ${
                    BOT_MESSAGES[language][botMessageIndex].type === 'warning'
                      ? 'text-red-500'
                      : BOT_MESSAGES[language][botMessageIndex].type === 'tip'
                      ? 'text-amber-600'
                      : 'text-sky-500'
                  }`}>{BOT_MESSAGES[language][botMessageIndex].text}</p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom White Section - Reduced padding */}
          <div className="px-4 pb-8 pt-6">
            {/* Feature Icons Row */}
            <div className="flex items-center justify-center gap-3 mb-4">
              {[
                { icon: Star, label: language === 'en' ? 'Earn' : '赚钱', color: 'from-amber-400 to-orange-400', action: () => navigateToScreen('ads') },
                { icon: Award, label: language === 'en' ? 'Challenge' : '挑战', color: 'from-sky-400 to-blue-500', action: undefined },
                { icon: Target, label: language === 'en' ? 'Premium' : '高级', color: 'from-emerald-400 to-green-500', action: () => navigateToScreen('premium') },
                { icon: Trophy, label: language === 'en' ? 'Rank' : '排名', color: 'from-purple-400 to-violet-500', action: undefined },
              ].map((item, idx) => (
                <motion.button key={idx} onClick={item.action} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + idx * 0.1 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={`flex-1 max-w-[80px] bg-gradient-to-br ${item.color} rounded-2xl shadow-lg p-3 flex flex-col items-center gap-1.5 border-2 border-white/50`}>
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <item.icon className="w-5 h-5 text-slate-700" strokeWidth={2.5} />
                  </div>
                  <p className="text-white text-[10px] font-bold">{item.label}</p>
                </motion.button>
              ))}
            </div>

            {/* Navigation Menu */}
            <div className="flex items-center justify-center gap-3">
              <div className="flex items-center bg-slate-100 rounded-full p-1">
                {[
                  { id: 'home' as const, icon: Bot, label: 'BOWT', hasNoti: false },
                  { id: 'guild' as const, icon: Users, label: language === 'en' ? 'Guild' : '公会', hasNoti: false },
                  { id: 'invite' as const, icon: UserPlus, label: language === 'en' ? 'Invite' : '邀请', hasNoti: false },
                  { id: 'rewards' as const, icon: Gift, label: language === 'en' ? 'Reward' : '奖励', hasNoti: true },
                ].map((item) => (
                  <motion.button key={item.id} onClick={() => handleNavClick(item.id)} whileTap={{ scale: 0.95 }} className={`flex items-center gap-1.5 rounded-full px-3 py-2.5 transition-all ${activeNav === item.id ? 'bg-[#FF8F2C]/20 border border-[#FF8F2C]' : ''}`}>
                    <div className="relative">
                      <item.icon className={`w-5 h-5 ${activeNav === item.id ? 'text-[#FF8F2C]' : 'text-slate-400'}`} />
                      {item.hasNoti && adsWatched < dailyAdLimit && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
                      )}
                    </div>
                    {activeNav === item.id && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#FF8F2C] text-sm font-bold">{item.label}</motion.span>}
                  </motion.button>
                ))}
              </div>

              <motion.button onClick={() => navigateToScreen('chat')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 bg-gradient-to-r from-sky-400 to-sky-500 rounded-full px-5 py-2.5 shadow-lg shadow-sky-200">
                <MessageSquare className="w-5 h-5 text-white" />
                <span className="text-white text-sm font-bold">{language === 'en' ? 'Train' : '训练'}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // CHAT SCREEN
  // ============================================================================
  const renderChatScreen = () => (
    <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white relative">
      {/* Header */}
      <div className="px-4 pt-12 pb-2 bg-white border-b border-slate-100">
        {/* Top row: Back - Title - History */}
        <div className="flex items-center justify-between">
          <motion.button onClick={() => navigateToScreen('home')} whileTap={{ scale: 0.95 }} className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-slate-600" />
          </motion.button>

          <h2 className="text-slate-800 text-sm font-bold truncate flex-1 text-center px-2">{currentSession?.title || (language === 'en' ? 'New Chat' : '新聊天')}</h2>

          <motion.button onClick={() => setShowHistorySheet(true)} whileTap={{ scale: 0.95 }} className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center relative">
            <Clock className="w-4 h-4 text-slate-600" />
            {chatSessions.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-sky-500 rounded-full text-[9px] text-white font-bold flex items-center justify-center">
                {chatSessions.length}
              </span>
            )}
          </motion.button>
        </div>

        {/* Stats row: Energy & Points centered */}
        <div className="flex items-center justify-center gap-2 mt-0.5">
          <div className="flex items-center gap-1 bg-amber-50 rounded-full px-2 py-0.5">
            <img src={energyIcon} alt="Energy" className="w-3.5 h-3.5" />
            <span className="text-slate-700 text-[10px] font-bold"><AnimatedCounter value={energy} /></span>
          </div>
          <div className="flex items-center gap-1 bg-emerald-50 rounded-full px-2 py-0.5">
            <img src={pointIcon} alt="Points" className="w-3.5 h-3.5" />
            <span className="text-slate-700 text-[10px] font-bold">+{currentSession?.totalPoints || 0}</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {chatMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-10 h-10 text-sky-500" />
            </div>
            <h3 className="text-slate-700 font-semibold mb-2">{language === 'en' ? 'Start Training!' : '开始训练！'}</h3>
            <p className="text-slate-400 text-sm">{language === 'en' ? 'Ask me anything to begin earning points. Each message costs 10 energy.' : '问我任何问题开始赚取积分。每条消息消耗 10 能量。'}</p>
          </div>
        ) : (
          chatMessages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.type === 'user' ? 'bg-sky-500 text-white rounded-br-sm' : 'bg-white text-slate-700 rounded-bl-sm shadow-md border border-slate-100'}`}>
                <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                {msg.pointsEarned && <p className="text-xs mt-1 opacity-70">+{msg.pointsEarned} points! ⭐</p>}
              </div>
            </motion.div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Attached Files Preview */}
      {attachedFiles.length > 0 && (
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100">
          <div className="flex flex-wrap gap-2">
            {attachedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-white rounded-lg px-3 py-1.5 border border-slate-200">
                {file.type.startsWith('image/') ? (
                  <ImageIcon className="w-4 h-4 text-sky-500" />
                ) : (
                  <FileText className="w-4 h-4 text-slate-500" />
                )}
                <span className="text-xs text-slate-600 max-w-[100px] truncate">{file.name}</span>
                <button onClick={() => removeFile(idx)} className="text-slate-400 hover:text-red-500">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-4 pb-8 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2 bg-slate-50 rounded-full px-3 py-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            className="hidden"
            multiple
            accept="image/*,.pdf,.doc,.docx,.txt"
          />
          <motion.button
            onClick={() => fileInputRef.current?.click()}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center border border-slate-200"
          >
            <Paperclip className="w-4 h-4 text-slate-500" />
          </motion.button>
          <input
            type="text"
            placeholder={language === 'en' ? 'Ask me anything...' : '问我任何问题...'}
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400 text-sm"
          />
          <motion.button
            onClick={handleSendMessage}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            disabled={(!chatInput.trim() && attachedFiles.length === 0) || energy < 10}
            className="w-9 h-9 bg-sky-500 rounded-full flex items-center justify-center disabled:opacity-50"
          >
            <Send className="w-4 h-4 text-white" />
          </motion.button>
        </div>
        {energy < 10 && <p className="text-center text-red-500 text-xs mt-2">{language === 'en' ? 'Not enough energy! Watch videos to earn more.' : '能量不足！观看视频获得更多能量。'}</p>}
      </div>

      {/* History Bottom Sheet */}
      <AnimatePresence>
        {showHistorySheet && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistorySheet(false)}
              className="absolute inset-0 bg-black/30 z-40"
            />

            {/* Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 max-h-[85%] flex flex-col"
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 bg-slate-300 rounded-full" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Chat History</h3>
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={createNewChat}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 bg-sky-500 text-white rounded-full px-4 py-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm font-medium">New Chat</span>
                  </motion.button>
                  <motion.button
                    onClick={() => setShowHistorySheet(false)}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center"
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </motion.button>
                </div>
              </div>

              {/* Sessions List */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
                {chatSessions.map((session) => (
                  <motion.button
                    key={session.id}
                    onClick={() => switchToSession(session.id)}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-2xl text-left transition-all ${
                      session.id === currentSessionId
                        ? 'bg-sky-50 border-2 border-sky-200'
                        : 'bg-slate-50 border-2 border-transparent hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-slate-800 font-semibold truncate">{session.title}</h4>
                        <p className="text-slate-400 text-xs mt-1">
                          {session.messages.length} messages • {new Date(session.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1 bg-emerald-50 rounded-full px-2 py-0.5">
                          <Coins className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-600 text-xs font-bold">+{session.totalPoints}</span>
                        </div>
                        {session.id === currentSessionId && (
                          <span className="text-sky-500 text-[10px] font-medium">ACTIVE</span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );

  // ============================================================================
  // ADS SCREEN (Now called EARN with multiple task types)
  // ============================================================================
  const renderAdsScreen = () => {
    const isLimitReached = adsWatched >= dailyAdLimit;

    // Video tasks with milestones
    const VIDEO_TASKS = [
      { id: 'v1', title: language === 'en' ? 'Watch Short Video' : '观看短视频', duration: '30s', energyReward: 10, pointsReward: 5, unlockAt: 0, icon: '🎬' },
      { id: 'v2', title: language === 'en' ? 'Watch Medium Video' : '观看中等视频', duration: '1m', energyReward: 20, pointsReward: 10, unlockAt: 3, icon: '📹' },
      { id: 'v3', title: language === 'en' ? 'Watch Long Video' : '观看长视频', duration: '2m', energyReward: 35, pointsReward: 20, unlockAt: 7, icon: '🎥' },
      { id: 'v4', title: language === 'en' ? 'Watch Premium Video' : '观看高级视频', duration: '3m', energyReward: 50, pointsReward: 35, unlockAt: 12, icon: '⭐' },
    ];

    // Daily tasks
    const DAILY_TASKS = [
      { id: 'd1', title: language === 'en' ? 'Daily Check-in' : '每日签到', description: language === 'en' ? 'Login every day' : '每天登录', energyReward: 15, pointsReward: 10, completed: false, icon: '📅' },
      { id: 'd2', title: language === 'en' ? 'Share to Social' : '分享到社交', description: language === 'en' ? 'Share on social media' : '分享到社交媒体', energyReward: 20, pointsReward: 15, completed: false, icon: '📱' },
      { id: 'd3', title: language === 'en' ? 'Invite Friend' : '邀请好友', description: language === 'en' ? 'Invite 1 new friend' : '邀请 1 位新朋友', energyReward: 30, pointsReward: 25, completed: false, icon: '👥' },
    ];

    // Milestone rewards
    const MILESTONES = [
      { threshold: 5, reward: language === 'en' ? '+50 Energy Bonus' : '+50 能量奖励', unlocked: adsWatched >= 5 },
      { threshold: 10, reward: language === 'en' ? '+100 Points Bonus' : '+100 积分奖励', unlocked: adsWatched >= 10 },
      { threshold: 15, reward: language === 'en' ? '+150 Energy + 200 Points' : '+150 能量 + 200 积分', unlocked: adsWatched >= 15 },
      { threshold: 20, reward: language === 'en' ? 'Premium Badge + 500 Points' : '高级徽章 + 500 积分', unlocked: adsWatched >= 20 },
    ];

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => navigateToScreen('home')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{language === 'en' ? 'Earn Rewards' : '赚取奖励'}</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Progress */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <img src={rewardVideoIcon} alt="Videos" className="w-5 h-5" />
                <span className="text-slate-800 font-semibold">{language === 'en' ? 'Daily Progress' : '每日进度'}</span>
              </div>
              <span className="text-slate-600 text-sm font-bold">{adsWatched}/{dailyAdLimit}</span>
            </div>
            <ProgressBar current={adsWatched} max={dailyAdLimit} color="bg-gradient-to-r from-emerald-400 to-emerald-500" showLabel={false} height="h-3" />
          </div>

          {/* Video Tasks */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Video Tasks' : '视频任务'}</h3>
            </div>
            <div className="space-y-2">
              {VIDEO_TASKS.map((task) => {
                const isLocked = adsWatched < task.unlockAt;
                return (
                  <motion.button
                    key={task.id}
                    onClick={isLocked ? undefined : handleWatchAd}
                    disabled={isLocked || isLimitReached}
                    whileTap={!isLocked && !isLimitReached ? { scale: 0.98 } : {}}
                    className={`w-full p-4 rounded-xl transition-all ${
                      isLocked 
                        ? 'bg-slate-50 border border-slate-200 opacity-60' 
                        : 'bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                          isLocked ? 'bg-slate-200' : 'bg-white shadow-sm'
                        }`}>
                          {isLocked ? <Lock className="w-6 h-6 text-slate-400" /> : task.icon}
                        </div>
                        <div className="text-left">
                          <p className="text-slate-800 text-sm font-semibold">{task.title}</p>
                          <p className="text-slate-500 text-xs">{task.duration}</p>
                          {isLocked && (
                            <p className="text-amber-600 text-xs font-medium mt-1">{language === 'en' ? `Unlock at ${task.unlockAt} videos` : `解锁于 ${task.unlockAt} 个视频`}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 justify-end mb-1">
                          <img src={energyIcon} alt="" className="w-4 h-4" />
                          <span className="text-amber-600 text-sm font-bold">+{task.energyReward}</span>
                        </div>
                        <div className="flex items-center gap-1 justify-end">
                          <img src={pointIcon} alt="" className="w-4 h-4" />
                          <span className="text-sky-600 text-sm font-bold">+{task.pointsReward}</span>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Daily Tasks */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-sky-500" />
              <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Daily Tasks' : '每日任务'}</h3>
            </div>
            <div className="space-y-2">
              {DAILY_TASKS.map((task) => (
                <div key={task.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm">
                        {task.icon}
                      </div>
                      <div>
                        <p className="text-slate-800 text-sm font-semibold">{task.title}</p>
                        <p className="text-slate-500 text-xs">{task.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end text-xs text-slate-600">
                        <img src={energyIcon} alt="" className="w-3 h-3" />
                        <span>+{task.energyReward}</span>
                      </div>
                      <div className="flex items-center gap-1 justify-end text-xs text-slate-600">
                        <img src={pointIcon} alt="" className="w-3 h-3" />
                        <span>+{task.pointsReward}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span className="text-slate-800 font-semibold">{language === 'en' ? 'Milestones' : '里程碑'}</span>
            </div>
            <div className="space-y-2">
              {MILESTONES.map((milestone, idx) => (
                <div key={idx} className={`flex items-center justify-between p-3 rounded-xl ${milestone.unlocked ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50 border border-slate-100'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${milestone.unlocked ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                      {milestone.unlocked ? <Check className="w-4 h-4 text-white" /> : <Lock className="w-4 h-4 text-slate-500" />}
                    </div>
                    <div>
                      <p className="text-slate-800 text-sm font-semibold">{milestone.threshold} {language === 'en' ? 'Videos' : '视频'}</p>
                      <p className="text-slate-500 text-xs">{milestone.reward}</p>
                    </div>
                  </div>
                  {milestone.unlocked && <span className="text-emerald-500 text-xs font-bold">{language === 'en' ? 'CLAIMED' : '已领取'}</span>}
                </div>
              ))}
            </div>
          </div>

          {isLimitReached && (
            <div className="text-center py-8">
              <p className="text-slate-500">{language === 'en' ? '🎉 Daily limit reached! Come back tomorrow.' : '🎉 已达每日上限！明天再来。'}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================================================
  // PREMIUM SCREEN
  // ============================================================================
  const renderPremiumScreen = () => {
    const PREMIUM_PACKAGES = [
      {
        id: 'basic',
        name: language === 'en' ? 'Basic Premium' : '基础高级',
        price: '$9.99',
        duration: language === 'en' ? '/month' : '/月',
        color: 'from-sky-400 to-blue-500',
        features: [
          { icon: '⚡', text: language === 'en' ? '+50% Energy Bonus' : '+50% 能量奖励', highlight: false },
          { icon: '💎', text: language === 'en' ? '+30% Points Multiplier' : '+30% 积分倍数', highlight: false },
          { icon: '🎯', text: language === 'en' ? 'Exclusive Daily Tasks' : '专属每日任务', highlight: false },
          { icon: '🎁', text: language === 'en' ? 'Priority Support' : '优先支持', highlight: false },
        ],
        badge: null,
      },
      {
        id: 'pro',
        name: language === 'en' ? 'Pro Premium' : '专业高级',
        price: '$19.99',
        duration: language === 'en' ? '/month' : '/月',
        color: 'from-purple-500 to-pink-500',
        features: [
          { icon: '⚡', text: language === 'en' ? '+100% Energy Bonus' : '+100% 能量奖励', highlight: true },
          { icon: '💎', text: language === 'en' ? '+60% Points Multiplier' : '+60% 积分倍数', highlight: true },
          { icon: '🎯', text: language === 'en' ? 'All Exclusive Tasks' : '所有专属任务', highlight: false },
          { icon: '🏆', text: language === 'en' ? 'Guild Boost +20%' : '公会加成 +20%', highlight: true },
          { icon: '🎁', text: language === 'en' ? 'VIP Support 24/7' : 'VIP 24/7 支持', highlight: false },
          { icon: '👑', text: language === 'en' ? 'Premium Badge' : '高级徽章', highlight: false },
        ],
        badge: language === 'en' ? 'MOST POPULAR' : '最受欢迎',
      },
    ];

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-purple-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => navigateToScreen('home')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{language === 'en' ? 'Premium Plans' : '高级套餐'}</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Premium Info Banner */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Star className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg font-bold">{language === 'en' ? 'Unlock Premium' : '解锁高级'}</h3>
                <p className="text-white/80 text-xs">{language === 'en' ? 'Boost your earnings & progress faster' : '提升收益并更快进步'}</p>
              </div>
            </div>
          </div>

          {/* Premium Packages */}
          {PREMIUM_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative bg-white rounded-2xl shadow-lg border-2 border-slate-200 overflow-hidden"
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                  {pkg.badge}
                </div>
              )}

              <div className="p-5">
                {/* Package Header */}
                <div className="mb-4">
                  <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${pkg.color} rounded-xl px-4 py-2 mb-3`}>
                    <Award className="w-5 h-5 text-white" />
                    <span className="text-white font-bold">{pkg.name}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-slate-800 text-3xl font-black">{pkg.price}</span>
                    <span className="text-slate-500 text-sm">{pkg.duration}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-5">
                  {pkg.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg ${
                        feature.highlight ? 'bg-gradient-to-br from-amber-100 to-orange-100' : 'bg-slate-50'
                      }`}>
                        {feature.icon}
                      </div>
                      <span className={`text-sm ${feature.highlight ? 'text-slate-800 font-semibold' : 'text-slate-600'}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Subscribe Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full bg-gradient-to-r ${pkg.color} text-white font-bold py-3 rounded-xl shadow-md`}
                >
                  {language === 'en' ? 'Subscribe Now' : '立即订阅'}
                </motion.button>
              </div>
            </motion.div>
          ))}

          {/* Refund Policy */}
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-emerald-800 font-bold text-sm mb-2">{language === 'en' ? '🎉 Top 10 Guild Refund Policy' : '🎉 前 10 公会退款政策'}</h4>
                <p className="text-emerald-700 text-xs leading-relaxed mb-2">
                  {language === 'en' 
                    ? <>If your guild reaches <span className="font-bold">Top 10</span> in the monthly rankings, you'll receive a <span className="font-bold">full refund</span> of your premium subscription!</>
                    : <>如果您的公会在月度排名中达到<span className="font-bold">前 10</span>，您将获得高级订阅的<span className="font-bold">全额退款</span>！</>
                  }
                </p>
                <div className="bg-white rounded-lg p-2 mt-2">
                  <p className="text-emerald-600 text-xs font-semibold">{language === 'en' ? '✓ 100% Money Back Guarantee' : '✓ 100% 退款保证'}</p>
                  <p className="text-slate-500 text-xs">{language === 'en' ? 'Valid for guilds ranked 1-10 at month end' : '适用于月末排名 1-10 的公会'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <p className="text-slate-600 text-xs leading-relaxed">
              <span className="font-semibold">{language === 'en' ? 'Terms & Conditions:' : '条款和条件：'}</span> {language === 'en' ? 'Premium subscriptions auto-renew monthly. Cancel anytime. Refund policy applies to guilds ranked 1-10 at the end of each calendar month. Refunds processed within 7 business days.' : '高级订阅每月自动续订。随时取消。退款政策适用于每个日历月末排名 1-10 的公会。退款在 7 个工作日内处理。'}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // GUILD SCREEN
  // ============================================================================
  const renderGuildScreen = () => {
    const INITIAL_STATE = {
      guildName: "Crypto Warriors",
      guildRank: 8,
      guildPoints: 456789,
      userGuildContribution: 1450,
      userGuildRank: 45,
    };

    const SAMPLE_LEADERBOARD = [
      { userId: '1', username: 'CryptoKing', points: 12450, rank: 1, isCurrentUser: false },
      { userId: '2', username: 'BlockchainPro', points: 11230, rank: 2, isCurrentUser: false },
      { userId: '3', username: 'DeFiMaster', points: 9870, rank: 3, isCurrentUser: false },
      { userId: '4', username: 'TokenTrader', points: 8560, rank: 4, isCurrentUser: false },
      { userId: '5', username: 'NFTCollector', points: 7340, rank: 5, isCurrentUser: false },
      { userId: 'current', username: 'You', points: 1450, rank: 45, isCurrentUser: true },
    ];

    const SAMPLE_GUILD_CHAT = [
      { id: 'gc1', username: 'CryptoKing', content: 'Great work everyone! We\'re climbing the ranks!', timestamp: new Date(Date.now() - 180000) },
      { id: 'gc2', username: 'BlockchainPro', content: 'Let\'s push for top 5 this month! 💪', timestamp: new Date(Date.now() - 120000) },
      { id: 'gc3', username: 'DeFiMaster', content: 'Just earned 500 points from the new campaign!', timestamp: new Date(Date.now() - 60000) },
    ];

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => navigateToScreen('home')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{language === 'en' ? 'My Guild' : '我的公会'}</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Guild Info Card */}
          <div className="bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold">{INITIAL_STATE.guildName}</h3>
                  <p className="text-white/80 text-xs">50 {language === 'en' ? 'Members' : '成员'}</p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
                <span className="text-white text-sm font-bold">#{INITIAL_STATE.guildRank}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-xs mb-1">{language === 'en' ? 'Guild Points' : '公会积分'}</p>
                <p className="text-white text-xl font-bold">{INITIAL_STATE.guildPoints.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-white/70 text-xs mb-1">{language === 'en' ? 'Your Contribution' : '您的贡献'}</p>
                <p className="text-white text-xl font-bold">{INITIAL_STATE.userGuildContribution.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Pending Members - Member Approval */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-orange-500" />
                <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Pending Members' : '待审核成员'}</h3>
              </div>
              <span className="bg-orange-100 text-orange-600 text-xs font-bold px-2 py-1 rounded-full">{pendingMembers.length}</span>
            </div>
            <div className="space-y-2">
              {pendingMembers.map((member) => (
                <div key={member.id} className="p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">{member.username.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-slate-800 text-sm font-semibold">{member.username}</p>
                        <p className="text-slate-500 text-xs">{member.points} {language === 'en' ? 'points' : '积分'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button 
                        onClick={() => handleApproveMember(member.id)}
                        whileTap={{ scale: 0.9 }} 
                        className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.button>
                      <motion.button 
                        onClick={() => handleRejectMember(member.id)}
                        whileTap={{ scale: 0.9 }} 
                        className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center"
                      >
                        <X className="w-4 h-4 text-white" />
                      </motion.button>
                    </div>
                  </div>
                  {/* Referrer Info */}
                  <div className="flex items-center gap-1.5 ml-13 mt-1">
                    <UserPlus className="w-3 h-3 text-sky-500" />
                    <span className="text-xs text-slate-500">{language === 'en' ? 'Invited by' : '邀请人'}</span>
                    <span className="text-xs text-sky-600 font-semibold">{member.referredBy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Your Rank Card */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs">{language === 'en' ? 'Your Guild Rank' : '您的公会排名'}</p>
                  <p className="text-slate-800 text-xl font-bold">#{INITIAL_STATE.userGuildRank}</p>
                </div>
              </div>
              <motion.button 
                onClick={() => setCurrentScreen('guild-leaderboard')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="bg-sky-500 text-white rounded-xl px-4 py-2 text-sm font-semibold"
              >
                {language === 'en' ? 'View Guilds' : '查看公会'}
              </motion.button>
            </div>
          </div>

          {/* Top Members */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500" />
                <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Top Members' : '顶级成员'}</h3>
              </div>
              <motion.button 
                onClick={() => setCurrentScreen('guild-members')}
                whileTap={{ scale: 0.95 }} 
                className="text-sky-500 text-sm font-medium"
              >
                {language === 'en' ? 'View All' : '查看全部'}
              </motion.button>
            </div>
            <div className="space-y-2">
              {SAMPLE_LEADERBOARD.slice(0, 5).map((member, idx) => (
                <div key={member.userId} className={`flex items-center justify-between p-3 rounded-xl ${member.isCurrentUser ? 'bg-sky-50 border border-sky-200' : 'bg-slate-50'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0 ? 'bg-amber-400 text-white' : idx === 1 ? 'bg-slate-300 text-slate-700' : idx === 2 ? 'bg-orange-300 text-white' : 'bg-slate-200 text-slate-600'}`}>
                      {member.rank}
                    </div>
                    <div>
                      <p className="text-slate-800 text-sm font-semibold">{member.username}</p>
                      <p className="text-slate-500 text-xs">{member.points.toLocaleString()} {language === 'en' ? 'pts' : '分'}</p>
                    </div>
                  </div>
                  {member.isCurrentUser && <span className="text-sky-500 text-xs font-bold">{language === 'en' ? 'YOU' : '您'}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Guild Chat */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-sky-500" />
                <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Guild Chat' : '公会聊天'}</h3>
              </div>
              <motion.button 
                onClick={() => setCurrentScreen('guild-chat')}
                whileTap={{ scale: 0.95 }} 
                className="text-sky-500 text-sm font-medium"
              >
                {language === 'en' ? 'View All' : '查看全部'}
              </motion.button>
            </div>
            <div className="space-y-3">
              {SAMPLE_GUILD_CHAT.map((msg) => (
                <div key={msg.id} className="bg-slate-50 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-slate-800 text-sm font-semibold">{msg.username}</p>
                    <p className="text-slate-400 text-xs">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <p className="text-slate-600 text-sm">{msg.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // GUILD LEADERBOARD SCREEN (Bảng xếp hạng các guild)
  // ============================================================================
  const renderGuildLeaderboardScreen = () => {
    const GUILD_LEADERBOARD = [
      { id: 'g1', name: 'Dragon Slayers', points: 1250000, members: 50, rank: 1, isCurrentGuild: false },
      { id: 'g2', name: 'Phoenix Rising', points: 980000, members: 48, rank: 2, isCurrentGuild: false },
      { id: 'g3', name: 'Thunder Wolves', points: 875000, members: 50, rank: 3, isCurrentGuild: false },
      { id: 'g4', name: 'Shadow Knights', points: 720000, members: 45, rank: 4, isCurrentGuild: false },
      { id: 'g5', name: 'Ice Warriors', points: 650000, members: 42, rank: 5, isCurrentGuild: false },
      { id: 'g6', name: 'Fire Dragons', points: 580000, members: 47, rank: 6, isCurrentGuild: false },
      { id: 'g7', name: 'Storm Riders', points: 520000, members: 44, rank: 7, isCurrentGuild: false },
      { id: 'current', name: 'Crypto Warriors', points: 456789, members: 50, rank: 8, isCurrentGuild: true },
    ];

    const topThree = GUILD_LEADERBOARD.slice(0, 3);
    const restGuilds = GUILD_LEADERBOARD.slice(3);

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => setCurrentScreen('guild')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{language === 'en' ? 'Guild Rankings' : '公会排名'}</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* TOP 3 Podium - Nổi bật */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-5 shadow-xl border-2 border-amber-200">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-6 h-6 text-amber-500" />
              <h3 className="text-slate-800 font-bold text-lg">{language === 'en' ? 'Top Guilds' : '顶级公会'}</h3>
            </div>

            {/* Rank 1 - Biggest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-2xl p-5 mb-3 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    <img src={top1Icon} alt="Top 1" className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                    <span className="text-amber-600 font-black text-sm">1</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-black text-xl mb-1">{topThree[0].name}</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-white/30 rounded-full px-2 py-1">
                      <Coins className="w-4 h-4 text-white" />
                      <span className="text-white text-sm font-bold">{topThree[0].points.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white/30 rounded-full px-2 py-1">
                      <Users className="w-4 h-4 text-white" />
                      <span className="text-white text-sm font-bold">{topThree[0].members}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Rank 2 & 3 - Side by side */}
            <div className="grid grid-cols-2 gap-3">
              {/* Rank 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-slate-300 to-slate-400 rounded-2xl p-4 shadow-md"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                    <img src={top2Icon} alt="Top 2" className="w-6 h-6" />
                  </div>
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <span className="text-slate-600 font-black text-xs">2</span>
                  </div>
                </div>
                <h4 className="text-white font-bold text-sm mb-2">{topThree[1].name}</h4>
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Coins className="w-3 h-3 text-white/80" />
                    <span className="text-white text-xs font-semibold">{topThree[1].points.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-white/80" />
                    <span className="text-white text-xs font-semibold">{topThree[1].members} {language === 'en' ? 'members' : '成员'}</span>
                  </div>
                </div>
              </motion.div>

              {/* Rank 3 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-4 shadow-md"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                    <img src={top3Icon} alt="Top 3" className="w-6 h-6" />
                  </div>
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-black text-xs">3</span>
                  </div>
                </div>
                <h4 className="text-white font-bold text-sm mb-2">{topThree[2].name}</h4>
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Coins className="w-3 h-3 text-white/80" />
                    <span className="text-white text-xs font-semibold">{topThree[2].points.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-white/80" />
                    <span className="text-white text-xs font-semibold">{topThree[2].members} {language === 'en' ? 'members' : '成员'}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Other Guilds - List Format */}
          <div className="space-y-2">
            <h3 className="text-slate-600 font-semibold text-sm px-2">{language === 'en' ? 'Other Guilds' : '其他公会'}</h3>
            {restGuilds.map((guild, idx) => (
              <motion.div
                key={guild.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                className={`p-4 rounded-xl shadow-sm ${guild.isCurrentGuild ? 'bg-gradient-to-br from-sky-400 to-blue-500' : 'bg-white border border-slate-100'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                    guild.isCurrentGuild ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {guild.rank}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-semibold text-sm ${guild.isCurrentGuild ? 'text-white' : 'text-slate-800'}`}>
                        {guild.name}
                      </h4>
                      {guild.isCurrentGuild && (
                        <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{language === 'en' ? 'YOU' : '您'}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-semibold ${guild.isCurrentGuild ? 'text-white/90' : 'text-slate-600'}`}>
                        {guild.points.toLocaleString()} pts
                      </span>
                      <span className={`text-xs ${guild.isCurrentGuild ? 'text-white/70' : 'text-slate-400'}`}>•</span>
                      <span className={`text-xs ${guild.isCurrentGuild ? 'text-white/90' : 'text-slate-500'}`}>
                        {guild.members} {language === 'en' ? 'members' : '成员'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // GUILD MEMBERS SCREEN (Cấu trúc F0-F10)
  // ============================================================================
  const renderGuildMembersScreen = () => {
    // F0 = Guild Owner, F1 = Direct referrals, F2 = F1's referrals, etc.
    const MEMBER_HIERARCHY = {
      id: 'f0',
      username: 'GuildMaster (You)',
      points: 25000,
      level: 'F0',
      isCurrentUser: true,
      children: [
        {
          id: 'f1-1',
          username: 'CryptoKing',
          points: 12450,
          level: 'F1',
          children: [
            {
              id: 'f2-1',
              username: 'TokenTrader',
              points: 8560,
              level: 'F2',
              children: [
                { id: 'f3-1', username: 'SmartContractor', points: 6120, level: 'F3', children: [] },
                { id: 'f3-2', username: 'DAOBuilder', points: 5450, level: 'F3', children: [] },
              ],
            },
            {
              id: 'f2-2',
              username: 'NFTCollector',
              points: 7340,
              level: 'F2',
              children: [],
            },
          ],
        },
        {
          id: 'f1-2',
          username: 'BlockchainPro',
          points: 11230,
          level: 'F1',
          children: [
            {
              id: 'f2-3',
              username: 'Web3Developer',
              points: 6890,
              level: 'F2',
              children: [
                { id: 'f3-3', username: 'SolidityDev', points: 4200, level: 'F3', children: [] },
              ],
            },
          ],
        },
        {
          id: 'f1-3',
          username: 'DeFiMaster',
          points: 9870,
          level: 'F1',
          children: [
            { id: 'f2-4', username: 'YieldFarmer', points: 5800, level: 'F2', children: [] },
            { id: 'f2-5', username: 'LiquidityProvider', points: 5200, level: 'F2', children: [] },
          ],
        },
      ],
    };

    const renderMemberNode = (member: any, depth: number = 0) => {
      const isExpanded = expandedMembers.has(member.id);
      const hasChildren = member.children && member.children.length > 0;
      const levelColors: Record<string, string> = {
        F0: 'from-purple-500 to-purple-600',
        F1: 'from-sky-500 to-blue-500',
        F2: 'from-emerald-500 to-green-500',
        F3: 'from-amber-500 to-orange-500',
        F4: 'from-pink-500 to-rose-500',
      };

      return (
        <div key={member.id} className="space-y-2">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
            style={{ marginLeft: `${depth * 16}px` }}
          >
            <div className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {/* Expand/Collapse Button */}
                  {hasChildren && (
                    <motion.button
                      onClick={() => toggleMemberExpand(member.id)}
                      whileTap={{ scale: 0.9 }}
                      className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center"
                    >
                      <ChevronRight className={`w-4 h-4 text-slate-600 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </motion.button>
                  )}
                  {!hasChildren && <div className="w-6" />}

                  {/* Avatar */}
                  <div className="relative">
                    <div className={`w-10 h-10 bg-gradient-to-br ${levelColors[member.level] || 'from-slate-400 to-slate-500'} rounded-full flex items-center justify-center shadow-md`}>
                      <span className="text-white font-black text-sm">{member.level}</span>
                    </div>
                  </div>

                  {/* Member Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-slate-800 text-sm font-semibold truncate">{member.username}</p>
                      {member.isCurrentUser && (
                        <span className="bg-purple-100 text-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-full">YOU</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-slate-600 text-xs font-semibold">{member.points.toLocaleString()} pts</span>
                      {hasChildren && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="text-sky-600 text-xs font-medium">{member.children.length} {member.children.length > 1 ? (language === 'en' ? 'referrals' : '推荐') : (language === 'en' ? 'referral' : '推荐')}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Chat Button */}
                  {!member.isCurrentUser && (
                    <motion.button
                      onClick={() => {
                        setSelectedChatMember(member.username);
                        setGuildChatMode('private');
                        setCurrentScreen('guild-chat');
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center"
                    >
                      <MessageSquare className="w-4 h-4 text-white" />
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Render Children */}
          {hasChildren && isExpanded && (
            <div className="space-y-2">
              {member.children.map((child: any) => renderMemberNode(child, depth + 1))}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => setCurrentScreen('guild')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{language === 'en' ? 'Member Hierarchy' : '成员层级'}</h2>
          <div className="w-10" />
        </div>

        {/* Level Legend */}
        <div className="px-4 py-3 bg-white border-b border-slate-100">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {['F0', 'F1', 'F2', 'F3', 'F4+'].map((level) => (
              <div key={level} className="flex items-center gap-1.5 bg-slate-50 rounded-full px-2.5 py-1 flex-shrink-0">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${
                  level === 'F0' ? 'from-purple-500 to-purple-600' :
                  level === 'F1' ? 'from-sky-500 to-blue-500' :
                  level === 'F2' ? 'from-emerald-500 to-green-500' :
                  level === 'F3' ? 'from-amber-500 to-orange-500' :
                  'from-pink-500 to-rose-500'
                }`} />
                <span className="text-xs font-semibold text-slate-700">{level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Member Tree */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {renderMemberNode(MEMBER_HIERARCHY)}
        </div>
      </div>
    );
  };

  // ============================================================================
  // GUILD CHAT SCREEN (Chat All hoặc Private)
  // ============================================================================
  const renderGuildChatScreen = () => {
    const ALL_CHAT_MESSAGES = [
      { id: 'gc1', username: 'CryptoKing', content: 'Great work everyone! We\'re climbing the ranks!', timestamp: new Date(Date.now() - 180000), isCurrentUser: false },
      { id: 'gc2', username: 'BlockchainPro', content: 'Let\'s push for top 5 this month! 💪', timestamp: new Date(Date.now() - 120000), isCurrentUser: false },
      { id: 'gc3', username: 'You', content: 'I just earned 500 points!', timestamp: new Date(Date.now() - 90000), isCurrentUser: true },
      { id: 'gc4', username: 'DeFiMaster', content: 'Nice! Keep it up!', timestamp: new Date(Date.now() - 60000), isCurrentUser: false },
    ];

    const PRIVATE_CHAT_MESSAGES = [
      { id: 'pm1', username: selectedChatMember || 'CryptoKing', content: 'Hey! How are you doing?', timestamp: new Date(Date.now() - 180000), isCurrentUser: false },
      { id: 'pm2', username: 'You', content: 'Good! Just earned some points', timestamp: new Date(Date.now() - 120000), isCurrentUser: true },
      { id: 'pm3', username: selectedChatMember || 'CryptoKing', content: 'Awesome! Want to team up for the next challenge?', timestamp: new Date(Date.now() - 60000), isCurrentUser: false },
    ];

    const messages = guildChatMode === 'all' ? ALL_CHAT_MESSAGES : PRIVATE_CHAT_MESSAGES;

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Header */}
        <div className="px-4 pt-12 pb-2 bg-white border-b border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <motion.button onClick={() => setCurrentScreen('guild')} whileTap={{ scale: 0.95 }} className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-slate-600" />
            </motion.button>

            <h2 className="text-slate-800 text-sm font-bold truncate flex-1 text-center px-2">
              {guildChatMode === 'all' ? (language === 'en' ? 'Guild Chat' : '公会聊天') : `${language === 'en' ? 'Chat with' : '与...聊天'} ${selectedChatMember}`}
            </h2>

            <div className="w-9" />
          </div>

          {/* Chat Mode Toggle */}
          <div className="flex items-center bg-slate-100 rounded-full p-1">
            <motion.button
              onClick={() => setGuildChatMode('all')}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                guildChatMode === 'all' ? 'bg-sky-500 text-white' : 'text-slate-600'
              }`}
            >
              {language === 'en' ? 'All Chat' : '全部聊天'}
            </motion.button>
            <motion.button
              onClick={() => {
                setGuildChatMode('private');
                if (!selectedChatMember) setSelectedChatMember('CryptoKing');
              }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                guildChatMode === 'private' ? 'bg-sky-500 text-white' : 'text-slate-600'
              }`}
            >
              {language === 'en' ? 'Private' : '私聊'}
            </motion.button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.isCurrentUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[75%] ${msg.isCurrentUser ? '' : ''}`}>
                {!msg.isCurrentUser && (
                  <p className="text-slate-600 text-xs font-semibold mb-1 ml-1">{msg.username}</p>
                )}
                <div className={`px-4 py-3 rounded-2xl ${
                  msg.isCurrentUser
                    ? 'bg-sky-500 text-white rounded-br-sm'
                    : 'bg-white text-slate-700 rounded-bl-sm shadow-md border border-slate-100'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                </div>
                <p className={`text-xs text-slate-400 mt-1 ${msg.isCurrentUser ? 'text-right' : 'text-left'} ml-1`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-4 pb-8 bg-white border-t border-slate-100">
          <div className="flex items-center gap-2 bg-slate-50 rounded-full px-3 py-2">
            <input
              type="text"
              placeholder={guildChatMode === 'all' ? (language === 'en' ? 'Message to guild...' : '发送消息到公会...') : `${language === 'en' ? 'Message to' : '发送消息给'} ${selectedChatMember}...`}
              value={guildChatInput}
              onChange={(e) => setGuildChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && guildChatInput.trim()) {
                  // Handle send message
                  setGuildChatInput('');
                }
              }}
              className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400 text-sm"
            />
            <motion.button
              onClick={() => {
                if (guildChatInput.trim()) {
                  // Handle send message
                  setGuildChatInput('');
                }
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={!guildChatInput.trim()}
              className="w-9 h-9 bg-sky-500 rounded-full flex items-center justify-center disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // INVITE SCREEN
  // ============================================================================
  const renderInviteScreen = () => {
    const CURRENT_GUILD = "Crypto Warriors";
    const INVITE_LINK = "https://blowfi.app/invite/USER123";
    
    // User's own referral tree (their F1, F2, F3...)
    const MY_REFERRAL_TREE = {
      id: 'me',
      username: 'You',
      points: 1450,
      level: 'F0',
      isCurrentUser: true,
      children: [
        {
          id: 'f1-1',
          username: 'NewTrader123',
          points: 850,
          level: 'F1',
          joinedDate: '2 days ago',
          children: [
            {
              id: 'f2-1',
              username: 'CryptoFan88',
              points: 420,
              level: 'F2',
              joinedDate: '1 day ago',
              children: [],
            },
          ],
        },
        {
          id: 'f1-2',
          username: 'BlockchainBob',
          points: 1200,
          level: 'F1',
          joinedDate: '5 days ago',
          children: [
            {
              id: 'f2-2',
              username: 'TokenMaster',
              points: 680,
              level: 'F2',
              joinedDate: '3 days ago',
              children: [],
            },
            {
              id: 'f2-3',
              username: 'DeFiDave',
              points: 520,
              level: 'F2',
              joinedDate: '2 days ago',
              children: [],
            },
          ],
        },
      ],
    };

    const totalReferrals = 5; // Total F1 + F2 + F3...
    const totalEarnings = 3670; // Total points from referrals

    const renderReferralNode = (member: any, depth: number = 0) => {
      const isExpanded = expandedMembers.has(member.id);
      const hasChildren = member.children && member.children.length > 0;
      const levelColors: Record<string, string> = {
        F0: 'from-purple-500 to-purple-600',
        F1: 'from-sky-500 to-blue-500',
        F2: 'from-emerald-500 to-green-500',
        F3: 'from-amber-500 to-orange-500',
      };

      return (
        <div key={member.id} className="space-y-2">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
            style={{ marginLeft: `${depth * 16}px` }}
          >
            <div className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {hasChildren && (
                    <motion.button
                      onClick={() => toggleMemberExpand(member.id)}
                      whileTap={{ scale: 0.9 }}
                      className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center"
                    >
                      <ChevronRight className={`w-4 h-4 text-slate-600 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </motion.button>
                  )}
                  {!hasChildren && <div className="w-6" />}

                  <div className="relative">
                    <div className={`w-10 h-10 bg-gradient-to-br ${levelColors[member.level] || 'from-slate-400 to-slate-500'} rounded-full flex items-center justify-center shadow-md`}>
                      <span className="text-white font-black text-sm">{member.level}</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-slate-800 text-sm font-semibold truncate">{member.username}</p>
                      {member.isCurrentUser && (
                        <span className="bg-purple-100 text-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{language === 'en' ? 'YOU' : '您'}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-slate-600 text-xs font-semibold">{member.points.toLocaleString()} {language === 'en' ? 'pts' : '分'}</span>
                      {member.joinedDate && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-400 text-xs">{member.joinedDate}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {hasChildren && isExpanded && (
            <div className="space-y-2">
              {member.children.map((child: any) => renderReferralNode(child, depth + 1))}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-purple-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => navigateToScreen('home')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{t('inviteFriends')}</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Guild Info Banner */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <UserPlus className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg font-bold">{t('inviteTo')} {CURRENT_GUILD}</h3>
                <p className="text-white/80 text-xs">{t('earnRewardsReferral')}</p>
              </div>
            </div>
          </div>

          {/* Invite Link Card */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <Gift className="w-5 h-5 text-sky-500" />
              <h3 className="text-slate-800 font-semibold">{t('yourInviteLink')}</h3>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 mb-3">
              <p className="text-slate-600 text-xs font-mono break-all">{INVITE_LINK}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <motion.button whileTap={{ scale: 0.98 }} className="bg-sky-500 text-white rounded-xl py-2 text-sm font-semibold">
                {t('copyLink')}
              </motion.button>
              <motion.button whileTap={{ scale: 0.98 }} className="bg-emerald-500 text-white rounded-xl py-2 text-sm font-semibold">
                {t('share')}
              </motion.button>
            </div>
          </div>

          {/* Referral Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-slate-500 text-xs">{t('totalReferrals')}</span>
              </div>
              <p className="text-slate-800 text-2xl font-bold">{totalReferrals}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="w-5 h-5 text-amber-500" />
                <span className="text-slate-500 text-xs">{t('totalEarnings')}</span>
              </div>
              <p className="text-slate-800 text-2xl font-bold">{totalEarnings}</p>
            </div>
          </div>

          {/* My Referral Tree */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-sky-500" />
              <h3 className="text-slate-800 font-semibold">{t('myReferralTree')}</h3>
            </div>
            <div className="space-y-2">
              {renderReferralNode(MY_REFERRAL_TREE)}
            </div>
          </div>

          {/* Referral Rewards Info */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200">
            <h4 className="text-amber-800 font-bold text-sm mb-2">💰 {t('referralRewards')}</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-amber-700 text-xs">F1 {t('direct')}</span>
                <span className="text-amber-800 text-xs font-bold">{language === 'en' ? '10% of their earnings' : '10% ' + t('ofTheirEarnings')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-amber-700 text-xs">F2</span>
                <span className="text-amber-800 text-xs font-bold">{language === 'en' ? '5% of their earnings' : '5% ' + t('ofTheirEarnings')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-amber-700 text-xs">F3+</span>
                <span className="text-amber-800 text-xs font-bold">{language === 'en' ? '2% of their earnings' : '2% ' + t('ofTheirEarnings')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // REWARDS SCREEN
  // ============================================================================
  const renderRewardsScreen = () => {
    const INITIAL_STATE = {
      claimablePoints: 11450,
      monthlyPoints: 7000,
      monthlyPoolTotal: 42350,
      estimatedEarnings: 38.50,
    };

    const SAMPLE_POINTS_BREAKDOWN = {
      personalFarming: 1850,
      guildBonuses: 920,
      campaigns: 480,
      referrals: 200,
    };

    const SAMPLE_CLAIM_HISTORY = [
      { id: 'claim1', date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), amount: 8500, rewardType: 'Gift Card', status: 'completed' },
      { id: 'claim2', date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), amount: 12300, rewardType: 'Partner Rewards', status: 'completed' },
      { id: 'claim3', date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), amount: 6750, rewardType: 'Platform Credits', status: 'completed' },
    ];

    const REWARD_OPTIONS = [
      { id: 'giftcard', type: 'Gift Card', title: language === 'en' ? 'Digital Gift Card' : '数字礼品卡', description: language === 'en' ? 'Redeem as gift cards' : '兑换为礼品卡', icon: 'DollarSign' },
      { id: 'partner', type: 'Partner Rewards', title: language === 'en' ? 'Partner Rewards' : '合作伙伴奖励', description: language === 'en' ? 'Get bonus rewards from partners' : '从合作伙伴获得奖励', icon: 'Coins' },
      { id: 'credits', type: 'Platform Credits', title: language === 'en' ? 'Platform Credits' : '平台积分', description: language === 'en' ? 'In-app credits with 10% bonus' : '应用内积分，额外 10% 奖励', icon: 'Zap' },
    ];

    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-white border-b border-slate-100">
          <motion.button onClick={() => navigateToScreen('home')} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </motion.button>
          <h2 className="text-slate-800 text-lg font-bold">{language === 'en' ? 'Rewards' : '奖励'}</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Claimable Points Card */}
          <div className="bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Gift className="w-6 h-6 text-white" />
              <span className="text-white/80 text-sm font-medium">{language === 'en' ? 'Available to Claim' : '可领取'}</span>
            </div>
            <h2 className="text-white text-4xl font-bold mb-4">
              <AnimatedCounter value={INITIAL_STATE.claimablePoints} format={(n) => n.toLocaleString()} />
            </h2>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-white text-emerald-600 rounded-xl py-3 font-bold shadow-md">
              {language === 'en' ? 'Claim Rewards' : '领取奖励'}
            </motion.button>
          </div>

          {/* Monthly Pool Card */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Monthly Pool' : '月度奖池'}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-sky-50 rounded-xl p-3">
                <p className="text-slate-500 text-xs mb-1">{language === 'en' ? 'Total Pool' : '总奖池'}</p>
                <p className="text-slate-800 text-lg font-bold">
                  <AnimatedCounter value={INITIAL_STATE.monthlyPoolTotal} format={(n) => n.toLocaleString()} />
                </p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-3">
                <p className="text-slate-500 text-xs mb-1">{language === 'en' ? 'Your Estimate' : '您的预估'}</p>
                <p className="text-emerald-600 text-lg font-bold">
                  $<AnimatedCounter value={INITIAL_STATE.estimatedEarnings} format={(n) => n.toFixed(2)} />
                </p>
              </div>
            </div>
          </div>

          {/* Points Breakdown */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-sky-500" />
              <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Points Breakdown' : '积分明细'}</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                  <span className="text-slate-600 text-sm">{language === 'en' ? 'Personal Farming' : '个人挖矿'}</span>
                </div>
                <span className="text-slate-800 font-semibold">{SAMPLE_POINTS_BREAKDOWN.personalFarming.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-slate-600 text-sm">{language === 'en' ? 'Guild Bonuses' : '公会奖励'}</span>
                </div>
                <span className="text-slate-800 font-semibold">{SAMPLE_POINTS_BREAKDOWN.guildBonuses.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-slate-600 text-sm">{language === 'en' ? 'Campaigns' : '活动'}</span>
                </div>
                <span className="text-slate-800 font-semibold">{SAMPLE_POINTS_BREAKDOWN.campaigns.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-slate-600 text-sm">{language === 'en' ? 'Referrals' : '推荐'}</span>
                </div>
                <span className="text-slate-800 font-semibold">{SAMPLE_POINTS_BREAKDOWN.referrals.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Reward Options */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Coins className="w-5 h-5 text-amber-500" />
              <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Claim As' : '领取为'}</h3>
            </div>
            <div className="space-y-2">
              {REWARD_OPTIONS.map((option) => (
                <motion.button key={option.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-xl p-3 flex items-center gap-3 transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-lg flex items-center justify-center">
                    {option.icon === 'DollarSign' && <Coins className="w-5 h-5 text-white" />}
                    {option.icon === 'Coins' && <Coins className="w-5 h-5 text-white" />}
                    {option.icon === 'Zap' && <Zap className="w-5 h-5 text-white" />}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-slate-800 text-sm font-semibold">{option.title}</p>
                    <p className="text-slate-500 text-xs">{option.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Claim History */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-purple-500" />
              <h3 className="text-slate-800 font-semibold">{language === 'en' ? 'Claim History' : '领取历史'}</h3>
            </div>
            <div className="space-y-2">
              {SAMPLE_CLAIM_HISTORY.map((claim) => (
                <div key={claim.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div>
                    <p className="text-slate-800 text-sm font-semibold">{claim.amount.toLocaleString()} pts</p>
                    <p className="text-slate-500 text-xs">{claim.rewardType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-xs">{new Date(claim.date).toLocaleDateString()}</p>
                    <div className="flex items-center gap-1 justify-end mt-1">
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span className="text-emerald-500 text-xs font-medium">{language === 'en' ? 'Completed' : '已完成'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER CURRENT SCREEN
  // ============================================================================
  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'onboard': return renderOnboardScreen();
      case 'connecting': return renderConnectingScreen();
      case 'tutorial': return renderTutorialScreen();
      case 'chat': return renderChatScreen();
      case 'ads': return renderAdsScreen();
      case 'premium': return renderPremiumScreen();
      case 'guild': return renderGuildScreen();
      case 'guild-leaderboard': return renderGuildLeaderboardScreen();
      case 'guild-members': return renderGuildMembersScreen();
      case 'guild-chat': return renderGuildChatScreen();
      case 'invite': return renderInviteScreen();
      case 'rewards': return renderRewardsScreen();
      default: return renderHomeDashboard();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="relative w-[393px] h-[852px] bg-white overflow-hidden rounded-[40px] shadow-2xl border-4 border-slate-200">
        <AnimatePresence mode="wait">
          <motion.div key={currentScreen} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="h-full">
            {renderCurrentScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AITrainingPlatformApp;
