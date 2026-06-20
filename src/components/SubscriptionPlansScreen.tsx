import React from 'react';
import { Check, X, ShieldAlert, Sparkles, Award } from 'lucide-react';

interface SubscriptionPlansScreenProps {
  activeSubscriptionTier: 'Free' | 'Plus' | 'Pro';
  onUpgradeTier: (tier: 'Free' | 'Plus' | 'Pro') => void;
}

export default function SubscriptionPlansScreen({
  activeSubscriptionTier,
  onUpgradeTier
}: SubscriptionPlansScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Ecosystem Accelerator
            </span>
            <span className="text-[9px] text-[#00D4B4] font-mono font-bold animate-pulse">OPTIMAL UPGRADES</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            <Award className="w-5 h-5 text-amber-400" /> Accelerate Your Momentum
          </h2>
          <p className="text-[10px] text-slate-400">
            Select a telemetry membership tier to unlock advanced multi-asset forecasting bounds.
          </p>
        </div>

        {/* Tiers Grid Row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {/* Free Tier */}
          <div
            onClick={() => onUpgradeTier('Free')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between h-28 ${
              activeSubscriptionTier === 'Free'
                ? 'border-slate-400 bg-slate-900 shadow-md'
                : 'border-slate-850 bg-slate-950 hover:bg-slate-900/60'
            }`}
          >
            {activeSubscriptionTier === 'Free' && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-slate-500 text-[6.5px] font-bold px-1 rounded uppercase font-mono tracking-wider w-fit block text-white whitespace-nowrap">
                ACTIVE
              </span>
            )}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 font-mono tracking-wider uppercase block">Free</span>
              <span className="text-lg font-mono font-black block">$0</span>
            </div>
            <span className="text-[8px] text-slate-500 block font-mono">Manual tracking limits</span>
          </div>

          {/* Plus Tier */}
          <div
            onClick={() => onUpgradeTier('Plus')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between h-28 ${
              activeSubscriptionTier === 'Plus'
                ? 'border-[#00D4B4] bg-[#00D4B4]/5 shadow-md shadow-[#00D4B4]/5'
                : 'border-slate-850 bg-slate-950 hover:bg-slate-900/60'
            }`}
          >
            {activeSubscriptionTier === 'Plus' && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-[#00D4B4] text-slate-950 text-[6.5px] font-bold px-1 rounded uppercase font-mono tracking-wider w-fit block whitespace-nowrap">
                ACTIVE
              </span>
            )}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-300 font-mono tracking-wider uppercase block">Plus</span>
              <span className="text-lg font-mono font-black block">$19<span className="text-[10px] text-slate-500 font-normal">/mo</span></span>
            </div>
            <span className="text-[8px] text-slate-400 block font-mono">Synced assets automation</span>
          </div>

          {/* Pro Tier */}
          <div
            onClick={() => onUpgradeTier('Pro')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between h-28 ${
              activeSubscriptionTier === 'Pro'
                ? 'border-indigo-400 bg-indigo-505/10 bg-indigo-500/5 shadow-md shadow-indigo-500/5'
                : 'border-slate-850 bg-slate-950 hover:bg-slate-900/60'
            }`}
          >
            {activeSubscriptionTier === 'Pro' && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[6.5px] font-bold px-1 rounded uppercase font-mono tracking-wider w-fit block whitespace-nowrap">
                ACTIVE
              </span>
            )}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-200 font-mono tracking-wider uppercase block">Pro</span>
              <span className="text-lg font-mono font-black block">$49<span className="text-[10px] text-slate-500 font-normal">/mo</span></span>
            </div>
            <span className="text-[8px] text-indigo-400 block font-mono">Advanced Sims & Hedges</span>
          </div>
        </div>

        {/* Feature Comparison Table Title */}
        <div className="space-y-2 mt-2">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Ecosystem Spec Matrix</span>
          
          <div className="border border-slate-900 rounded-2xl overflow-hidden bg-slate-950/60 divide-y divide-slate-900 text-[10.5px]">
            
            {/* Row 1 Optimized Tax Drag */}
            <div className="p-3 flex items-center justify-between">
              <span className="text-slate-400">Optimized Tax Drag algorithms</span>
              <div className="flex gap-4 font-mono text-[9px] font-bold">
                <span className="text-slate-600 block w-6 text-center">Free</span>
                <span className="text-emerald-400 block w-6 text-center">Plus</span>
                <span className="text-indigo-400 block w-6 text-center">Pro</span>
              </div>
            </div>

            {/* Row 2 Advanced Forecasting */}
            <div className="p-3 flex items-center justify-between">
              <span className="text-slate-300 font-medium">Synced pipelines auto-rate</span>
              <div className="flex gap-4 font-mono text-[9px]">
                <span className="text-slate-700 block w-6 text-center text-xs font-bold font-mono">X</span>
                <span className="text-emerald-400 block w-6 text-center font-bold">✔</span>
                <span className="text-indigo-400 block w-6 text-center font-bold">✔</span>
              </div>
            </div>

            {/* Row 3 Simulations */}
            <div className="p-3 flex items-center justify-between">
              <span className="text-slate-350">Decisions Monte Carlo Simulators</span>
              <div className="flex gap-4 font-mono text-[9px]">
                <span className="text-slate-700 block w-6 text-center text-xs font-bold font-mono">X</span>
                <span className="text-slate-700 block w-6 text-center text-xs font-bold font-mono">X</span>
                <span className="text-indigo-400 block w-6 text-center font-bold">✔</span>
              </div>
            </div>

            {/* Row 4 Custom Plaid limits */}
            <div className="p-3 flex items-center justify-between">
              <span className="text-slate-400">Unlimited secure integrated links</span>
              <div className="flex gap-4 font-mono text-[9px]">
                <span className="text-slate-500 block w-6 text-center">1 limit</span>
                <span className="text-slate-400 block w-6 text-center">10 limit</span>
                <span className="text-indigo-400 block w-6 text-center font-bold">Inf.</span>
              </div>
            </div>

            {/* Row 5 VIP Concierge */}
            <div className="p-3 flex items-center justify-between">
              <span className="text-slate-300 font-medium">VIP Sovereign Support Desk</span>
              <div className="flex gap-4 font-mono text-[9px]">
                <span className="text-slate-700 block w-6 text-center text-xs font-bold font-mono">X</span>
                <span className="text-slate-700 block w-6 text-center text-xs font-bold font-mono">X</span>
                <span className="text-indigo-400 block w-6 text-center font-bold">✔</span>
              </div>
            </div>

          </div>
        </div>

        {/* Small atmospheric badge */}
        <div className="p-2.5 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-center text-[10px] text-indigo-300 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> Unlock higher velocity structures.
        </div>

      </div>

      {/* Footer Upgrade Trigger */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900">
        <button
          onClick={() => onUpgradeTier('Pro')}
          className="w-full bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 text-center flex items-center justify-center gap-1.5"
        >
          UPGRADE PORTFOLIO TO PRO
        </button>
      </div>

    </div>
  );
}
