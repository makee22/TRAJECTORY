import React, { useState, useEffect } from 'react';
import { 
  Home, Target, Coins, ShieldAlert, Settings as SettingsIcon, Landmark, Sliders, Shield, Award,
  Battery, Wifi, Compass, HelpCircle, Smartphone, Info, RefreshCw, Plus, Search, User, Lock, Globe,
  Activity, Send, CheckCircle, ChevronRight, AlertTriangle, Play, Menu, X, Check, Zap, Eye, Key, TrendingUp, DollarSign, Bell,
  Sparkles, Brain
} from 'lucide-react';

// Import all 23 High-Fidelity modular screen components
import GoalDetailsScreen from './components/GoalDetailsScreen';
import DefineVectorScreen from './components/DefineVectorScreen';
import CashFlowScreen from './components/CashFlowScreen';
import IntelligenceSignalsScreen from './components/IntelligenceSignalsScreen';
import SettingsScreen from './components/SettingsScreen';
import FinancialDragScreen from './components/FinancialDragScreen';
import NetWorthScreen from './components/NetWorthScreen';
import DecisionSimulatorScreen from './components/DecisionSimulatorScreen';
import RiskSwapScreen from './components/RiskSwapScreen';
import SubscriptionPlansScreen from './components/SubscriptionPlansScreen';

import WelcomeScreen from './components/WelcomeScreen';
import AnalyzingGaugeScreen from './components/AnalyzingGaugeScreen';
import FirstBriefScreen from './components/FirstBriefScreen';
import SyncBankScreen from './components/SyncBankScreen';
import SplashScreen from './components/SplashScreen';
import AlertsHubScreen from './components/AlertsHubScreen';
import DecisionHubOverviewScreen from './components/DecisionHubOverviewScreen';
import GoalsHomeHubScreen from './components/GoalsHomeHubScreen';
import WealthEngineCockpitScreen from './components/WealthEngineCockpitScreen';
import CommercialRefinanceScreen from './components/CommercialRefinanceScreen';
import AssetsBreakdownScreen from './components/AssetsBreakdownScreen';
import ProfileSettingsScreen from './components/ProfileSettingsScreen';
import CreateGoalFormScreen from './components/CreateGoalFormScreen';
import FinancialHealthScorecard from './components/FinancialHealthScorecard';

import {
  LifeEventPredictionCard,
  FutureRiskRadar,
  MomentumForecastCard,
  OpportunitySequencingEngine,
  PersonalFinancialPlaybooks,
  LifeStoryEngine,
  WhatHappensNextWidget
} from './components/PredictiveLifeIntelligence';

import { BANK_INSTITUTIONS, INITIAL_GOALS, INITIAL_ALERTS } from './data';
import { BankInstitution, Goal, AlertNotification } from './types';

export default function App() {
  // Navigation & Direct Selection State
  const [activeScreen, setActiveScreen] = useState<number>(11); // Default to Welcome Screen 11 onboarding
  const [simTime, setSimTime] = useState<string>('09:41 AM');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Dynamic Status Bar Time
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setSimTime(`${hours}:${minutes} ${ampm}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  // Shared synchronized states linking all 23 screens
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS);
  const [alerts, setAlerts] = useState<AlertNotification[]>(INITIAL_ALERTS);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>('goal-1');
  const [selectedMilestones, setSelectedMilestones] = useState<string[]>([
    'Buy of Home', 'Retire Early', 'Wealth Building'
  ]);
  const [vacationCost, setVacationCost] = useState<number>(450000);
  const [debtOptimized, setDebtOptimized] = useState<boolean>(false);
  const [trsExecuted, setTrsExecuted] = useState<boolean>(false);
  const [activeSubscriptionTier, setActiveSubscriptionTier] = useState<'Free' | 'Plus' | 'Pro'>('Plus');
  const [verifiedBalance, setVerifiedBalance] = useState<number>(4892450);

  // App settings parameters
  const [biometricsEnabled, setBiometricsEnabled] = useState<boolean>(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [voiceModeEnabled, setVoiceModeEnabled] = useState<boolean>(false);
  const [systemLanguage, setSystemLanguage] = useState<string>('English');

  // Interactive Outflows parameter lists
  const [luxuryLifestyle, setLuxuryLifestyle] = useState<number>(2120);
  const [operatingExpenses, setOperatingExpenses] = useState<number>(5222);
  const [transactions, setTransactions] = useState([
    { id: 'tx-1', name: 'SpaceX Option Yield', type: 'Equity', date: 'June 15', amount: -14000 },
    { id: 'tx-2', name: 'Morgan Stanley Dividends', type: 'Investment', date: 'June 10', amount: 3200 },
    { id: 'tx-3', name: 'Premium Cloud Host Float', type: 'Operating Cost', date: 'June 08', amount: -680 },
    { id: 'tx-4', name: 'Aviation Option Liquidation', type: 'Alpha Cash', date: 'June 01', amount: 9500 }
  ]);

  // Tech alert switches
  const [semiconductorRebalanced, setSemiconductorRebalanced] = useState<boolean>(false);
  const [singaporeAccessBlocked, setSingaporeAccessBlocked] = useState<boolean>(false);

  // Recommendations checklists
  const [activeRecommendations, setActiveRecommendations] = useState([
    { id: 'rec-1', name: 'Cancel Unused Streaming Services', impact: 'Reclaims +$140/mo', done: false },
    { id: 'rec-2', name: 'Lock Total Return Swap on Sovereign Yields', impact: 'Mitigates -$1,210 inflation spike', done: false },
    { id: 'rec-3', name: 'Refinance High-Interest Sapphire Principal', impact: 'Reclaims +$18,400 annual drag', done: false }
  ]);

  const [linkedBanks, setLinkedBanks] = useState([
    { id: 'chase', name: 'CHASE BANK', balance: 1420100, lastSynced: 'Just now' },
    { id: 'boa', name: 'BANK OF AMERICA', balance: 2154350, lastSynced: '10m ago' },
    { id: 'wells', name: 'WELLS FARGO', balance: 1318000, lastSynced: '1h ago' }
  ]);

  // Synchronized mathematical metrics
  const baseTimeline = 18;
  const simulationMilestoneImpact = Math.floor(vacationCost / 45000); 
  const dragReclamationTimelineModifier = debtOptimized ? -4 : 0; 
  const trsHedgeTimelineModifier = trsExecuted ? -2 : 0; 
  const subscriptionMembershipFactor = activeSubscriptionTier === 'Pro' ? -2 : activeSubscriptionTier === 'Plus' ? -1 : 0;

  const adjustedTimelineMonths = Math.max(
    6,
    baseTimeline + simulationMilestoneImpact + dragReclamationTimelineModifier + trsHedgeTimelineModifier + subscriptionMembershipFactor
  );

  // Dynamic state handlers
  const toggleMilestone = (name: string) => {
    setSelectedMilestones(prev => 
      prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]
    );
  };

  const toggleRecommendation = (id: string) => {
    setActiveRecommendations(prev =>
      prev.map(rec => {
        if (rec.id === id) {
          const updated = !rec.done;
          if (id === 'rec-2' && updated) setTrsExecuted(true);
          if (id === 'rec-3' && updated) setDebtOptimized(true);
          return { ...rec, done: updated };
        }
        return rec;
      })
    );
  };

  const handleAddTransaction = (name: string, amount: number, type: 'Income' | 'Expense') => {
    const txAmount = type === 'Expense' ? -amount : amount;
    const newTx = {
      id: `tx-${Date.now()}`,
      name,
      type: `${type} stream added`,
      date: 'Just now',
      amount: txAmount
    };
    setTransactions([newTx, ...transactions]);
    setVerifiedBalance(prev => prev + txAmount);
  };

  const handleAddNewAccount = (bankName: string, balance: number) => {
    const newAcc = {
      id: `bank-${Date.now()}`,
      name: bankName.toUpperCase(),
      balance,
      lastSynced: 'Just now'
    };
    setLinkedBanks([...linkedBanks, newAcc]);
    setVerifiedBalance(prev => prev + balance);
    setActiveScreen(7); // Jump directly to Net Worth Verified screen
  };

  const handleExecuteScenarioResult = (name: string, cost: number, months: number) => {
    if (!selectedMilestones.includes(name)) {
      setSelectedMilestones([...selectedMilestones, name]);
    }
    setActiveScreen(1); // Jump to Goal Details
  };

  const handleSaveGoal = (newGoalData: {
    name: string;
    category: 'REAL ESTATE' | 'VENTURE' | 'LIFESTYLE' | 'PORTFOLIO';
    targetAmount: number;
    monthlyContribution: number;
    timelineMonths: number;
  }) => {
    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      name: newGoalData.name,
      category: newGoalData.category,
      targetAmount: newGoalData.targetAmount,
      currentAmount: 0,
      timelineMonths: newGoalData.timelineMonths,
      monthlyContribution: newGoalData.monthlyContribution,
      arrivalDate: 'TBD',
      priority: false,
      momentumScore: 'Calculating'
    };
    setGoals([newGoal, ...goals]);
    setActiveScreen(18); // Jump to Goals Home/Creator list
  };

  // Priority 6: Live Conversion Analytics Feed State
  interface AnalyticsLog {
    id: string;
    eventName: 'Opportunity Viewed' | 'Opportunity Saved' | 'Opportunity Started' | 'Opportunity Completed';
    opportunityName: string;
    timestamp: string;
  }

  const [analyticsLogs, setAnalyticsLogs] = useState<AnalyticsLog[]>([
    { id: 'initial-1', eventName: 'Opportunity Viewed', opportunityName: 'Auto & Margin Debt Refinance', timestamp: '09:41 AM' },
    { id: 'initial-2', eventName: 'Opportunity Saved', opportunityName: 'Auto & Margin Debt Refinance', timestamp: '09:42 AM' }
  ]);

  const recordAnalytics = (
    eventName: 'Opportunity Viewed' | 'Opportunity Saved' | 'Opportunity Started' | 'Opportunity Completed', 
    opportunityName: string
  ) => {
    setAnalyticsLogs(prev => {
      // Avoid duplicate consecutive identical state triggers
      if (prev.length > 0 && prev[0].eventName === eventName && prev[0].opportunityName === opportunityName) {
        return prev;
      }
      return [
        {
          id: `log-${Date.now()}-${Math.random()}`,
          eventName,
          opportunityName,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        },
        ...prev
      ];
    });
  };

  const onExecuteTRS = () => {
    setTrsExecuted(true);
    setActiveRecommendations(prev =>
      prev.map(rec => rec.id === 'rec-2' ? { ...rec, done: true } : rec)
    );
    recordAnalytics('Opportunity Completed', 'Sovereign CPI Swaps Hedges');
  };

  const onConsolidate = () => {
    setDebtOptimized(true);
    setActiveRecommendations(prev =>
      prev.map(rec => rec.id === 'rec-3' ? { ...rec, done: true } : rec)
    );
    recordAnalytics('Opportunity Completed', 'Auto & Margin Debt Refinance');
  };

  // Watch screen transitions to log view events
  useEffect(() => {
    if (activeScreen === 19) {
      recordAnalytics('Opportunity Viewed', 'Auto & Margin Debt Refinance');
    } else if (activeScreen === 20) {
      recordAnalytics('Opportunity Viewed', 'Sovereign CPI Swaps Hedges');
    } else if (activeScreen === 12) {
      recordAnalytics('Opportunity Viewed', 'Digital Sweeper Redundant Subscriptions');
    }
  }, [activeScreen]);

  const handleResetEcosystem = () => {
    setSelectedMilestones(['Buy of Home']);
    setVacationCost(450000);
    setDebtOptimized(false);
    setTrsExecuted(false);
    setActiveSubscriptionTier('Free');
    setVerifiedBalance(4892450);
    setLuxuryLifestyle(2120);
    setOperatingExpenses(5222);
    setSemiconductorRebalanced(false);
    setSingaporeAccessBlocked(false);
    setActiveRecommendations([
      { id: 'rec-1', name: 'Cancel Unused Streaming Services', impact: 'Reclaims +$140/mo', done: false },
      { id: 'rec-2', name: 'Lock Total Return Swap on Sovereign Yields', impact: 'Mitigates -$1,210 inflation spike', done: false },
      { id: 'rec-3', name: 'Refinance High-Interest Sapphire Principal', impact: 'Reclaims +$18,400 annual drag', done: false }
    ]);
  };

  const [showScoreBreakdown, setShowScoreBreakdown] = useState<boolean>(false);
  const [showWeeklyReview, setShowWeeklyReview] = useState<boolean>(false);
  const [predictiveTab, setPredictiveTab] = useState<'radar' | 'predictions' | 'forecast' | 'roadmaps' | 'playbooks' | 'lifestory'>('radar');
  const dynamicScore = Math.min(990, 782 + Math.floor((verifiedBalance - 4892450) / 100000) * 3 + (debtOptimized ? 75 : 0) + (trsExecuted ? 40 : 0) - Math.floor((luxuryLifestyle - 2120) / 100));

  // Complete definition of all 24 screens of the premium wealth ecosystem
  const screens = [
    { id: 1, name: 'Splash', desc: 'Brand introduction, hexagonal logo presentation.', icon: Shield, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 2, name: 'Welcome', desc: 'Trajectory value proposition and onboarding initialization.', icon: Compass, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 3, name: 'Connect Trajectory', desc: 'Link banking accounts manually or via secure Plaid gateway.', icon: Landmark, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 4, name: 'Goals Selection', desc: 'Choose primary financial objectives & active targets.', icon: Target, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 5, name: 'Financial Snapshot', desc: 'Imported snapshot of net worth assets, debts & cash ratios.', icon: Activity, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 6, name: 'Trajectory Calculation', desc: 'Score ring generation, growth status and raw analytics.', icon: RefreshCw, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 7, name: 'First Brief', desc: 'Initial intelligence brief: top opportunity, key risk.', icon: Info, category: 'Onboarding', color: 'text-[#00C9A7]' },
    { id: 8, name: 'Home Center', desc: 'Daily command center, core brief and recommendations.', icon: Home, category: 'Dashboards', color: 'text-[#00C9A7]' },
    { id: 9, name: 'Wealth Overview', desc: 'Engine overview, wealth drivers, capital mass tracker.', icon: Globe, category: 'Dashboards', color: 'text-[#00C9A7]' },
    { id: 10, name: 'Assets Detail', desc: 'Allocation: investments, real estate, cash allocations.', icon: Landmark, category: 'Vaults & Plaid', color: 'text-[#00C9A7]' },
    { id: 11, name: 'Debt Detail', desc: 'Credit cards, mortgages, auto and student loan drag guides.', icon: ShieldAlert, category: 'Refinance & Swaps', color: 'text-amber-400' },
    { id: 12, name: 'Cash Flow', desc: 'Track primary monthly income, luxury spending limits & trends.', icon: Coins, category: 'Cash Surplus', color: 'text-[#00C9A7]' },
    { id: 13, name: 'Goals Hub', desc: 'Primary checklist of active objectives & timeline charts.', icon: Target, category: 'Milestones', color: 'text-[#00C9A7]' },
    { id: 14, name: 'Goal Detail', desc: 'Detailed view of single milestone S-curves and forecast rules.', icon: Target, category: 'Milestones', color: 'text-[#00C9A7]' },
    { id: 15, name: 'Create Goal', desc: 'Interactive planner form for customizable target limits.', icon: Plus, category: 'Milestones', color: 'text-[#00C9A7]' },
    { id: 16, name: 'Decisions Hub', desc: 'Overview of run outcomes, active sims & preset templates.', icon: Sliders, category: 'Milestones', color: 'text-sky-400' },
    { id: 17, name: 'Decision Simulator', desc: 'Interactive outcome simulator for job shift, home buys & assets.', icon: Sliders, category: 'Milestones', color: 'text-[#00C9A7]' },
    { id: 18, name: 'Signals Feed', desc: 'Intelligence signal feed, opportunities & weekly alerts history.', icon: Compass, category: 'Signals', color: 'text-orange-400' },
    { id: 19, name: 'Opportunity Detail', desc: 'Commercial mortgage refinancing +$18,200 asset reclaimer.', icon: Zap, category: 'Signals', color: 'text-[#00C9A7]' },
    { id: 20, name: 'Risk Detail', desc: 'High-severity risk, emergency fund & sovereign yield swaps.', icon: Shield, category: 'Signals', color: 'text-rose-500' },
    { id: 21, name: 'Notifications', desc: 'Live warnings feed, critical trades and gateway updates.', icon: Bell, category: 'Signals', color: 'text-rose-400' },
    { id: 22, name: 'Profile Settings', desc: 'User credentials, overall historical record levels.', icon: User, category: 'Core', color: 'text-[#00C9A7]' },
    { id: 23, name: 'Settings Hub', desc: 'Integrations, system preferences & biometrics toggles.', icon: SettingsIcon, category: 'Core', color: 'text-slate-400' },
    { id: 24, name: 'Subscription Cockpit', desc: 'Compare and select Free, Pro or Premium Elite pricing plans.', icon: Award, category: 'Core', color: 'text-[#00C9A7]' }
  ];

  const filteredScreens = screens.filter(scr => {
    const matchesSearch = scr.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scr.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || scr.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#070A0F] text-white flex flex-col lg:flex-row font-sans">
      
      {/* 23-SCREEN DYNAMIC CONTROL SIDEBOARD */}
      <div className="w-full lg:w-96 bg-[#0C101A] border-b lg:border-b-0 lg:border-r border-slate-900 p-5 flex flex-col justify-between shrink-0 h-auto lg:h-screen lg:overflow-y-auto z-10 select-none">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-7 h-7 text-[#00C9A7] animate-pulse" />
            <div>
              <h1 className="text-base font-black tracking-widest text-[#0F172A] uppercase font-mono leading-none">MOMENTUM ELITE</h1>
              <p className="text-[9px] text-[#00C9A7] font-semibold font-mono tracking-wider mt-1">24-SCREEN SUITE</p>
            </div>
          </div>
 
          <div className="p-3 bg-slate-950/75 rounded-xl border border-slate-900/60 text-[11px] text-slate-400 leading-relaxed font-mono">
            <p>
              The premium simulation engine contains exactly <strong className="text-[#00C9A7]">24 distinct screen modes</strong>. Select any layout below to render it on the high-fidelity mobile prototype.
            </p>
          </div>
 
          {/* Search bar inside direct selection container */}
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search 24 screens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 text-xs text-slate-200 pl-8 pr-3 py-2 rounded-lg border border-slate-900 focus:outline-none focus:border-[#00C9A7]/50 font-mono"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
              >
                ×
              </button>
            )}
          </div>
 
          {/* Quick Categorization Badges */}
          <div className="flex flex-wrap gap-1">
            {['All', 'Onboarding', 'Dashboards', 'Milestones', 'Cash Surplus', 'Vaults & Plaid', 'Signals', 'Refinance & Swaps', 'Core'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                  selectedCategory === cat 
                    ? 'bg-[#00C9A7] text-white' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 cursor-pointer'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Scrollable grid menu */}
          <div className="space-y-1 pt-1 max-h-[360px] lg:max-h-[500px] overflow-y-auto pr-1">
            <span className="text-[9px] font-bold text-slate-500 tracking-wider font-mono uppercase block mb-1">
              PROTOTYPE SCREEN DIRECT SELECTOR ({filteredScreens.length})
            </span>
            <div className="space-y-1">
              {filteredScreens.map(scr => {
                const ScreenIcon = scr.icon;
                const isActive = activeScreen === scr.id;
                return (                  <button
                    key={scr.id}
                    onClick={() => setActiveScreen(scr.id)}
                    className={`w-full p-2.5 rounded-xl text-left border flex items-center gap-2.5 transition-all text-xs font-semibold cursor-pointer ${
                      isActive 
                        ? 'bg-[#00C9A7]/10 border-[#00C9A7]/30 text-slate-800 shadow-[#00C9A7]/5 shadow-sm font-bold' 
                        : 'bg-slate-100/35 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${isActive ? 'bg-[#00C9A7]/15' : 'bg-slate-100'} shrink-0`}>
                      <ScreenIcon className={`w-3.5 h-3.5 ${scr.color}`} />
                    </div>
                    <div className="truncate leading-tight flex-1">
                      <p className="font-bold text-[11.5px] text-slate-800">{scr.id}. {scr.name}</p>
                      <p className="text-[9px] text-slate-500 font-normal truncate mt-0.5">{scr.desc}</p>
                    </div>
                    <ChevronRight className={`w-3 h-3 text-slate-400 transition-transform ${isActive ? 'translate-x-0.5 text-[#00C9A7]' : ''}`} />
                  </button>
                );
              })}
              {filteredScreens.length === 0 && (
                <div className="text-center py-6 text-xs text-slate-500 font-mono">
                  No matching screens found.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Global KPIs state display */}
        <div className="mt-4 pt-3 border-t border-slate-200 space-y-2 text-[11px] font-mono border-slate-200">
          <span className="text-[8px] text-slate-400 uppercase tracking-widest block font-bold">STATE SYNC VALUES</span>
          <div className="grid grid-cols-2 gap-1.5 bg-slate-50 p-2 rounded-lg border border-slate-200">
            <div>
              <span className="text-[8px] text-slate-500 block uppercase">Net Wealth</span>
              <span className="text-[#00C9A7] font-bold text-xs">${verifiedBalance.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-[8px] text-slate-500 block uppercase">Countdown</span>
              <span className="text-slate-800 font-bold text-xs">{adjustedTimelineMonths} Months</span>
            </div>
            <div>
              <span className="text-[8px] text-slate-500 block uppercase">Sapphire Drag</span>
              <span className={debtOptimized ? 'text-[#00C9A7] text-[10px]' : 'text-rose-600 font-bold text-[10px]'}>
                {debtOptimized ? 'COMPRESSED' : 'ACTIVE DRAIN'}
              </span>
            </div>
            <div>
              <span className="text-[8px] text-slate-500 block uppercase">Sovereign CPI</span>
              <span className={trsExecuted ? 'text-[#00C9A7] text-[10px]' : 'text-amber-500 font-bold text-[10px]'}>
                {trsExecuted ? 'HEDGED' : 'UNSHIELDED'}
              </span>
            </div>
          </div>
          <button 
            onClick={handleResetEcosystem}
            className="w-full py-1.5 rounded bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 text-[8px] font-bold uppercase cursor-pointer mb-2"
          >
            Reset Suite Variables
          </button>
        </div>

        {/* PRIORITY 6: CONVERSION FUNNEL DETECTOR */}
        <div className="mt-4 pt-3 border-t border-slate-200 space-y-2.5 text-[11px] font-mono border-slate-200 text-left">
          <span className="text-[8px] text-slate-400 uppercase tracking-widest block font-bold">🎯 CONVERSION FEED & FUNNEL</span>
          
          {/* Visual Funnel bars */}
          <div className="space-y-1.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-[10px]">
            <div>
              <div className="flex justify-between text-slate-500 text-[8px] uppercase">
                <span>👁️ Opportunity Viewed</span>
                <span className="font-bold text-slate-800">{analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length}</span>
              </div>
              <div className="w-full bg-slate-250 bg-slate-200 h-1 rounded overflow-hidden mt-0.5">
                <div className="bg-[#00C9A7] h-full" style={{ width: `${analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length > 0 ? 100 : 0}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-500 text-[8px] uppercase">
                <span>💾 Opportunity Saved</span>
                <span className="font-bold text-slate-800">
                  {analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length} ({
                    analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length > 0 
                      ? Math.round((analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length / analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length) * 100)
                      : 0
                  }%)
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1 rounded overflow-hidden mt-0.5">
                <div className="bg-sky-450 bg-sky-400 h-full" style={{ 
                  width: `${
                    analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length > 0 
                      ? Math.round((analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length / analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length) * 100)
                      : 0
                  }%` 
                }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-500 text-[8px] uppercase">
                <span>⚡ Opportunity Started</span>
                <span className="font-bold text-slate-800">
                  {analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length} ({
                    analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length > 0
                      ? Math.round((analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length / analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length) * 100)
                      : 0
                  }%)
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1 rounded overflow-hidden mt-0.5">
                <div className="bg-amber-450 bg-amber-400 h-full" style={{ 
                  width: `${
                    analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length > 0
                      ? Math.round((analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length / analyticsLogs.filter(l => l.eventName === 'Opportunity Saved').length) * 100)
                      : 0
                  }%` 
                }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-500 text-[8px] uppercase">
                <span>✅ Opportunity Completed</span>
                <span className="font-bold text-slate-800">
                  {analyticsLogs.filter(l => l.eventName === 'Opportunity Completed').length} ({
                    analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length > 0
                      ? Math.round((analyticsLogs.filter(l => l.eventName === 'Opportunity Completed').length / analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length) * 100)
                      : 0
                  }%)
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1 rounded overflow-hidden mt-0.5">
                <div className="bg-emerald-500 h-full" style={{ 
                  width: `${
                    analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length > 0
                      ? Math.round((analyticsLogs.filter(l => l.eventName === 'Opportunity Completed').length / analyticsLogs.filter(l => l.eventName === 'Opportunity Started').length) * 100)
                      : 0
                  }%` 
                }}></div>
              </div>
            </div>

            {/* Status report */}
            <div className="mt-2 pt-1.5 border-t border-slate-200 text-[8.5px] leading-normal text-slate-500">
              <span className="font-bold text-slate-700 block uppercase mb-0.5">Live Funnel Analytics:</span>
              {analyticsLogs.filter(l => l.eventName === 'Opportunity Viewed').length === 0 ? (
                <span>No active views in queue. Navigate to any opportunity inside the simulator.</span>
              ) : analyticsLogs.filter(l => l.eventName === 'Opportunity Completed').length === 0 ? (
                <span className="text-amber-600 font-bold animate-pulse">Action Drop-off Identified: Refinance opportunity viewed but incomplete!</span>
              ) : (
                <span className="text-emerald-600 font-bold">Optimal funnel conversion achieved without user churn.</span>
              )}
            </div>
          </div>

          {/* Micro-logs scrolling feed */}
          <div className="max-h-[110px] overflow-y-auto border border-slate-200 rounded p-1.5 bg-white space-y-1 text-[8.5px] hide-scrollbar shadow-inner">
            {analyticsLogs.length === 0 ? (
              <div className="text-slate-400 text-center uppercase text-[7.5px] py-1">No logs recorded</div>
            ) : (
              analyticsLogs.map(log => (
                <div key={log.id} className="flex justify-between text-slate-650 text-slate-600 border-b border-slate-50 pb-1 leading-tight">
                  <div className="truncate flex-1 pr-1 text-left">
                    <span className={`font-bold ${
                      log.eventName === 'Opportunity Completed' ? 'text-emerald-600 font-black' :
                      log.eventName === 'Opportunity Started' ? 'text-amber-500' :
                      log.eventName === 'Opportunity Saved' ? 'text-sky-500' : 'text-slate-400'
                    }`}>
                      {log.eventName.replace('Opportunity ', '')}
                    </span>: {log.opportunityName}
                  </div>
                  <span className="text-slate-400 font-mono text-[7px] shrink-0">{log.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* MOBILE DEVICE SIMULATION FRAME */}
      <div className="flex-grow flex flex-col items-center justify-center p-3 md:p-6 lg:p-8 relative overflow-hidden bg-[#070A0F]">
        
        {/* Glow backdrop circles */}
        <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] bg-[#00C9A7]/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#7CF7E3]/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Liquid OLED Phone Chassis Frame Mockup */}
        <div className="relative w-full max-w-[365px] h-[760px] bg-white rounded-[50px] border-[8px] border-slate-200 ring-4 ring-slate-100 shadow-3xl flex flex-col overflow-hidden select-none">
          
          {/* OLED Top Notch Bar with speaker & front camera reflection */}
          <div className="absolute top-0 inset-x-0 h-7 bg-[#F8FAFC] border-b border-slate-100 z-50 flex items-center justify-between px-6 text-[10px] font-bold text-slate-800 font-mono">
            <span>{simTime}</span>
            <div className="w-24 h-4 bg-slate-100 rounded-b-xl shrink-0 absolute left-1/2 -translate-x-1/2 top-0 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full ml-auto mr-3"></div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <Wifi className="w-3 h-3 text-[#00C9A7]" />
              <Battery className="w-3.5 h-3.5 text-slate-800" />
            </div>
          </div>

          {/* DYNAMIC SCREEN CONTENT VIEWPORTS */}
          <div className="flex-grow pt-7 pb-11 overflow-y-auto bg-[#F8FAFC] relative hide-scrollbar text-slate-850 flex flex-col">
            
            {/* SCREEN 1: SPLASH */}
            {activeScreen === 1 && (
              <SplashScreen 
                onTap={() => setActiveScreen(2)}
              />
            )}

            {/* SCREEN 2: WELCOME */}
            {activeScreen === 2 && (
              <WelcomeScreen 
                onStart={() => setActiveScreen(3)}
              />
            )}

            {/* SCREEN 3: CONNECT MOMENTUM (PLAID/MANUAL ACCOUNTING) */}
            {activeScreen === 3 && (
              <SyncBankScreen 
                onSelectBank={(bank) => {
                  handleAddNewAccount(bank.name, 1250000);
                }}
                onPlaidConnect={() => {
                  alert("Plaid Secure link synchronization process established.");
                  setActiveScreen(4);
                }}
              />
            )}

            {/* SCREEN 4: GOALS SELECTION (DEFINE VECTOR SCREEN) */}
            {activeScreen === 4 && (
              <DefineVectorScreen 
                selectedMilestones={selectedMilestones}
                toggleMilestone={toggleMilestone}
                onSetScreen={(scrId) => setActiveScreen(scrId === 18 ? 5 : scrId)}
              />
            )}

            {/* SCREEN 5: FINANCIAL SNAPSHOT (NET WORTH SCREEN) */}
            {activeScreen === 5 && (
              <NetWorthScreen 
                verifiedBalance={verifiedBalance}
                linkedAccounts={linkedBanks}
                onAddNewAccount={handleAddNewAccount}
                onSetScreen={(scr) => setActiveScreen(6)}
              />
            )}

            {/* SCREEN 6: MOMENTUM CALCULATION (SPEEDOMETER RING INDEX GAUGE) */}
            {activeScreen === 6 && (
              <AnalyzingGaugeScreen 
                onComplete={() => setActiveScreen(7)}
              />
            )}

            {/* SCREEN 7: FIRST BRIEF FOR ONBOARDING SUMMARY */}
            {activeScreen === 7 && (
              <FirstBriefScreen 
                onEnterDashboard={() => setActiveScreen(8)}
              />
            )}

            {/* SCREEN 8: HOME CENTER COCKPIT */}
            {activeScreen === 8 && (
              <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 space-y-4 select-none overflow-y-auto hide-scrollbar">
                {/* Upper brief header */}
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-black tracking-widest text-[#00C9A7] font-mono bg-[#00C9A7]/10 border border-[#00C9A7]/20 px-2 py-0.5 rounded">
                      DAILY INTEL COCKPIT
                    </span>
                    <h2 className="text-lg font-black text-white mt-1">Hello, Alexander</h2>
                  </div>
                  <button 
                    onClick={() => setShowScoreBreakdown(!showScoreBreakdown)}
                    className="text-right group cursor-pointer border border-[#00C9A7]/20 p-1.5 px-2.5 rounded-xl bg-slate-9003 hover:bg-slate-900/60 transition-all text-left flex flex-col items-end shrink-0"
                  >
                    <span className="text-[7.5px] text-slate-400 font-mono block tracking-widest uppercase group-hover:text-[#00C9A7]">MOMENTUM SCORE 📊</span>
                    <span className="text-xl font-mono font-black text-[#00C9A7] animate-pulse">{dynamicScore}</span>
                  </button>
                </div>

                {/* Priority 1: Financial Health Scorecard */}
                <FinancialHealthScorecard 
                  verifiedBalance={verifiedBalance}
                  debtOptimized={debtOptimized}
                  trsExecuted={trsExecuted}
                  activeSubscriptionTier={activeSubscriptionTier}
                />

                {/* Interactive Score Breakdown Panel (Priority 2) */}
                {showScoreBreakdown && (
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 animate-fadeIn text-left relative shadow-xl">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-950">
                      <h3 className="text-[10px] font-black text-sky-400 font-mono tracking-widest uppercase flex items-center gap-1.5">
                        TRAJECTORY COMPOSITION METRICS
                      </h3>
                      <button onClick={() => setShowScoreBreakdown(false)} className="text-[9px] text-[#00C9A7] bg-[#00C9A7]/10 border border-[#00C9A7]/20 px-2 py-0.5 rounded font-mono font-black uppercase">
                        CLOSE
                      </button>
                    </div>

                    <div className="space-y-2 text-[10px] font-mono">
                      <div className="flex justify-between border-b border-slate-950 pb-1.5 pt-0.5">
                        <span className="text-slate-300 font-bold">Total Trajectory Rating:</span>
                        <span className="text-[#00C9A7] font-black">{dynamicScore} / 990</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2 rounded">
                        <span className="text-slate-500">💰 Capital Mass (Assets):</span>
                        <span className="text-slate-200 font-bold">185 / 200 pts</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2 rounded">
                        <span className="text-slate-500">📈 Cash Flow Surplus:</span>
                        <span className="text-slate-200 font-bold">142 / 150 pts</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2 rounded">
                        <span className="text-slate-500">🛑 Liab Drag (Debt Rate):</span>
                        <span className={`font-bold ${debtOptimized ? "text-[#00C9A7]" : "text-amber-500"}`}>
                          {debtOptimized ? "145 / 150 pts (+75 optimized)" : "70 / 150 pts (Mortgage drag active)"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2 rounded">
                        <span className="text-slate-500">🎯 Objective Goals progress:</span>
                        <span className="text-slate-200 font-bold">132 / 150 pts</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2 rounded">
                        <span className="text-slate-500">🛡️ Hedging Swaps (Risk):</span>
                        <span className={`font-bold ${trsExecuted ? "text-[#00C9A7]" : "text-rose-400 animate-pulse"}`}>
                          {trsExecuted ? "90 / 100 pts (+40 swap shielded)" : "50 / 100 pts (Asset inflation warning)"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2 rounded">
                        <span className="text-slate-500">🌀 Asset Diversification:</span>
                        <span className="text-slate-300 font-bold">88 / 100 pts</span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-950 space-y-2.5 text-[9px] leading-relaxed">
                      <div>
                        <span className="text-[#00C9A7] font-bold block uppercase font-mono text-[8px] tracking-wider">🟢 ACTIONS THAT INCREASE SCORE</span>
                        <ul className="list-disc pl-3 text-slate-400 space-y-0.5">
                          <li>Refinance Sapphire high drag auto/margins (+75 pts) - <span className="text-amber-400">{debtOptimized ? "DONE" : "PENDING"}</span></li>
                          <li>Execute total return swap sovereign CPI hedge (+40 pts) - <span className="text-amber-400">{trsExecuted ? "DONE" : "PENDING"}</span></li>
                          <li>Link Plaid liquid cash balance accounts (+3 pts per $100K) - <span className="text-slate-500">ONGOING</span></li>
                        </ul>
                      </div>
                      <div>
                        <span className="text-rose-400 font-bold block uppercase font-mono text-[8px] tracking-wider">🔴 ACTIONS THAT DECREASE SCORE</span>
                        <ul className="list-disc pl-3 text-slate-500 space-y-0.5">
                          <li>Aggregating lifestyle consumer outflows (-10 pts per $100/mo)</li>
                          <li>Retaining high interest credit/card drag (-50 pts)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* TODAY'S BEST MOVE (Redesigned Home AI Coach - Priority 1) */}
                <div className="p-4 bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-[#00C9A7]/35 rounded-3xl text-left space-y-3 relative overflow-hidden shadow-2xl">
                  {/* Decorative intense teal glow */}
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-[#00C9A7]/10 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <div className="w-5 h-5 rounded-lg bg-[#00C9A7]/10 flex items-center justify-center border border-[#00C9A7]/25">
                        <Award className="w-3.5 h-3.5 text-[#00C9A7]" />
                      </div>
                      <span className="text-[10px] font-black text-[#00C9A7] font-mono tracking-widest uppercase">
                        👑 YOUR TRAJECTORY TODAY
                      </span>
                    </div>
                    <span className="text-[7.5px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/25 font-black uppercase">
                      91% CONFIDENCE
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-black text-white">Auto & Margin Loan Refinance</h3>
                    <p className="text-[10.5px] text-slate-300 leading-normal font-sans">
                      {debtOptimized ? (
                        <span>You already executed today's best move! Your outstanding Sapphire debt compound interest drag has been successfully terminated.</span>
                      ) : (
                        <span>Refinancing your auto loan legacy Sapphire liability represents today's absolute highest-yield capital optimization decision.</span>
                      )}
                    </p>
                  </div>

                  {/* Move outcome metrics */}
                  <div className="bg-slate-950/60 border border-slate-900/80 rounded-xl p-3 space-y-1.5 text-[10.5px] text-slate-300 font-mono">
                    <div className="text-[7.5px] font-mono font-extrabold uppercase tracking-wider text-slate-500 pb-1 border-b border-slate-900/60 block mb-1">
                      EXPECTED DECISION YIELD:
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 text-xs font-black">•</span>
                      <span>Save <strong className="text-white font-bold">{debtOptimized ? "$4,280/yr achieved" : "$4,280/year"}</strong> in wasted drag</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 text-xs font-black">•</span>
                      <span>Advance <strong className="text-white font-bold">Home Purchase Goal</strong> by <strong className="text-emerald-400 font-bold">5 months</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#00C9A7] text-xs font-black">•</span>
                      <span>Increase Trajectory Score by <strong className="text-[#00C9A7] font-bold">+{debtOptimized ? "89 points (Done)" : "37 points"}</strong></span>
                    </div>
                  </div>

                  {/* Big CTA Grid */}
                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
                    <button 
                      onClick={() => {
                        recordAnalytics('Opportunity Started', 'Auto & Margin Debt Refinance');
                        setActiveScreen(19);
                      }}
                      className="w-full bg-[#00C9A7] hover:bg-[#00D4B4] text-slate-950 font-black text-[9.5px] py-2.5 rounded-xl uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1 hover:scale-[1.01]"
                    >
                      <span>Review Move</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-950" />
                    </button>
                    <button 
                      onClick={() => setShowWeeklyReview(true)}
                      className="w-full bg-slate-950 hover:bg-slate-900 text-[#00C9A7] border border-[#00C9A7]/25 font-bold text-[9.5px] py-2.5 rounded-xl uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1"
                    >
                      <span>Launch Weekly Brief</span>
                    </button>
                  </div>
                </div>

                {/* PRESTIGE PREDICTIVE LIFE INTELLIGENCE CENTER (V5.4 SUITE) */}
                <div className="space-y-4 pt-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#00C9A7] animate-pulse" />
                      <span className="text-[10px] font-black tracking-widest text-[#00C9A7] font-mono uppercase">
                        PREDICTIVE COCKPIT
                      </span>
                    </div>
                    <span className="text-[7.5px] font-mono bg-[#00C9A7]/10 text-[#00C9A7] border border-[#00C9A7]/25 px-1.5 py-0.5 rounded font-black">
                      V5.4 ACTIVE LIFE INTEL
                    </span>
                  </div>

                  {/* Selector Pills */}
                  <div className="grid grid-cols-3 gap-1.5 text-[8.5px] font-mono font-extrabold text-center">
                    <button
                      onClick={() => setPredictiveTab('radar')}
                      className={`py-2 px-1 rounded-xl border uppercase tracking-tight cursor-pointer transition-all ${predictiveTab === 'radar' ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7]' : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'}`}
                    >
                      Risk Radar
                    </button>
                    <button
                      onClick={() => setPredictiveTab('predictions')}
                      className={`py-2 px-1 rounded-xl border uppercase tracking-tight cursor-pointer transition-all ${predictiveTab === 'predictions' ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7]' : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'}`}
                    >
                      Life Predict
                    </button>
                    <button
                      onClick={() => setPredictiveTab('forecast')}
                      className={`py-2 px-1 rounded-xl border uppercase tracking-tight cursor-pointer transition-all ${predictiveTab === 'forecast' ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7]' : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'}`}
                    >
                      Forecast
                    </button>
                    <button
                      onClick={() => setPredictiveTab('roadmaps')}
                      className={`py-2 px-1 rounded-xl border uppercase tracking-tight cursor-pointer transition-all ${predictiveTab === 'roadmaps' ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7]' : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'}`}
                    >
                      Sequencing
                    </button>
                    <button
                      onClick={() => setPredictiveTab('playbooks')}
                      className={`py-2 px-1 rounded-xl border uppercase tracking-tight cursor-pointer transition-all ${predictiveTab === 'playbooks' ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7]' : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'}`}
                    >
                      Trajectories
                    </button>
                    <button
                      onClick={() => setPredictiveTab('lifestory')}
                      className={`py-2 px-1 rounded-xl border uppercase tracking-tight cursor-pointer transition-all ${predictiveTab === 'lifestory' ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7]' : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'}`}
                    >
                      Life Story
                    </button>
                  </div>

                  {/* Render content based on tab choice */}
                  <div className="space-y-3 pt-1">
                    {predictiveTab === 'radar' && (
                      <>
                        <FutureRiskRadar />
                        <WhatHappensNextWidget />
                      </>
                    )}
                    {predictiveTab === 'predictions' && <LifeEventPredictionCard />}
                    {predictiveTab === 'forecast' && <MomentumForecastCard debtOptimized={debtOptimized} />}
                    {predictiveTab === 'roadmaps' && <OpportunitySequencingEngine />}
                    {predictiveTab === 'playbooks' && <PersonalFinancialPlaybooks />}
                    {predictiveTab === 'lifestory' && <LifeStoryEngine />}
                  </div>
                </div>

                {/* INTERACTIVE WEEKLY MOMENTUM REVIEW OVERLAY BRIEFING (Priority 7 Centerpiece) */}
                {showWeeklyReview && (
                  <div className="absolute inset-0 bg-[#0A0D14]/98 z-[100] flex flex-col p-4 animate-fadeIn select-none">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                      <div>
                        <span className="text-[8px] font-black tracking-widest text-[#00C9A7] font-mono bg-[#00C9A7]/10 border border-[#00C9A7]/20 px-2 py-0.5 rounded">
                          RETENTION BRIEF • SECURED ENGINE
                        </span>
                        <h2 className="text-sm font-black text-white mt-1">Weekly Trajectory Intelligence Review</h2>
                      </div>
                      <button 
                        onClick={() => setShowWeeklyReview(false)}
                        className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto pt-3 space-y-4 pr-1">
                      
                      {/* Summary score metrics */}
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between">
                        <div className="space-y-1">
                          <span className="text-[8px] tracking-wider text-slate-400 font-mono uppercase block">Weekly Score Delta</span>
                          <span className="text-xl font-mono font-black text-[#00C9A7] leading-none">+{debtOptimized ? "89" : "14"} pts</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[8px] tracking-wider text-slate-400 font-mono uppercase block">Success Velocity</span>
                          <span className="text-xs font-bold text-white font-mono block">95% Calibrated</span>
                        </div>
                      </div>

                      {/* Goals Timeline Impact Tracking (Priority 4) */}
                      <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-2xl space-y-3">
                        <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Milestones Timeline Movement</span>
                        <div className="space-y-2.5">
                          {/* Item 1 */}
                          <div className="flex justify-between items-start text-xs border-b border-slate-950 pb-2">
                            <div>
                              <p className="font-bold text-white text-[11px]">🎯 Buy of Home Goal</p>
                              <p className="text-[9.5px] text-slate-400 font-mono">Original: June 2027</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-emerald-400 font-bold font-mono block">Accelerated -2 Months</span>
                              <span className="text-[9px] text-slate-500 font-mono">Current: April 2027</span>
                            </div>
                          </div>

                          {/* Item 2 */}
                          <div className="flex justify-between items-start text-xs border-b border-slate-950 pb-2">
                            <div>
                              <p className="font-bold text-white text-[11px]">🏫 Education Fund Goal</p>
                              <p className="text-[9.5px] text-slate-400 font-mono">Original: Sept 2031</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-[#00C9A7] font-bold font-mono block">Accelerated -10 Months</span>
                              <span className="text-[9px] text-slate-500 font-mono">Current: Nov 2030</span>
                            </div>
                          </div>

                          {/* Item 3 */}
                          <div className="flex justify-between items-start text-xs">
                            <div>
                              <p className="font-bold text-slate-355 text-slate-300 text-[11px]">🏝️ Custom Vacation Shock</p>
                              <p className="text-[9.5px] text-slate-500 font-mono">Pending allocation risk</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-rose-400 font-semibold font-mono block">Sustained (0 delay)</span>
                              <span className="text-[9px] text-slate-500 font-mono">Absorbed via buffers</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Financial Drag reduced overview */}
                      <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-2xl space-y-2.5">
                        <span className="text-[9px] font-bold text-[#00C9A7] tracking-wider uppercase font-mono block">Financial Drag Reductions</span>
                        <div className="space-y-1.5 text-[10px] text-slate-300">
                          <p className="flex justify-between">
                            <span>• Canceled streaming subscriptions:</span>
                            <span className="text-emerald-400 font-mono font-bold">+$140 / month savings</span>
                          </p>
                          <p className="flex justify-between">
                            <span>• Core lifestyle leakage optimization:</span>
                            <span className="text-[#00C9A7] font-mono font-bold">+$190 / month savings</span>
                          </p>
                          <p className="flex justify-between">
                            <span>• Auto/Margin interest refinance:</span>
                            <span className={`${debtOptimized ? "text-emerald-400 font-mono font-bold" : "text-amber-500 font-mono font-medium animate-pulse"}`}>
                              {debtOptimized ? "+$18,400 / year saved" : "Eligible for +$18,400/yr"}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* New Opportunities Discovered */}
                      <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-2xl space-y-2.5">
                        <span className="text-[9px] font-bold text-sky-450 text-sky-400 tracking-wider uppercase font-mono block">New Opportunities Discovered</span>
                        <div className="space-y-2 text-[10.5px]">
                          <div className="p-2 bg-slate-950 rounded-xl leading-relaxed text-slate-300 text-left">
                            <span className="text-[7.5px] font-mono font-extrabold text-sky-400 uppercase tracking-widest block">LATAM seed Payments allocation</span>
                            Underpriced vector with 88% probability metrics ready to lock up to +$4,500 in compound velocity gains.
                          </div>
                          <div className="p-2 bg-slate-950 rounded-xl leading-relaxed text-slate-300 text-left">
                            <span className="text-[7.5px] font-mono font-extrabold text-[#00C9A7] uppercase tracking-widest block">Commercial Credit refinance</span>
                            Opportunities to shave commercial floats, capturing +$18,200 annual compounding gains.
                          </div>
                        </div>
                      </div>

                      {/* Next move recommendation card */}
                      <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-left space-y-2">
                        <span className="text-[8px] font-mono font-bold text-indigo-400 uppercase block tracking-wider">RECOMMENDED NEXT STRATEGIC MOVE</span>
                        <p className="text-[10px] text-indigo-200 leading-relaxed font-sans">
                          Your next step is to **Initialize the S-Curve Runway Simulator** (Screen 17). It allows you to model multi-stage asset shocks to optimize baseline compound growth ratios.
                        </p>
                        <button 
                          onClick={() => {
                            setShowWeeklyReview(false);
                            setActiveScreen(17);
                          }}
                          className="w-full bg-[#00C9A7] hover:bg-[#00D4B4] text-slate-950 font-bold py-2 rounded-xl text-xs uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5"
                        >
                          Launch S-Curve Simulator <Zap className="w-3.5 h-3.5 text-slate-950" />
                        </button>
                      </div>

                    </div>

                    <div className="pt-3 border-t border-slate-850 text-center">
                      <p className="text-[8px] text-slate-500 font-mono uppercase">Ecosystem secured with active military grade encryption keys</p>
                    </div>

                  </div>
                )}

                {/* GOAL CONFLICT DETECTION (Priority 5) */}
                <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[8.5px] font-mono font-black tracking-wider text-rose-450 text-rose-400 uppercase">
                      ⚠️ GOAL CONFLICT DETECTOR
                    </span>
                    <span className="text-[7.5px] font-mono bg-rose-500/10 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/20 font-bold">
                      COLLISION ALERT
                    </span>
                  </div>
                  
                  <div className="font-bold text-[11px] text-slate-200">
                    🏝️ Luxury Vacation Goal <span className="text-slate-500 font-normal">v.</span> 🎯 Home Purchase Goal
                  </div>

                  <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
                     "Funding both simultaneously delays your core <strong className="text-white">Home Purchase</strong> milestone by <strong className="text-rose-400 font-bold">8 months</strong>."
                  </p>

                  <div className="p-2 bg-slate-950/60 rounded-xl space-y-1 text-[8px] font-mono">
                    <span className="text-[7px] text-slate-500 uppercase block font-bold">Alternative Scenarios Explorer:</span>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Proceed on current concurrent path</span>
                      <span className="text-rose-400 font-bold">+8 Mo Delay</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Defer Vacation 12 months</span>
                      <span className="text-emerald-400 font-bold">0 Delay (Optimal)</span>
                    </div>
                  </div>
                </div>

                {/* BEHAVIORAL DRIFT DETECTION (Priority 4) */}
                <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[8.5px] font-mono font-black tracking-wider text-amber-400 uppercase">
                      📊 BEHAVIORAL DRIFT ANALYSIS
                    </span>
                    <span className="text-[7.5px] font-mono bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/20">
                      Active Trend
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 font-mono text-center text-[8.5px]">
                    <div className="p-1 px-1.5 bg-slate-950 rounded border border-slate-900">
                      <span className="text-slate-500 block uppercase text-[6.5px]">Restaurants</span>
                      <span className="text-rose-400 font-extrabold">+34% (60d)</span>
                    </div>
                    <div className="p-1 px-1.5 bg-slate-950 rounded border border-slate-900">
                      <span className="text-slate-500 block uppercase text-[6.5px]">Subscriptions</span>
                      <span className="text-rose-400 font-extrabold">+18% (60d)</span>
                    </div>
                    <div className="p-1 px-1.5 bg-slate-950 rounded border border-slate-900">
                      <span className="text-slate-500 block uppercase text-[6.5px]">Savings Rate</span>
                      <span className="text-amber-400 font-extrabold">-12% (60d)</span>
                    </div>
                  </div>

                  <div className="pt-1 border-t border-slate-850/60">
                    <p className="text-[9.5px] text-slate-300 leading-relaxed font-sans">
                      💬 <strong className="text-white">Future Impact Forecast:</strong> "Current spending trends could delay Home Goal by <strong className="text-amber-400 font-bold">1.8 months</strong> over the next year."
                    </p>
                  </div>
                </div>

                {/* RANKED OPPORTUNITY FEED (Priority 6) */}
                <div className="space-y-2">
                  <span className="text-[8.5px] font-mono tracking-wider uppercase text-slate-500 block font-bold text-left">
                    👑 RANKED OPPORTUNITY FEED
                  </span>

                  <div className="space-y-2 text-left">
                    {/* #1 BEST MOVE CARD */}
                    <div 
                      onClick={() => {
                        recordAnalytics('Opportunity Started', 'Auto & Margin Debt Refinance');
                        setActiveScreen(19);
                      }}
                      className="p-3.5 bg-gradient-to-r from-slate-905 to-slate-950/40 border-l-2 border-[#00C9A7] border border-slate-850 hover:bg-slate-850/40 rounded-xl text-left space-y-1.5 cursor-pointer transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[7.5px] font-mono font-black text-[#00C9A7] uppercase bg-[#00C9A7]/10 px-1 py-0.25 rounded">
                          #1 Best Move Today
                        </span>
                        <span className="text-[7.5px] font-mono text-emerald-400 uppercase font-black">
                          URGENCY: IMMEDIATE
                        </span>
                      </div>
                      <h4 className="text-[11px] font-extrabold text-white">Auto & Margin Loan Refinance</h4>
                      <p className="text-[9.5px] text-slate-400 leading-normal">
                        Legacy Sapphire drag interest rates dropped. Swap legacy facility to bypass bleeding interest waste.
                      </p>
                      <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-slate-900/60 text-[7px] font-mono text-slate-400 uppercase tracking-tight">
                        <div>
                          <span className="text-slate-500 block">Expected Benefit</span>
                          <span className="text-emerald-400 font-black">$4,280/yr Save</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Timeline Impact</span>
                          <span className="text-[#00C9A7] font-black">+5 Mo Accelerate</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Confidence</span>
                          <span className="text-white font-black">91% Accuracy</span>
                        </div>
                      </div>
                    </div>

                    {/* #2 NEXT BEST MOVE CARD */}
                    <div 
                      onClick={() => {
                        recordAnalytics('Opportunity Started', 'Digital Sweeper Redundant Subscriptions');
                        setActiveScreen(12);
                      }}
                      className="p-3.5 bg-slate-900 border-l-2 border-amber-500 border border-slate-850 hover:bg-slate-850/40 rounded-xl text-left space-y-1.5 cursor-pointer transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[7.5px] font-mono font-black text-amber-500 uppercase bg-amber-500/10 px-1 py-0.25 rounded">
                          #2 Next Best Move
                        </span>
                        <span className="text-[7.5px] font-mono text-amber-400 uppercase font-black">
                          URGENCY: HIGH
                        </span>
                      </div>
                      <h4 className="text-[11px] font-extrabold text-slate-200">Cancel Redundant Digital Subscriptions</h4>
                      <p className="text-[9.5px] text-slate-400 leading-normal">
                        Digital sweeper sweep identified $140/mo in unused redundant streaming software drag.
                      </p>
                      <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-slate-900/60 text-[7px] font-mono text-slate-400 uppercase tracking-tight">
                        <div>
                          <span className="text-slate-500 block">Expected Benefit</span>
                          <span className="text-emerald-400 font-black">+$140/mo Save</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Timeline Impact</span>
                          <span className="text-slate-300">Optimal Buffer</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Confidence</span>
                          <span className="text-white font-black">100% Perfect</span>
                        </div>
                      </div>
                    </div>

                    {/* #3 FUTURE OPPORTUNITY CARD */}
                    <div 
                      onClick={() => {
                        recordAnalytics('Opportunity Started', 'Sovereign CPI Swaps Hedges');
                        setActiveScreen(20);
                      }}
                      className="p-3.5 bg-slate-900 border border-slate-850 hover:bg-[#00C9A7]/5 rounded-xl text-left space-y-1.5 cursor-pointer transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[7.5px] font-mono font-black text-slate-400 uppercase bg-slate-400/10 px-1 py-0.25 rounded">
                          #3 Future Opportunity
                        </span>
                        <span className="text-[7.5px] font-mono text-slate-500 uppercase font-black">
                          URGENCY: MEDIUM
                        </span>
                      </div>
                      <h4 className="text-[11px] font-extrabold text-slate-300">Lock Total Return Sovereign Yield Hedge</h4>
                      <p className="text-[9.5px] text-slate-400 leading-normal">
                        Mitigate risk against escalating high-altitude CPI inflation rate spikes.
                      </p>
                      <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-slate-900/60 text-[7px] font-mono text-slate-400 uppercase tracking-tight">
                        <div>
                          <span className="text-slate-500 block">Expected Benefit</span>
                          <span className="text-[#00C9A7] font-black">Inflation Shield</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Timeline Impact</span>
                          <span className="text-[#00C9A7] font-black">+2 Mo Protection</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Confidence</span>
                          <span className="text-white font-black">87% Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Intelligence Dials state summary widget */}
                <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[8px] text-slate-500 font-mono uppercase font-bold">INTELLIGENCE ENGINES</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Net Wealth Growth</span>
                      <span className="font-mono text-emerald-400 font-bold">+12.4% ARR</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Savings Run-Rate</span>
                      <span className="font-mono text-[#00C9A7] font-bold">34.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Sovereign Hedging status</span>
                      <span className="font-mono text-amber-500 font-bold font-semibold">{trsExecuted ? "SECURED (100%)" : "UNSHIELDED"}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 9: WEALTH OVERVIEW (WEALTH ENGINE COCKPIT) */}
            {activeScreen === 9 && (
              <WealthEngineCockpitScreen 
                luxuryLifestyle={luxuryLifestyle}
                operatingExpenses={operatingExpenses}
                verifiedBalance={verifiedBalance}
                onSetScreen={setActiveScreen}
              />
            )}

            {/* SCREEN 10: ASSETS DETAIL (ASST METRIC ALLOCATIONS) */}
            {activeScreen === 10 && (
              <AssetsBreakdownScreen 
                onGenerateReport={() => {
                  alert("Comprehensive multi-asset report synced and compiled.");
                }}
                onSetScreen={setActiveScreen}
              />
            )}

            {/* SCREEN 11: DEBT DETAIL (FINANCIAL DRAG SCREEN) */}
            {activeScreen === 11 && (
              <FinancialDragScreen 
                debtOptimized={debtOptimized}
                onConsolidate={onConsolidate}
                onSetScreen={setActiveScreen}
              />
            )}

            {/* SCREEN 12: CASH FLOW COCKPIT */}
            {activeScreen === 12 && (
              <CashFlowScreen 
                currentMonthlySurplus={14200}
                totalIncome={22500}
                luxuryLifestyle={luxuryLifestyle}
                setLuxuryLifestyle={setLuxuryLifestyle}
                operatingExpenses={operatingExpenses}
                setOperatingExpenses={setOperatingExpenses}
                debtOptimized={debtOptimized}
                transactions={transactions}
                onAddTransaction={handleAddTransaction}
                onDeploySurplus={() => setActiveScreen(18)}
                onCancelSubscriptions={() => {
                  setLuxuryLifestyle(prev => Math.max(0, prev - 140));
                  recordAnalytics('Opportunity Completed', 'Digital Sweeper Redundant Subscriptions');
                  alert("Streaming subscriptions canceled. Reclaimed +$140/mo surplus.");
                }}
              />
            )}

            {/* SCREEN 13: GOALS HUB */}
            {activeScreen === 13 && (
              <GoalsHomeHubScreen 
                goals={goals}
                onSelectGoal={setSelectedGoalId}
                onSetScreen={setActiveScreen}
                verifiedBalance={verifiedBalance}
                debtOptimized={debtOptimized}
                luxuryLifestyle={luxuryLifestyle}
                operatingExpenses={operatingExpenses}
              />
            )}

            {/* SCREEN 14: GOAL DETAIL Alpine / Milestone */}
            {activeScreen === 14 && (
              <GoalDetailsScreen 
                adjustedTimelineMonths={adjustedTimelineMonths}
                selectedMilestones={selectedMilestones}
                activeRecommendations={activeRecommendations}
                toggleRecommendation={toggleRecommendation}
                onExecuteSimulation={() => setActiveScreen(17)}
                onSetScreen={setActiveScreen}
              />
            )}

            {/* SCREEN 15: CREATE GOAL FORM */}
            {activeScreen === 15 && (
              <CreateGoalFormScreen 
                onSaveGoal={handleSaveGoal}
              />
            )}

            {/* SCREEN 16: DECISIONS HUB SIMULATORS DIRECTORY */}
            {activeScreen === 16 && (
              <DecisionHubOverviewScreen 
                onSelectSimulator={() => setActiveScreen(17)}
                onSetScreen={setActiveScreen}
              />
            )}

            {/* SCREEN 17: DECISION SIMULATOR (DYNAMICS COCKPIT) */}
            {activeScreen === 17 && (
              <DecisionSimulatorScreen 
                vacationCost={vacationCost}
                setVacationCost={setVacationCost}
                targetTimelineMonths={adjustedTimelineMonths}
                setTargetTimelineMonths={() => {}}
                onExecuteScenarioResult={handleExecuteScenarioResult}
              />
            )}

            {/* SCREEN 18: SIGNALS FEED */}
            {activeScreen === 18 && (
              <IntelligenceSignalsScreen 
                trsExecuted={trsExecuted}
                onSetScreenAndRisk={(scr, riskId) => {
                  if (riskId === 'inflation-spike') setActiveScreen(20);
                  else if (riskId === 'semiconductor') setActiveScreen(21);
                  else if (riskId === 'singapore-breach') setActiveScreen(21);
                  else setActiveScreen(scr);
                }}
              />
            )}

            {/* SCREEN 19: OPPORTUNITY DETAIL (REFY COMMERCIAL MULTI-UNIT) */}
            {activeScreen === 19 && (
              <CommercialRefinanceScreen 
                debtOptimized={debtOptimized}
                onConsolidate={onConsolidate}
                onTrackEvent={recordAnalytics}
              />
            )}

            {/* SCREEN 20: RISK DETAIL (INTEREST swaps TRS CONTRACTS) */}
            {activeScreen === 20 && (
              <RiskSwapScreen 
                trsExecuted={trsExecuted}
                onExecuteTRS={onExecuteTRS}
                onSetScreen={setActiveScreen}
                onTrackEvent={recordAnalytics}
              />
            )}

            {/* SCREEN 21: LIVE NOTIFICATIONS CHANNELS */}
            {activeScreen === 21 && (
              <AlertsHubScreen 
                alerts={alerts}
                onExecuteTrade={() => {
                  setSemiconductorRebalanced(true);
                  alert("Semiconductor exposure rebalanced successfully.");
                }}
                onBlockSingapore={() => {
                  setSingaporeAccessBlocked(true);
                  alert("Singapore terminal override dispatched. Access revoked.");
                }}
                onDismiss={(id) => {
                  setAlerts(prev => prev.filter(al => al.id !== id));
                }}
                semiconductorRebalanced={semiconductorRebalanced}
                singaporeAccessBlocked={singaporeAccessBlocked}
              />
            )}

            {/* SCREEN 22: PROFILE CUSTOM DETAILS */}
            {activeScreen === 22 && (
              <ProfileSettingsScreen 
                onSignOut={() => {
                  setActiveScreen(2);
                }}
                onSetScreen={setActiveScreen}
              />
            )}

            {/* SCREEN 23: SETTINGS HUB */}
            {activeScreen === 23 && (
              <SettingsScreen 
                biometricsEnabled={biometricsEnabled}
                setBiometricsEnabled={setBiometricsEnabled}
                notificationsEnabled={notificationsEnabled}
                setNotificationsEnabled={setNotificationsEnabled}
                voiceModeEnabled={voiceModeEnabled}
                setVoiceModeEnabled={setVoiceModeEnabled}
                systemLanguage={systemLanguage}
                setSystemLanguage={setSystemLanguage}
                activeSubscriptionTier={activeSubscriptionTier}
                onResetEcosystem={handleResetEcosystem}
              />
            )}

            {/* SCREEN 24: SUBSCRIPTION PLAN */}
            {activeScreen === 24 && (
              <SubscriptionPlansScreen 
                activeSubscriptionTier={activeSubscriptionTier}
                onUpgradeTier={setActiveSubscriptionTier}
              />
            )}

          </div>

          {/* OLED SMART MOBILE CONTROLS & NAVIGATION SYSTEM TABS */}
          {activeScreen > 7 && (
            <>
              <div className="absolute bottom-2 inset-x-0 h-10 bg-[#FCFDFC] border-t border-slate-100 z-50 flex items-center justify-around px-2 shadow-sm">
                
                {/* Home Tab */}
                <button
                  onClick={() => setActiveScreen(8)}
                  className={`p-1 flex flex-col items-center cursor-pointer transition-all flex-1 ${
                    [1, 2, 6, 7, 8, 22].includes(activeScreen) ? 'text-[#00C9A7]' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span className="text-[7.5px] font-sans tracking-tight font-bold">Home</span>
                </button>

                {/* Wealth Tab */}
                <button
                  onClick={() => setActiveScreen(9)}
                  className={`p-1 flex flex-col items-center cursor-pointer transition-all flex-1 ${
                    [3, 5, 9, 10, 11, 12].includes(activeScreen) ? 'text-[#00C9A7]' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Landmark className="w-4 h-4" />
                  <span className="text-[7.5px] font-sans tracking-tight font-bold">Wealth</span>
                </button>

                {/* Goals Tab */}
                <button
                  onClick={() => setActiveScreen(13)}
                  className={`p-1 flex flex-col items-center cursor-pointer transition-all flex-1 ${
                    [4, 13, 14, 15].includes(activeScreen) ? 'text-[#00C9A7]' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Target className="w-4 h-4" />
                  <span className="text-[7.5px] font-sans tracking-tight font-bold">Goals</span>
                </button>

                {/* Decision Tab */}
                <button
                  onClick={() => setActiveScreen(16)}
                  className={`p-1 flex flex-col items-center cursor-pointer transition-all flex-1 ${
                    [16, 17].includes(activeScreen) ? 'text-[#00C9A7]' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  <span className="text-[7.5px] font-sans tracking-tight font-bold">Decision</span>
                </button>

                {/* Signals Tab */}
                <button
                  onClick={() => setActiveScreen(18)}
                  className={`p-1 flex flex-col items-center cursor-pointer transition-all flex-1 ${
                    [18, 19, 20, 21, 23, 24].includes(activeScreen) ? 'text-[#00C9A7]' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  <span className="text-[7.5px] font-sans tracking-tight font-bold">Signals</span>
                </button>

              </div>

              {/* Swipe indicator pill representation */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-200 rounded-full z-50 pointer-events-none"></div>
            </>
          )}

        </div>

        {/* Floating helper metadata info */}
        <div className="text-[10px] text-slate-500 tracking-wider uppercase font-mono mt-4 flex items-center justify-center gap-1.5 text-center">
          <Info className="w-3.5 h-3.5 text-[#00C9A7]" /> Use Sidebar index filters to inspect each of the 24 screens instantly.
        </div>
      </div>

    </div>
  );
}
