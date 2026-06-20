import React from 'react';
import { 
  Zap, Check, ShieldCheck, ChevronRight, Bookmark, MessageSquare, 
  Clock, AlertCircle, ArrowRight, TrendingUp, ShieldAlert, Sparkles,
  Database, Milestone, BadgeCheck, Users, HelpCircle
} from 'lucide-react';

interface CommercialRefinanceScreenProps {
  debtOptimized: boolean;
  onConsolidate: () => void;
  onTrackEvent?: (eventName: 'Opportunity Viewed' | 'Opportunity Saved' | 'Opportunity Started' | 'Opportunity Completed', opportunityName: string) => void;
}

export default function CommercialRefinanceScreen({
  debtOptimized,
  onConsolidate,
  onTrackEvent
}: CommercialRefinanceScreenProps) {
  
  // Track save action
  const handleSave = () => {
    if (onTrackEvent) {
      onTrackEvent('Opportunity Saved', 'Auto & Margin Debt Refinance');
    }
    alert("Opportunity configuration successfully saved to active vector queue!");
  };

  // Track start action (user clicked primary active screen button)
  const handleStartProcess = () => {
    if (onTrackEvent) {
      onTrackEvent('Opportunity Started', 'Auto & Margin Debt Refinance');
    }
    onConsolidate();
    if (onTrackEvent) {
      onTrackEvent('Opportunity Completed', 'Auto & Margin Debt Refinance');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none overflow-y-auto hide-scrollbar font-sans">
      <div className="space-y-4 flex-grow">
        
        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2 py-0.5 rounded block w-fit uppercase">
              👑 TOP DECISION MOVE TODAY
            </span>
            <span className="text-[8px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20 px-1.5 py-0.5 rounded font-black uppercase">
              Calibrated Advisor Mode
            </span>
          </div>
          <h2 className="text-xl font-black text-white tracking-tight">Auto & Margin Debt Refinance</h2>
          <p className="text-[10px] text-slate-400 leading-normal">
            Consolidate outstanding high-drag Sapphire credit lines into an optimized single-facility rate structure.
          </p>
        </div>

        {/* PRIORITY 2: OPPORTUNITY NARRATIVE ENGINE - Why, Benefit, Action */}
        <div className="p-3.5 bg-gradient-to-r from-slate-900 to-indigo-950/20 border border-indigo-500/15 rounded-2xl text-left space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-1.5 text-[#00D4B4] pb-1.5 border-b border-white/5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span className="text-[8.5px] font-mono font-black uppercase tracking-wider">FRICTIONLESS EXECUTION VECTOR</span>
          </div>
          
          <div className="space-y-2.5 text-[10.5px]">
            <div>
              <span className="text-[7.5px] font-mono text-slate-500 uppercase block font-bold">💡 WHY THIS MATTERS:</span>
              <p className="text-slate-300 font-sans leading-relaxed">
                Your legacy high-interest carrying loans drain <strong className="text-white">$360/mo</strong> in rate interest bleed. RESTRESS rates down to 5.8% APR fixed blocks this waste.
              </p>
            </div>

            <div>
              <span className="text-[7.5px] font-mono text-emerald-400 uppercase block font-bold">📈 EXPECTED BENEFIT:</span>
              <p className="text-emerald-450 text-emerald-450 font-sans">
                Immediately reclaim <strong className="text-white font-bold">$4,280/year</strong> in liquid wealth and accelerate your "Buying a Home" goal milestone by <strong className="text-white font-bold">5.3 months</strong>!
              </p>
            </div>

            <div>
              <span className="text-[7.5px] font-mono text-indigo-400 uppercase block font-bold">⚡ ONE PRIMARY ACTION:</span>
              <p className="text-slate-300 font-sans">
                Authorize direct automated credit facility sweep to compress interest rates in a single click.
              </p>
            </div>
          </div>
        </div>

        {/* PRIORITY 3: STRUCTURAL TRUST BADGES */}
        <div className="p-3 bg-slate-900/50 border border-slate-800 rounded-2xl text-left space-y-2">
          <span className="text-[8.5px] font-mono font-black text-[#00C9A7] uppercase tracking-widest block">
            🛡️ CERTIFIED SECURITY & VALIDATION BADGES
          </span>
          <div className="grid grid-cols-2 gap-1.5 text-[8.5px] font-mono text-slate-300">
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <Database className="w-4 h-4 text-sky-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">DATA SOURCE</span>
                <span className="font-extrabold text-slate-200">Equifax & Plaid SDK</span>
              </div>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00C9A7] shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">CONFIDENCE</span>
                <span className="font-extrabold text-[#00C9A7]">91% Match</span>
              </div>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">MODEL ACCURACY</span>
                <span className="font-extrabold text-emerald-400">98.7% Precision</span>
              </div>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">VERIFIED OUTCOMES</span>
                <span className="font-extrabold text-purple-300">$181K Drag Freed</span>
              </div>
            </div>
          </div>
        </div>

        {/* PRIORITY 4: SUCCESS STORIES */}
        <div className="p-3 bg-slate-950 border border-slate-800/60 rounded-2xl text-left space-y-1.5">
          <div className="flex items-center gap-1 text-yellow-400 pb-1 border-b border-white/5">
            <Users className="w-3.5 h-3.5 text-yellow-500" />
            <span className="text-[8.5px] font-mono font-black uppercase tracking-wider">SUCCESS OUTCOMES REPORT</span>
          </div>
          <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
            "Users who completed debt optimization:
            <br />
            • <strong className="text-white">Average Savings:</strong> $4,100/year saved
            <br />
            • <strong className="text-white">Average Goal Acceleration:</strong> 5.3 months gained"
          </p>
        </div>

        {/* CONSEQUENCE MODELING COCKPIT */}
        <div className="p-3 bg-slate-900/40 border border-slate-800/80 rounded-2xl text-left space-y-2 text-[10px]">
          <div className="flex items-center gap-1.5 pb-1 border-b border-slate-950">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-[8.5px] font-mono font-black tracking-wider text-sky-400 uppercase">
              Opportunity Consequence Modeling
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-mono">
            {/* Option A */}
            <div className="p-1.5 bg-emerald-950/25 border border-emerald-900/35 rounded-xl">
              <span className="text-[7px] text-emerald-400 uppercase tracking-widest block font-bold">ACT NOW</span>
              <p className="text-emerald-450 font-black mt-0.5 animate-pulse">+$4,280/yr</p>
              <span className="text-[7px] text-slate-400 block mt-0.5">Home +5.3m</span>
            </div>

            {/* Option B */}
            <div className="p-1.5 bg-amber-955/20 border border-amber-900/30 rounded-xl">
              <span className="text-[7px] text-amber-500 uppercase tracking-widest block font-bold">WAIT 12 MO</span>
              <p className="text-amber-400 font-black mt-0.5">Lose $4,100</p>
              <span className="text-[7px] text-slate-400 block mt-0.5">Active Drain</span>
            </div>

            {/* Option C */}
            <div className="p-1.5 bg-rose-950/20 border border-rose-900/35 rounded-xl">
              <span className="text-[7px] text-rose-400 uppercase tracking-widest block font-bold">IGNORE</span>
              <p className="text-rose-450 text-rose-400 font-black mt-0.5">No Savings</p>
              <span className="text-[7px] text-slate-400 block mt-0.5">Delay Goals</span>
            </div>
          </div>
        </div>

      </div>

      {/* Primary CTA Buttons */}
      <div className="space-y-2 pt-3 pb-1 border-t border-slate-900 mt-2">
        {debtOptimized ? (
          <div className="p-3 bg-[#00D4B4]/10 border border-[#00D4B4]/20 rounded-2xl text-center space-y-1 text-xs">
            <ShieldCheck className="w-5 h-5 text-[#00D4B4] mx-auto animate-bounce" />
            <h4 className="font-extrabold text-white uppercase mt-0.5 text-[11px]">Refinance Refit Initiated</h4>
            <p className="text-[9.5px] text-slate-400 font-mono uppercase leading-normal">Compound interest drag deactivated.</p>
          </div>
        ) : (
          <div className="flex gap-2 font-mono">
            <button
              onClick={handleStartProcess}
              className="flex-[2] py-3 bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg hover:scale-102 active:scale-95 text-center flex items-center justify-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-slate-950 animate-pulse" /> EXECUTE NOW
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-400 text-[10.5px] font-bold uppercase rounded-xl tracking-wide cursor-pointer text-center flex items-center justify-center gap-1"
            >
              <Bookmark className="w-3.5 h-3.5 text-slate-500" /> SAVE PLANS
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
