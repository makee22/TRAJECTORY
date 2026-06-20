import React from 'react';
import { Sliders, RefreshCw, Star, Play, CheckCircle2, AlertCircle, Timer, ShieldAlert, ChevronRight } from 'lucide-react';
import { SIMULATORS, EVALUATIONS } from '../data';

interface DecisionHubOverviewScreenProps {
  onSelectSimulator: (id: string) => void;
  onSetScreen: (id: number) => void;
}

export default function DecisionHubOverviewScreen({
  onSelectSimulator,
  onSetScreen
}: DecisionHubOverviewScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <div className="space-y-4 flex-grow flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded block w-fit">
            DECISION ENGINE COCKPIT
          </span>
          <h2 className="text-xl font-black text-white">High-Velocity Decisions</h2>
          <p className="text-[10px] text-slate-400">
            Real Estate: London Portfolio (Active simulation)
          </p>
        </div>

        {/* London Active Simulation Card */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 relative overflow-hidden shadow-lg">
          <div className="absolute right-0 top-0 bg-orange-500 text-white text-[8px] font-black font-mono px-2 py-0.5 uppercase tracking-wider rounded-bl">
            ACTIVE RUN
          </div>
          <span className="text-[8px] text-[#00D4B4] font-mono font-bold block uppercase mt-1">London Commercial Asset Buy</span>
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1">
            Real Estate London • £8,400,000
          </h3>
          <p className="text-[10px] text-slate-400 leading-normal">
            Modeling mortgage leverage, tax implications, and geographic yield forecasts for property ventures.
          </p>
          <div className="flex gap-2 justify-between items-center bg-slate-950/80 p-2 rounded-xl mt-1.5 border border-slate-900">
            <span className="text-[9px] text-[#00D4B4] font-mono font-bold uppercase shrink-0">Current Run Result:</span>
            <span className="text-[11px] font-mono font-bold text-slate-200">94% Trajectory Index</span>
          </div>
        </div>

        {/* Simulators List */}
        <div className="space-y-2 flex-grow overflow-y-auto pr-1 mt-2 hide-scrollbar">
          <span className="text-[9px] font-bold text-slate-500 font-mono tracking-wider uppercase block">SIMULATOR DIRECTORY</span>
          
          <div className="space-y-1.5 text-xs">
            {SIMULATORS.map(sim => (
              <button
                key={sim.id}
                onClick={() => {
                  onSelectSimulator(sim.id);
                  onSetScreen(8); // Open simulation detail view screen
                }}
                className="w-full p-3 rounded-2xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-left flex items-center justify-between transition-all group"
              >
                <div className="space-y-1 flex-1 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold tracking-tight text-xs">{sim.name}</span>
                    <span className={`text-[8px] font-black font-mono rounded px-1.5 py-0.2 select-none uppercase ${
                      sim.complexity === 'High' 
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                        : sim.complexity === 'Medium'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-[#00D4B4]/10 text-emerald-400 border border-[#00D4B4]/20'
                    }`}>
                      {sim.complexity}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal line-clamp-1">{sim.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>

          {/* Evaluations Section */}
          <div className="space-y-2 pt-2">
            <span className="text-[9px] font-bold text-slate-500 font-mono tracking-wider uppercase block">RECENT EVALUATIONS</span>
            <div className="space-y-1.5">
              {EVALUATIONS.map(evalu => (
                <div 
                  key={evalu.id}
                  className="p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl flex justify-between items-center text-xs"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-200 tracking-tight">{evalu.name}</p>
                    <div className="flex items-center gap-1 text-[9px] text-slate-500 font-mono text-slate-400 uppercase">
                      {evalu.statusType === 'success' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                      {evalu.statusType === 'warning' && <AlertCircle className="w-3 h-3 text-orange-400 animate-pulse" />}
                      {evalu.statusType === 'info' && <Timer className="w-3 h-3 text-sky-400" />}
                      {evalu.statusText}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold text-slate-200 text-xs">{evalu.primaryValue}</p>
                    <p className="text-[9px] text-[#00D4B4] font-mono">{evalu.subValue}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
