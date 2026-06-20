import React, { useState } from 'react';
import { 
  Sparkles, ShieldAlert, Calendar, ArrowRight, TrendingUp, CheckCircle, 
  HelpCircle, ChevronRight, AlertTriangle, BookOpen, Navigation, ArrowUpRight, Clock, ShieldCheck
} from 'lucide-react';

/* ==========================================
   PRIORITY 1: LIFE EVENT PREDICTION ENGINE
   ========================================== */
export function LifeEventPredictionCard() {
  const detectionSignals = [
    { name: "Mortgage inquiries logged (Plausibility scan)", date: "12 days ago", type: "Equifax Alert" },
    { name: "Increased monthly savings rate by 4.2%", date: "Active this week", type: "Cash Flow" },
    { name: "Sovereign furniture retailer spending", date: "6 days ago", type: "Plaid Ledger" },
    { name: "Down-payment account tier allocation", date: "3 days ago", type: "Vault Movement" }
  ];

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-left space-y-3.5 relative overflow-hidden shadow-lg">
      <div className="absolute -right-8 -top-8 w-20 h-20 bg-[#00D4B4]/5 rounded-full blur-xl pointer-events-none"></div>
      
      {/* Label and confidence badge */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-lg bg-[#00D4B4]/10 flex items-center justify-center border border-[#00D4B4]/20">
            <Sparkles className="w-3 h-3 text-[#00D4B4]" />
          </div>
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono uppercase">
            LIFE EVENT DETECTOR
          </span>
        </div>
        <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-450 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-black">
          87% CONFIDENCE
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-black text-white">Home Purchase Anticipation</h3>
        <p className="text-[10px] text-slate-400 leading-normal">
          Pattern detection models analyzed mortgage searches, savings acceleration, and sector transactions.
        </p>
      </div>

      {/* Signals Feed */}
      <div className="bg-slate-950/60 rounded-2xl p-3 space-y-2 border border-slate-950">
        <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-wider block font-bold">
          Detected Intelligence Telemetry:
        </span>
        <div className="space-y-2">
          {detectionSignals.map((sig, idx) => (
            <div key={idx} className="flex justify-between items-center text-[10px] pb-1.5 border-b border-slate-900/50 last:border-0 last:pb-0">
              <div className="flex flex-col">
                <span className="text-slate-200 font-medium">{sig.name}</span>
                <span className="text-[8px] font-mono text-slate-500">{sig.type}</span>
              </div>
              <span className="text-[8.5px] font-mono text-slate-400 shrink-0">{sig.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended steps */}
      <div className="space-y-2 pt-1">
        <span className="text-[8px] font-mono text-[#00D4B4] uppercase block tracking-wider font-extrabold">
          🛡️ Recommended Preparation Steps:
        </span>
        <ul className="text-[9.5px] text-slate-300 space-y-1.5 font-sans pl-1">
          <li className="flex items-start gap-1.5">
            <span className="text-[#00D4B4] font-black font-mono shrink-0">1.</span>
            <span><strong>Increase liquid cash buffers:</strong> Keep 15% supplemental reserves on cash allocations.</span>
          </li>
          <li className="flex items-start gap-1.5">
            <span className="text-[#00D4B4] font-black font-mono shrink-0">2.</span>
            <span><strong>Optimize liability limits:</strong> Defer secondary auto lines to keep Debt-to-Income (DTI) below 30%.</span>
          </li>
          <li className="flex items-start gap-1.5">
            <span className="text-[#00D4B4] font-black font-mono shrink-0">3.</span>
            <span><strong>Target pristine score safety:</strong> Lock credit freeze locks until lender inquiry lock begins.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ==========================================
   PRIORITY 2: FUTURE RISK RADAR
   ========================================== */
export function FutureRiskRadar() {
  const risks = [
    {
      title: "Compounding Restaurant Spend Drift",
      impact: "Delays primary Home Goal by 4 months over 2H 2026",
      probability: "HIGH (92%)",
      probColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
      prevention: "Implement Restaurant spending ceiling cap of $800/mo."
    },
    {
      title: "Plaid Liquidity Reserve Decay",
      impact: "Emergency reserves projected to breach target within 8 months",
      probability: "MEDIUM (68%)",
      probColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      prevention: "Re-route monthly custom surplus toward static emergency pool."
    },
    {
      title: "Consumer High-Interest Drag Delta",
      impact: "Current debt compound increases annual dragging friction by 17%",
      probability: "CRITICAL (84%)",
      probColor: "text-rose-400 bg-rose-500/15 border-rose-500/20",
      prevention: "Execute outstanding Sapphire Refinancing action immediately."
    }
  ];

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-left space-y-3.5 relative">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-lg bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
            <ShieldAlert className="w-3 h-3 text-rose-400" />
          </div>
          <span className="text-[9px] font-black tracking-widest text-rose-400 font-mono uppercase">
            PREDICTIVE FUTURE RISK RADAR
          </span>
        </div>
        <span className="text-[7.5px] font-mono text-slate-500 font-bold uppercase">
          Dynamic Scanning
        </span>
      </div>

      <div className="space-y-2">
        {risks.map((risk, idx) => (
          <div key={idx} className="p-3 bg-slate-950/60 border border-slate-900 rounded-2xl space-y-2">
            <div className="flex justify-between items-start gap-2">
              <h4 className="text-[11px] font-extrabold text-slate-200 leading-tight">
                {risk.title}
              </h4>
              <span className={`text-[7px] font-mono px-1.5 py-0.25 rounded border font-bold shrink-0 ${risk.probColor}`}>
                {risk.probability}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[8px] font-mono border-t border-slate-900/60 pt-2 text-slate-400">
              <div>
                <span className="text-slate-500 block uppercase font-bold">Projected Consequence:</span>
                <span className="text-rose-300 font-medium block leading-normal mt-0.5">{risk.impact}</span>
              </div>
              <div>
                <span className="text-slate-500 block uppercase font-bold">Recommended Mitigation:</span>
                <span className="text-emerald-400 font-medium block leading-normal mt-0.5">{risk.prevention}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   PRIORITY 3: TRAJECTORY FORECAST
   ========================================== */
export function MomentumForecastCard({ debtOptimized }: { debtOptimized: boolean }) {
  const currentScenarios = [
    { title: "🏡 Home Ownership Target", base: "March 2028", optimized: "October 2027", shift: "Accelerate 5 Months" },
    { title: "💼 Full Wealth Independence", base: "July 2041", optimized: "August 2040", shift: "Accelerate 11 Months" },
    { title: "🎓 Educational Milestone", base: "May 2032", optimized: "September 2031", shift: "Accelerate 8 Months" }
  ];

  return (
    <div className="p-4 bg-gradient-to-br from-slate-900 to-slate-950/40 border border-[#00C9A7]/20 rounded-3xl text-left space-y-3.5 relative overflow-hidden">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-lg bg-[#00C9A7]/10 flex items-center justify-center border border-[#00C9A7]/20">
            <Calendar className="w-3 h-3 text-[#00C9A7]" />
          </div>
          <span className="text-[9px] font-black tracking-widest text-[#00C9A7] font-mono uppercase">
            TRAJECTORY FUTURE FORECAST
          </span>
        </div>
        <span className="text-[7.5px] font-mono bg-[#00C9A7]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-1.5 py-0.5 rounded font-bold uppercase">
          Scenario Contrast Engine
        </span>
      </div>

      <p className="text-[10px] text-[#94A3B8] leading-normal font-sans">
        Compare multi-dimensional goal outcomes based on current trajectory path vs. optimized scenarios.
      </p>

      {/* Side-by-side scenarios list */}
      <div className="space-y-2 mt-2">
        {currentScenarios.map((sc, idx) => (
          <div key={idx} className="p-3 bg-slate-950/60 rounded-2xl border border-slate-900 space-y-2.5">
            <h4 className="text-[10.5px] font-black text-white">{sc.title}</h4>
            
            <div className="grid grid-cols-2 gap-2 text-center text-[9px] font-mono">
              <div className="p-2 bg-rose-950/10 border border-rose-950/30 rounded-xl">
                <span className="text-slate-500 block text-[7px] uppercase font-bold">IF BEHAVIOR CONTINUES</span>
                <span className="text-slate-300 font-bold block mt-0.5">{sc.base}</span>
              </div>
              <div className="p-2 bg-[#00C9A7]/10 border border-[#00C9A7]/25 rounded-xl">
                <span className="text-[#00C9A7] block text-[7px] uppercase font-black">IF ACTIONS ARE COMPLETED</span>
                <span className="text-[#00C9A7] font-black block mt-0.5">{sc.optimized}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[7.5px] font-mono uppercase bg-slate-900/40 px-2 py-1 rounded">
              <span className="text-slate-500">Cumulative Timeline Savings:</span>
              <span className="text-emerald-450 text-[#00C9A7] font-black">{sc.shift}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   PRIORITY 4: OPPORTUNITY SEQUENCING ENGINE
   ========================================== */
export function OpportunitySequencingEngine() {
  const steps = [
    { title: "Refinancing high-drag Sapphire Auto Loan", acceleration: "+5 months sooner", desc: "Reduces compound interest bleed, shifting active cash flow into surplus pools.", isDone: false },
    { title: "Employer 401(k) Match Optimizations", acceleration: "+3 months sooner", desc: "Instantly reclaims unutilized match buffers to compound overall net portfolio mass.", isDone: false },
    { title: "Deploy low-yield Idle Cash Surplus", acceleration: "+2.3 months sooner", desc: "Re-routes uninvested savings accounts into active short-duration fixed term notes.", isDone: false },
    { title: "Down Payment Acceleration (Surplus Split)", acceleration: "+4.1 months sooner", desc: "Establishes a programmatic 60% surplus split routed to home deposit accounts.", isDone: false }
  ];

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-left space-y-3.5">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
            <Navigation className="w-3 h-3 text-sky-400" />
          </div>
          <span className="text-[9px] font-black tracking-widest text-sky-400 font-mono uppercase">
            OPPORTUNITY SEQUENCING PLAN
          </span>
        </div>
        <span className="text-[7.5px] font-mono bg-sky-500/10 text-sky-305 text-sky-300 font-bold px-1.5 py-0.5 rounded border border-sky-500/15">
          Roadmap View
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="text-xs font-black text-white">Milestone: Home Purchase Runway</h3>
        <p className="text-[10px] text-slate-400">
          The sequential plan required to accelerate target milestone realization:
        </p>
      </div>

      <div className="relative pl-3 space-y-3 mt-1.5 before:absolute before:left-1 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
        {steps.map((st, idx) => (
          <div key={idx} className="relative text-left space-y-0.5">
            <span className="absolute -left-[11px] top-1 w-1.5 h-1.5 rounded-full ring-4 ring-[#0A0D14] bg-[#00D4B4]" />
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[10.5px] font-extrabold text-slate-100 leading-tight">
                Step {idx + 1}: {st.title}
              </span>
              <span className="text-[8px] font-mono text-emerald-450 text-emerald-400 font-black shrink-0">
                {st.acceleration}
              </span>
            </div>
            <p className="text-[9.2px] text-slate-450 text-slate-400 leading-normal pl-0.5">
              {st.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="p-3 bg-slate-950/45 rounded-2xl text-[9px] text-[#00D4B4] font-mono text-center border border-slate-950">
        📢 Cumulative Velocity Gains: <strong className="text-white font-extrabold">+14.4 Months Acceleration</strong> cumulative!
      </div>
    </div>
  );
}

/* ==========================================
   PRIORITY 5: PERSONAL FINANCIAL TRAJECTORIES
   ========================================== */
export function PersonalFinancialPlaybooks() {
  const [activePlaybook, setActivePlaybook] = useState<'home' | 'retirement' | 'education' | 'debt_freedom'>('home');

  const playbooks = {
    home: {
      name: "🏡 Home Ownership Trajectory",
      position: "$1.42M accumulated of $3.50M target (40.5% completed)",
      sequence: [
        "1. Swap high-drag liability debt structure to singlular fixed terms.",
        "2. Implement 60% surplus budget split target allocations.",
        "3. Automate monthly cash transfers from secondary liquid reserves."
      ],
      timeline: "Estimated realization point moved from August 2028 to October 2027.",
      risks: "Sustained high short-interest rate pivots and asset inflation spikes.",
      outcome: "+5 Months acceleration and $21,400 compounding drag saved."
    },
    retirement: {
      name: "💼 Early Retirement Trajectory",
      position: "$4.89M accumulated of $12.0M target (40.7% completed)",
      sequence: [
        "1. Maximize tax-deferred capital assets & employer matches.",
        "2. Shield global portfolios via Total Return swaps.",
        "3. Deploy static cash surpluses into active short term bonds."
      ],
      timeline: "Estimated point advanced from early 2041 to November 2039.",
      risks: "Tax parameter resets, elevated persistent CPI basket shifts.",
      outcome: "+18 Months acceleration of full-autonomy life design."
    },
    education: {
      name: "🎓 Education Trajectory",
      position: "$345,000 accumulated of $1.50M target (23.0% completed)",
      sequence: [
        "1. Route 529 portfolio nodes to programmatic equity growth rules.",
        "2. Deploy tax windfall elements into tax-sheltered educational trusts."
      ],
      timeline: "Realization scheduled securely on pre-college entry point in 2032.",
      risks: "Educational cost inflation outstripping default equity index rules.",
      outcome: "Full collegiate backing secured with 0 legacy debt drag compound."
    },
    debt_freedom: {
      name: "🛡️ Debt Freedom Trajectory",
      position: "$181,000 outstanding liabilities (reducing compound drag)",
      sequence: [
        "1. Execute consolidated Sapphire auto debt refactoring.",
        "2. Recast legacy portfolio margin balances."
      ],
      timeline: "Reclaim debt-free baseline profile within 22 months.",
      risks: "Premature high-friction credit additions.",
      outcome: "Immediate deactivation of annual $4,280 compound interest drain."
    }
  };

  const pb = playbooks[activePlaybook];

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-left space-y-3.5">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-lg bg-[#00D4B4]/10 flex items-center justify-center border border-[#00D4B4]/20">
            <BookOpen className="w-3 h-3 text-[#00D4B4]" />
          </div>
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono uppercase">
            PERSONAL FINANCIAL TRAJECTORIES
          </span>
        </div>
        <span className="text-[7.5px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20 px-1.5 py-0.5 rounded font-bold uppercase">
          Dynamic Trajectory
        </span>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 gap-1 text-[8.5px] font-mono text-center">
        {(['home', 'retirement', 'education', 'debt_freedom'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActivePlaybook(tab)}
            className={`py-1.5 px-0.5 rounded-lg border uppercase font-extrabold cursor-pointer transition-all ${
              activePlaybook === tab
                ? 'bg-[#00D4B4] text-slate-950 border-[#00D4B4]'
                : 'bg-slate-950 text-slate-400 border-slate-900 hover:bg-slate-900'
            }`}
          >
            {tab === 'debt_freedom' ? 'Debt' : tab}
          </button>
        ))}
      </div>

      {/* Playbook Content Card */}
      <div className="p-3.5 bg-slate-950/60 rounded-2xl border border-slate-900 space-y-3 text-[10px]">
        <div className="border-b border-slate-900 pb-2">
          <h4 className="font-extrabold text-white text-[11.5px]">{pb.name}</h4>
          <span className="text-slate-400 text-[8.5px] font-mono block mt-0.5">Current Position: {pb.position}</span>
        </div>

        {/* Recommended Sequence */}
        <div className="space-y-1.5">
          <span className="text-[7.5px] font-mono text-[#00D4B4] uppercase block tracking-wider font-extrabold">
            Recommended Action Sequence:
          </span>
          <div className="space-y-1 font-sans text-slate-200">
            {pb.sequence.map((seq, i) => (
              <p key={i} className="leading-relaxed">
                {seq}
              </p>
            ))}
          </div>
        </div>

        {/* Playbook Metrics */}
        <div className="grid grid-cols-2 gap-2 font-mono text-[7.5px] border-t border-slate-900 pt-2 text-slate-400 uppercase">
          <div className="space-y-0.5">
            <span className="text-slate-500 block font-bold">Expected Timeline Forecast:</span>
            <span className="text-white font-medium block normal-case font-sans leading-normal">{pb.timeline}</span>
          </div>
          <div className="space-y-0.5">
            <span className="text-slate-500 block font-bold">Key Risk Vector:</span>
            <span className="text-amber-400 font-medium block normal-case font-sans leading-normal">{pb.risks}</span>
          </div>
        </div>

        <div className="p-2 bg-[#00D4B4]/5 rounded-xl text-center text-slate-200 font-sans border border-[#00D4B4]/10 text-[9.5px]">
          🎯 Outcome: <strong className="text-[#00D4B4]">{pb.outcome}</strong>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   PRIORITY 6: LIFE STORY ENGINE
   ========================================== */
export function LifeStoryEngine() {
  return (
    <div className="p-4 bg-[#0F131E] border border-slate-800 rounded-3xl text-left space-y-3 relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none"></div>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
            <BookOpen className="w-3 h-3 text-purple-400" />
          </div>
          <span className="text-[9px] font-black tracking-widest text-purple-400 font-mono uppercase">
            90-DAY LIFE STORY TRANSCRIPT
          </span>
        </div>
        <span className="text-[7.5px] font-mono bg-purple-500/10 text-purple-355 text-purple-300 font-bold px-1.5 py-0.5 rounded border border-purple-500/20">
          Monthly Review Log
        </span>
      </div>

      <div className="bg-slate-950/60 p-3.5 border border-slate-900 rounded-2xl text-[11px] leading-relaxed text-slate-100 font-sans space-y-3">
        <p>
          "Alexander, over the course of the last 90 calendar days, your compound financial journey achieved pristine acceleration metrics:
        </p>
        
        <ul className="space-y-1.5 font-mono text-[9px] text-[#00D4B4] pl-1">
          <li className="flex items-baseline gap-2">
            <span className="font-sans">•</span>
            <span>Net cash balance reserves increased by <strong className="text-white">$8,200</strong>.</span>
          </li>
          <li className="flex items-baseline gap-2">
            <span className="font-sans">•</span>
            <span>Passive financial interest dragging friction reduced by <strong className="text-white">$190/month</strong>.</span>
          </li>
          <li className="flex items-baseline gap-2">
            <span className="font-sans">•</span>
            <span>Core asset milestones (Home Purchase Target) accelerated by <strong className="text-white">3.0 full months</strong>.</span>
          </li>
        </ul>

        <p className="normal-case">
          Your single strongest progress driver originated directly from active <strong className="text-white font-semibold">debt optimization actions</strong> (unneeded service cancelation loops). 
        </p>

        <p className="text-purple-300 font-medium">
          👉 Next highest-impact opportunity to activate: Employer Match Optimization.
        </p>
      </div>
    </div>
  );
}

/* ==========================================
   PRIORITY 7: WHAT HAPPENS NEXT?
   ========================================== */
export function WhatHappensNextWidget() {
  return (
    <div className="p-3 bg-[#0C101B]/80 border border-slate-900 rounded-2xl text-left space-y-2">
      <div className="flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-[#00D4B4]" />
        <span className="text-[8.5px] font-mono font-black tracking-wider text-slate-400 uppercase">
          🔮 WHAT HAPPENS NEXT?
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-[8.5px] font-mono text-center">
        <div className="p-2 bg-rose-950/20 border border-rose-900/30 rounded-xl space-y-0.5">
          <span className="text-[7px] text-slate-500 uppercase block font-bold">IF TREND CONTINUES</span>
          <span className="text-rose-400 font-bold block">Goal Delayed 2m</span>
        </div>
        <div className="p-2 bg-[#00D4B4]/10 border border-[#00D4B4]/20 rounded-xl space-y-0.5">
          <span className="text-[7px] text-[#00D4B4] uppercase block font-extrabold">IF OPPORTUNITY DONE</span>
          <span className="text-[#00D4B4] font-black block">Goal Saved 5m</span>
        </div>
        <div className="p-2 bg-amber-950/25 border border-amber-900/30 rounded-xl space-y-0.5">
          <span className="text-[7px] text-slate-550 text-slate-500 uppercase block font-bold">IF UNACTIONED</span>
          <span className="text-amber-400 font-bold block">Lose $4,100</span>
        </div>
      </div>
    </div>
  );
}
