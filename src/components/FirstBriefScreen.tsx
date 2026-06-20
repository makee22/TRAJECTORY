import React from 'react';
import { 
  Target, TrendingUp, Sparkles, ChevronRight, Coins, 
  HelpCircle, Database, Milestone, Zap, AlertTriangle
} from 'lucide-react';

interface FirstBriefScreenProps {
  onEnterDashboard: () => void;
}

export default function FirstBriefScreen({ onEnterDashboard }: FirstBriefScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none overflow-y-auto hide-scrollbar font-sans">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center">
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono uppercase bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded">
            PORTFOLIO SYNTHESIS READY
          </span>
          <span className="text-[10px] text-slate-500 font-mono font-bold">100% COMPILED</span>
        </div>

        <div className="space-y-1 text-left">
          <h2 className="text-xl font-black text-white tracking-tight">Your Trajectory Score</h2>
          <p className="text-[10px] text-slate-400 font-mono tracking-widest leading-none uppercase">
            CALIBRATED ADVANCED FORECAST MODEL (V6)
          </p>
        </div>

        {/* Dynamic metrics stacking aligned with the 5 minutes experience requirement */}
        <div className="space-y-2.5 pt-1 text-left">
          
          {/* Item 1: The Opportunity */}
          <div className="p-3 bg-linear-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl space-y-1 relative overflow-hidden">
            <div className="flex items-center gap-1.5 pb-1 border-b border-white/5">
              <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-[8px] font-mono font-black text-slate-400 uppercase tracking-widest">
                1. IMMINENT OPPORTUNITY DETECTED
              </span>
            </div>
            <p className="text-xs font-bold text-white mt-1">Sapphire Auto Lease Interest Restructure</p>
            <p className="text-[10px] text-slate-400 leading-normal font-sans">
              We identified <strong className="text-white">$181,000</strong> in legacy high-drag liabilities carrying a 10.4% APR rate. Restructuring down to a fixed 5.8% APR cuts this bleeding interest instantly.
            </p>
          </div>

          {/* Item 2: The Forecast */}
          <div className="p-3 bg-linear-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl space-y-1 relative overflow-hidden">
            <div className="flex items-center gap-1.5 pb-1 border-b border-white/5">
              <TrendingUp className="w-3.5 h-3.5 text-[#00D4B4] shrink-0" />
              <span className="text-[8px] font-mono font-black text-slate-400 uppercase tracking-widest">
                2. ACTIVE S-CURVE TIMELINE FORECAST
              </span>
            </div>
            <p className="text-xs font-bold text-white mt-1">Reclaiming Surplus Propels Core Net Worth</p>
            <p className="text-[10px] text-slate-400 leading-normal font-sans">
              Reinvesting interest savings projects your net surplus run-rate from $14,200/mo to <strong className="text-emerald-450 text-[#00D4B4] font-bold">+$14,560/mo</strong>, accelerating your target trajectory toward $5M.
            </p>
          </div>

          {/* Item 3: Goal Acceleration Insight */}
          <div className="p-3 bg-linear-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl space-y-1">
            <div className="flex items-center gap-1.5 pb-1 border-b border-white/5">
              <Target className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="text-[8px] font-mono font-black text-slate-400 uppercase tracking-widest">
                3. GOAL ACCELERATION INSIGHT
              </span>
            </div>
            <p className="text-xs font-bold text-white mt-1">"Buy of Home" Milestone Gained</p>
            <p className="text-[10px] text-slate-400 leading-normal font-sans">
              Compressing interest drag pulls your active purchase coordinate in April 2027 by <strong className="text-emerald-400 font-extrabold">+5.3 months</strong> ahead of baseline schedules!
            </p>
          </div>

          {/* Item 4: Actionable Recommendation */}
          <div className="p-3 bg-[#00D4B4]/5 border border-[#00D4B4]/20 rounded-2xl space-y-1">
            <div className="flex items-center gap-1.5 pb-1 border-b border-[#00D4B4]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#00D4B4] shrink-0" />
              <span className="text-[8px] font-mono font-black text-[#00D4B4] uppercase tracking-widest">
                4. IMMEDIATE ACTIONABLE RECOMMENDATION
              </span>
            </div>
            <p className="text-xs font-bold text-white mt-1">Review Sapphire Restructure Move</p>
            <p className="text-[10px] text-slate-300 leading-normal font-sans">
              Tap below to inspect the secure refit proposal. Verify certified trust credentials and authorize the restructure inside your dashboard with a single tap.
            </p>
          </div>

        </div>
      </div>

      {/* Button deep dive trigger */}
      <div className="space-y-3 pb-2 pt-2 border-t border-slate-900 mt-2">
        <p className="text-[9.5px] text-slate-400 leading-relaxed text-center font-mono italic">
          "Momentum optimizes every dollar drag to fast-track your core milestones."
        </p>

        <button
          onClick={onEnterDashboard}
          className="w-full py-3.5 bg-slate-100 hover:bg-white text-slate-950 font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer font-mono"
        >
          Enter Command Dashboard <ChevronRight className="w-4 h-4 text-slate-950" />
        </button>
      </div>
    </div>
  );
}
