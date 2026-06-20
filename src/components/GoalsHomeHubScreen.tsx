import React from 'react';
import { Target, PlusCircle, Globe, ChevronRight, Sliders, Play, CheckCircle2, Calendar, Compass, ArrowUpRight } from 'lucide-react';
import { INITIAL_GOALS } from '../data';
import { Goal } from '../types';

interface GoalsHomeHubScreenProps {
  goals: Goal[];
  onSelectGoal: (id: string) => void;
  onSetScreen: (id: number) => void;
  verifiedBalance: number;
  debtOptimized: boolean;
  luxuryLifestyle: number;
  operatingExpenses: number;
}

export default function GoalsHomeHubScreen({
  goals,
  onSelectGoal,
  onSetScreen,
  verifiedBalance,
  debtOptimized,
  luxuryLifestyle,
  operatingExpenses
}: GoalsHomeHubScreenProps) {

  // Dynamic surplus calculation
  const monthlySurplus = 22500 - (luxuryLifestyle + operatingExpenses);

  // Calibrated milestones based on dynamic assets, debt and cash flow variables
  const homeMonths = Math.max(3, 13 - Math.floor((verifiedBalance - 4892450) / 120000) - (debtOptimized ? 3 : 0) + Math.floor((operatingExpenses - 5222) / 500));
  const collegeMonths = Math.max(10, 33 - Math.floor((verifiedBalance - 4892450) / 100000) - (debtOptimized ? 4 : 0) + Math.floor((luxuryLifestyle - 2120) / 300));
  const fiMonths = Math.max(48, 144 - Math.floor((verifiedBalance - 4892450) / 40000) - (debtOptimized ? 12 : 0) + Math.floor((luxuryLifestyle - 2120) / 150));
  const legacyMonths = Math.max(120, 288 - Math.floor((verifiedBalance - 4892450) / 20000) - (debtOptimized ? 24 : 0) + Math.floor((luxuryLifestyle - 2120) / 80));

  // Projected Date format helper function starting from June 2026
  const getProjectedDateStr = (monthsFromNow: number) => {
    const d = new Date(2026, 5, 20); // Simulated baseline Jun 20, 2026
    d.setMonth(d.getMonth() + monthsFromNow);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    if (monthsFromNow < 120) {
      return `${months[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
    } else {
      return `${d.getFullYear()}`;
    }
  };

  const timelineMilestones = [
    { name: 'Home Purchase', date: getProjectedDateStr(homeMonths), val: '$6.0M Target', color: 'text-[#00D4B4]', bg: 'bg-[#00D4B4]/10' },
    { name: 'Education Fund', date: getProjectedDateStr(collegeMonths), val: '$1.5M Target', color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { name: 'Financial Independence', date: getProjectedDateStr(fiMonths), val: '$12.0M Target', color: 'text-sky-400', bg: 'bg-sky-400/10' },
    { name: 'Legacy Goal', date: getProjectedDateStr(legacyMonths), val: '$50.0M Target', color: 'text-rose-400', bg: 'bg-rose-400/10' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <div className="space-y-4 flex-grow flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2 py-0.5 rounded">
              GOALS AND OBJECTIVES PORTAL
            </span>
            <button 
              onClick={() => onSetScreen(15)} // Go to create goal screen
              className="text-[#00D4B4] hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer font-bold font-sans"
            >
              <PlusCircle className="w-4 h-4 text-[#00D4B4]" /> NEW GOAL
            </button>
          </div>
          <h2 className="text-xl font-black text-white">Your Financial Goals</h2>
          <p className="text-[10px] text-slate-400">
            Realize targets via systematic wealth alignment calculators.
          </p>
        </div>

        {/* PREDICTIVE LIFE ADVANCEMENT COUNTER (Priority 7 - What Happens Next?) */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4] animate-pulse shrink-0" />
              <span className="text-[8px] font-mono font-black tracking-widest text-slate-300 uppercase">
                🔮 DYNAMIC TRAJECTORY CORRELATIONS (V5.4)
              </span>
            </div>
            <span className="text-[7.5px] font-mono text-[#00D4B4] font-black uppercase">
              WHAT HAPPENS NEXT?
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[8.5px] font-mono text-center">
            <div className="p-2 bg-rose-950/20 border border-rose-900/30 rounded-xl flex flex-col justify-between h-14">
              <span className="text-[6.5px] text-slate-500 uppercase block font-bold leading-none">IF RESTAURANT DRIFT CONTINUES</span>
              <span className="text-rose-450 text-rose-400 font-extrabold block mt-1">Goal Delayed 2m</span>
            </div>
            <div className="p-2 bg-[#00D4B4]/10 border border-[#00C9A7]/25 rounded-xl flex flex-col justify-between h-14">
              <span className="text-[6.5px] text-[#00D4B4] uppercase block font-black leading-none">IF REFINANCE DEPLOYED</span>
              <span className="text-[#00D4B4] font-black block mt-1">Goal Saved 5m</span>
            </div>
            <div className="p-2 bg-amber-955/20 border border-amber-900/30 rounded-xl flex flex-col justify-between h-14">
              <span className="text-[6.5px] text-slate-500 uppercase block font-bold leading-none">IF OPTIMIZATIONS DEFERRED</span>
              <span className="text-amber-400 font-extrabold block mt-1">Lose $4,100/yr</span>
            </div>
          </div>
        </div>

        {/* Life Timeline Panel (Priority 1) */}
        <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#00D4B4]" />
              <span className="text-[10px] font-black tracking-wider uppercase font-mono text-slate-200">
                MOMENTUM LIFE TIMELINE
              </span>
            </div>
            <span className="text-[8px] font-mono bg-[#00D4B4]/10 text-[#00D4B4] px-1.5 py-0.5 rounded border border-[#00D4B4]/15 uppercase font-bold">
              Calibrated Live
            </span>
          </div>

          {/* Dynamic interactive vertical visual roadmap */}
          <div className="relative pl-4 space-y-3 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
            {timelineMilestones.map((ms, index) => (
              <div key={index} className="relative group text-left">
                {/* Node Dot circle */}
                <span className={`absolute -left-[14px] top-1.5 w-1.5 h-1.5 rounded-full ring-4 ring-[#0A0D14] bg-slate-800 group-hover:bg-[#00D4B4] transition-colors`} />
                <div className="flex justify-between items-baseline">
                  <div>
                    <h4 className="text-[10.5px] font-black text-slate-200 group-hover:text-[#00D4B4] transition-all">
                      {ms.name}
                    </h4>
                    <p className="text-[8px] text-slate-500 font-bold font-mono">{ms.val}</p>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-slate-800/80 bg-slate-950 block ${ms.color}`}>
                    {ms.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Translation/Explanation Block (Priority 5) */}
          <div className="pt-2 border-t border-slate-950 text-[9px] text-slate-450 text-slate-450 leading-relaxed text-left space-y-1">
            <div className="text-slate-400 font-mono text-[8.5px] uppercase flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-[#00D4B4]" /> Trajectory Translation
            </div>
            <p className="text-slate-400">
              <strong className="text-[#00D4B4] font-semibold">Trajectory</strong> represents the timeline projection of your multi-generational targets. It calculates the flight-path from your total <strong className="text-[#00D4B4] font-semibold">Capital Mass</strong> (${(verifiedBalance/1000000).toFixed(2)}M) subtracted by active <strong className="text-rose-450 text-rose-400">Financial Drag</strong> and amplified by <strong className="text-[#00D4B4] font-semibold">Velocity</strong>.
            </p>
            <p className="text-slate-500 text-[8.5px]">
              👉 <em>Action:</em> Canceling luxury expenses or routing Plaid balances dynamically shifts college and retirement targets up to 18 months earlier in real-time.
            </p>
          </div>
        </div>

        {/* Scrollable Goals List */}
        <div className="flex-grow overflow-y-auto pr-1 space-y-3 mt-1 hide-scrollbar">
          {goals.map(goal => {
            const pct = Math.min(100, Math.floor((goal.currentAmount / goal.targetAmount) * 100));
            return (
              <div
                key={goal.id}
                onClick={() => {
                  onSelectGoal(goal.id);
                  onSetScreen(14); // Screen 14: Goal Details (e.g., Alpine Home)
                }}
                className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl cursor-pointer hover:bg-slate-900 hover:border-slate-700 transition-all flex flex-col justify-between space-y-2 group shadow-sm text-left"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] font-black text-slate-400 font-mono tracking-wider bg-slate-950 px-2 py-0.5 rounded uppercase border border-slate-800">
                      {goal.category}
                    </span>
                    <h3 className="text-xs font-bold text-slate-100 group-hover:text-[#00D4B4] transition-all flex items-center gap-1.5 mt-1.5">
                      {goal.name}
                    </h3>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                </div>

                {/* Progress metrics */}
                <div className="space-y-1 pt-1 font-mono text-[10px]">
                  <div className="flex justify-between items-baseline text-slate-405 text-slate-400">
                    <span>${(goal.currentAmount / 1000000).toFixed(1)}M accumulated</span>
                    <span className="text-[#00D4B4] font-bold">{pct}%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#00D4B4] to-[#10B981] rounded-full" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[8.5px] text-slate-500 font-mono pt-1">
                  <span>TARGET: ${(goal.targetAmount / 1000000).toFixed(1)}M</span>
                  <span>{goal.timelineMonths} MONTHS REMAINING</span>
                </div>
              </div>
            );
          })}

          {/* S-Projected Trajectory Forecast Bar Chart Representation */}
          <div className="p-3.5 bg-slate-950 border border-slate-900 rounded-2xl space-y-3">
            <span className="text-[8px] text-slate-500 font-bold tracking-wider font-mono uppercase block text-center">
              MONTE CARLO PROMPT TRAJECTORY ESTIMATOR
            </span>
            
            <div className="flex justify-around items-end h-20 px-2 pt-1 font-mono text-[8px] text-slate-500 text-center">
              <div className="flex flex-col items-center gap-1">
                <div className="w-4 h-10 bg-slate-800 rounded-t-sm"></div>
                <span>M1</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-4 h-12 bg-slate-800 rounded-t-sm"></div>
                <span>M6</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-4 h-16 bg-[#00D4B4]/60 rounded-t-sm"></div>
                <span>M12</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-4 h-20 bg-gradient-to-t from-emerald-500 to-[#00D4B4] rounded-t-sm animate-pulse"></div>
                <span className="text-[#00D4B4]">M18</span>
              </div>
            </div>
            <p className="text-[9px] text-[#00D4B4] font-mono uppercase text-center font-bold tracking-wide">
              Estimated 12.8% yield lift projected at Month 18 countdown.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
