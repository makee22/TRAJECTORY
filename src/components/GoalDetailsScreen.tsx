import React from 'react';
import { Home, Zap, ChevronRight, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface GoalDetailsScreenProps {
  adjustedTimelineMonths: number;
  selectedMilestones: string[];
  activeRecommendations: { id: string; name: string; impact: string; done: boolean }[];
  toggleRecommendation: (id: string) => void;
  onExecuteSimulation: () => void;
  onSetScreen: (screenId: number) => void;
}

export default function GoalDetailsScreen({
  adjustedTimelineMonths,
  selectedMilestones,
  activeRecommendations,
  toggleRecommendation,
  onExecuteSimulation,
  onSetScreen
}: GoalDetailsScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      {/* Target Progress Section */}
      <div className="p-4 space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Vector Milestone
            </span>
            {selectedMilestones.includes('Buy of Home') ? (
              <span className="text-[9px] font-black text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded uppercase font-mono">Active Target</span>
            ) : (
              <span className="text-[9px] font-black text-slate-400 bg-slate-800 px-2 py-0.5 rounded uppercase font-mono">Hold</span>
            )}
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Home className="w-5 h-5 text-[#00D4B4]" /> Home Purchase
          </h2>
          <p className="text-[10px] text-slate-400">
            Real Estate acquisition target with optimal multi-scenario calculations.
          </p>
        </div>

        {/* Amount Progress Card */}
        <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl relative overflow-hidden shadow-lg">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono">Accumulated Matrix</span>
            <span className="text-[10px] text-[#00D4B4] font-bold font-mono">40.5%</span>
          </div>
          <div className="text-2xl font-mono font-bold text-white tracking-tight">
            $1,420,000 <span className="text-[11px] text-slate-500 font-sans font-medium">/ $3,500,000</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#00D4B4] to-blue-500 rounded-full" style={{ width: '40.5%' }}></div>
          </div>
        </div>

        {/* Vector Trajectory Graph */}
        <div className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[8px] font-bold text-slate-400 tracking-wider uppercase font-mono">S-Curve Projection</span>
            <span className="text-[8px] font-bold text-[#00D4B4] font-mono">Optimal Velocity</span>
          </div>
          <div className="h-16 relative">
            <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
              <path d="M0,38 Q25,36 50,22 T100,2" fill="none" stroke="rgba(0, 212, 180, 0.2)" strokeWidth="4" strokeLinecap="round" />
              <path d="M0,38 Q25,36 50,22 T100,2" fill="none" stroke="#00D4B4" strokeWidth="2" strokeLinecap="round" />
              <circle cx="100" cy="2" r="2.5" fill="#00D4B4" />
            </svg>
          </div>
        </div>

        {/* Grid Stats */}
        <div className="grid grid-cols-2 gap-2">
          {/* Timeline */}
          <div className="p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl flex flex-col justify-between">
            <span className="text-[8px] text-slate-400 uppercase font-mono font-bold tracking-wider">Acquisition Countdown</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-mono font-bold text-white">{adjustedTimelineMonths}</span>
              <span className="text-[10px] text-slate-400">Months</span>
            </div>
            <span className="text-[8px] text-[#00D4B4] font-mono tracking-tight mt-1 bg-[#00D4B4]/10 rounded px-1.5 py-0.5 w-fit">
              EST. JULY 2027
            </span>
          </div>

          {/* Velocity Rate */}
          <div className="p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl flex flex-col justify-between">
            <span className="text-[8px] text-slate-400 uppercase font-mono font-bold tracking-wider">Index Speed</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-mono font-bold text-orange-400">High</span>
            </div>
            <span className="text-[8px] text-slate-400 font-mono tracking-tight mt-1">
              $15,400 / month auto-rate
            </span>
          </div>
        </div>

        {/* WHAT HAPPENS NEXT (Priority 7 Tracker) */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono font-black tracking-widest text-[#00D4B4] uppercase block">
              🔮 FORECAST COUPLINGS • WHAT HAPPENS NEXT?
            </span>
            <span className="text-[7px] font-mono bg-[#00D4B4]/10 text-[#00D4B4] px-1 py-0.25 rounded border border-[#00D4B4]/15">
              Simulated Realtime
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono text-center">
            <div className="p-1.5 bg-rose-950/20 border border-rose-900/35 rounded-xl flex flex-col justify-between min-h-[48px]">
              <span className="text-[6px] text-slate-500 uppercase block font-bold leading-none">IF SPENDING DRIFTS</span>
              <span className="text-rose-450 text-rose-400 font-black block mt-1">Goal Delayed 2m</span>
            </div>
            <div className="p-1.5 bg-[#00D4B4]/10 border border-[#00D4B4]/25 rounded-xl flex flex-col justify-between min-h-[48px]">
              <span className="text-[6px] text-[#00D4B4] uppercase block font-black leading-none">IF MOVE RESOLVED</span>
              <span className="text-[#00D4B4] font-black block mt-1">Goal Saved 5m</span>
            </div>
            <div className="p-1.5 bg-amber-955/20 border border-amber-900/30 rounded-xl flex flex-col justify-between min-h-[48px]">
              <span className="text-[6px] text-slate-500 uppercase block font-bold leading-none">IF DEBT UNACTIONED</span>
              <span className="text-amber-405 text-amber-400 font-black block mt-1">Lose $4,100/yr</span>
            </div>
          </div>
        </div>

        {/* Active Recommendations Toggles */}
        <div className="space-y-2">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Active Recommendations</span>
          <div className="space-y-1.5 text-xs">
            {activeRecommendations.map((rec) => (
              <button
                key={rec.id}
                onClick={() => toggleRecommendation(rec.id)}
                className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                  rec.done
                    ? 'border-emerald-500/30 bg-emerald-950/10 hover:bg-emerald-950/15 text-emerald-300'
                    : 'border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="font-bold tracking-tight">{rec.name}</p>
                  <p className="text-[9px] text-slate-400 font-mono">{rec.impact}</p>
                </div>
                {rec.done ? (
                  <CheckCircle className="w-4 h-4 text-[#00D4B4]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Alpine Cabin Banner */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 relative h-28 shadow-xl mt-1">
          <img
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=350&q=80"
            alt="Alpine cabin retreat background representation"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
          <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-end">
            <div>
              <span className="bg-orange-500 text-[8px] font-bold px-1.5 py-0.5 rounded-sm tracking-widest uppercase font-mono block w-fit mb-0.5 text-white">
                ALPS SPEC
              </span>
              <h4 className="text-xs font-bold tracking-tight text-white">Alpine Cabin Escape</h4>
              <p className="text-[9px] text-slate-400 font-mono">$65,000 threshold target option</p>
            </div>
            <button
              onClick={() => onSetScreen(8)}
              className="text-[9px] font-bold bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 px-2 py-1 rounded transition-colors uppercase cursor-pointer"
            >
              Simulate
            </button>
          </div>
        </div>
      </div>

      {/* Footer Simulation Trigger */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900 mt-auto">
        <button
          onClick={onExecuteSimulation}
          className="w-full bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 text-center flex items-center justify-center gap-1.5"
        >
          <Zap className="w-4 h-4 text-slate-950 animate-pulse" /> Run Monte Carlo Analysis
        </button>
      </div>
    </div>
  );
}
