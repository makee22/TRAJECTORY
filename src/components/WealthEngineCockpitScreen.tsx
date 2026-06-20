import React from 'react';
import { Sliders, RefreshCw, Star, Info, Play, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

interface WealthEngineCockpitScreenProps {
  luxuryLifestyle: number;
  operatingExpenses: number;
  verifiedBalance: number;
  onSetScreen: (id: number) => void;
}

export default function WealthEngineCockpitScreen({
  luxuryLifestyle,
  operatingExpenses,
  verifiedBalance,
  onSetScreen
}: WealthEngineCockpitScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded block w-fit">
            TRAJECTORY ENGINE CORE
          </span>
          <h2 className="text-xl font-black text-white">Trajectory Engine</h2>
          <p className="text-[10px] text-slate-400">
            Optimize your path. Integrated calculation model.
          </p>
        </div>

        {/* Centerpiece gauge circle */}
        <div className="flex flex-col items-center justify-center py-2">
          <div className="w-32 h-32 rounded-full border border-slate-900 bg-slate-950 flex flex-col items-center justify-center relative">
            <div className="absolute inset-[3px] rounded-full border-t border-[#00D4B4] animate-spin-slow"></div>
            
            <span className="text-[8px] text-[#00D4B4] font-mono tracking-widest uppercase">TRAJECTORY INDEX</span>
            <span className="text-2xl font-black text-[#00D4B4] font-mono mt-0.5">+4.2x</span>
            <span className="text-[8px] text-slate-500 font-mono tracking-widest uppercase mt-0.5">VELOCITY</span>
          </div>
        </div>

        {/* Plain-Language Real-World Translation Callout (Priority 5) */}
        <div className="p-3 bg-slate-900/35 border border-slate-800 rounded-xl space-y-1.5 text-left">
          <div className="flex items-center gap-1.5 text-sky-405 text-[#00D4B4] font-mono text-[8px] uppercase font-bold tracking-wider">
            <Info className="w-3.5 h-3.5 text-[#00D4B4]" /> Human Translation Layer
          </div>
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5 text-[8px] leading-relaxed text-slate-400">
            <div>
              <strong className="text-slate-200 block font-sans">💰 Capital Mass</strong>
              Your total underlying net wealth volume (${(verifiedBalance/1000000).toFixed(2)}M active holdings).
            </div>
            <div>
              <strong className="text-slate-200 block font-sans">⚡ Velocity</strong>
              The annual compound leverage rate (+4.2x) boosting structural asset expansion.
            </div>
            <div>
              <strong className="text-slate-200 block font-sans">🚀 Trajectory</strong>
              Calculated real calendar dates mapping when goals are realized.
            </div>
            <div>
              <strong className="text-slate-200 block font-sans">🛑 Financial Drag</strong>
              Recurring high APR liabilities leaking valuable cash flow.
            </div>
          </div>
          <div className="text-[7.5px] text-slate-500 font-mono pt-1 border-t border-slate-950/40 uppercase tracking-wider">
            💡 Recommended Action: Minimizing Financial Drag accelerates your core Trajectory dates.
          </div>
        </div>

        {/* Grid indicators stats block */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between">
            <span className="text-[8px] text-slate-500 font-mono uppercase">Capital Efficiency</span>
            <span className="text-lg font-mono font-black text-[#00D4B4] mt-1">84%</span>
          </div>

          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between">
            <span className="text-[8px] text-slate-500 font-mono uppercase">Asset Leverage Rate</span>
            <span className="text-lg font-mono font-black text-slate-200 mt-1">4.20x</span>
          </div>

          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between">
            <span className="text-[8px] text-slate-500 font-mono uppercase">Inflow Channels</span>
            <span className="text-lg font-mono font-black text-[#00D4B4] mt-1">$55,300/mo</span>
          </div>

          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between">
            <span className="text-[8px] text-slate-500 font-mono uppercase">Outflow Drag</span>
            <span className="text-lg font-mono font-black text-rose-400 mt-1">
              ${(luxuryLifestyle + operatingExpenses + 4200).toLocaleString()}/mo
            </span>
          </div>
        </div>

        {/* Highlight total capital mass */}
        <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl flex justify-between items-center mt-2">
          <div className="space-y-0.5">
            <span className="text-[8.5px] text-slate-500 font-mono block">DYNAMIC VERIFIED CAPITAL MASS</span>
            <p className="text-md font-mono font-black text-white">${verifiedBalance.toLocaleString()}</p>
          </div>
          <button 
            onClick={() => onSetScreen(21)} // Go to Assets breakdown screen
            className="text-[9.5px] font-black bg-[#00D4B4] text-slate-950 px-3 py-1.5 rounded-lg uppercase cursor-pointer"
          >
            Breakdown
          </button>
        </div>

      </div>

      <div className="pt-2 pb-2">
        {/* Trajectory optimizer alerts block */}
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#00D4B4] animate-pulse shrink-0" />
          <p className="text-[10px] text-slate-300 font-sans leading-normal">
            <strong>Optimise Trajectory /</strong> All systems utilizing stable flows. Mass is on track for 12% velocity gain.
          </p>
        </div>
      </div>
    </div>
  );
}
