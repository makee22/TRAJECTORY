import React from 'react';
import { Compass, TrendingUp, Cpu, ChevronRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-5 justify-between select-none font-sans">
      <div className="space-y-6 mt-4">
        {/* Logo and Badge */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#00D4B4]/10 border border-[#00D4B4]/30 flex items-center justify-center">
            <Compass className="w-4 h-4 text-[#00D4B4] animate-spin-slow" />
          </div>
          <div>
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono block leading-none">TRAJECTORY</span>
            <span className="text-[8px] text-slate-500 font-mono">FINANCIAL CORE</span>
          </div>
        </div>

        {/* Title & Sub */}
        <div className="space-y-3">
          <h1 className="text-2xl font-black tracking-tight leading-tight text-white">
            See where your financial life is heading — <span className="text-[#00D4B4] underline decoration-[#00D4B4]/30">and get there sooner.</span>
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Trajectory helps you discover opportunities, predict outcomes, and accelerate your most important financial goals.
          </p>
        </div>

        {/* High-Fidelity Mini Graph Representation */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-3 relative overflow-hidden">
          <div className="flex justify-between items-center">
            <span className="text-[8px] text-slate-500 font-bold tracking-wider font-mono uppercase">LIFETIME GROWTH ACCELERATION</span>
            <span className="text-emerald-400 font-bold text-[10px] font-mono flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +18.4% Avg
            </span>
          </div>

          <div className="h-16 relative flex items-end">
            {/* Sparkline glow */}
            <svg className="w-full h-12 overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="mintGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D4B4" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#00D4B4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,32 C25,32 45,12 70,20 C85,24 92,10 100,8 L100,40 L0,40 Z" fill="url(#mintGrad)" />
              <path d="M0,32 C25,32 45,12 70,20 C85,24 92,10 100,8" fill="none" stroke="#00D4B4" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="100" cy="8" r="3.5" fill="#00D4B4" className="animate-ping" style={{ transformOrigin: '100px 8px' }} />
              <circle cx="100" cy="8" r="2.5" fill="#00D4B4" />
            </svg>
          </div>

          <div className="flex justify-between text-[8px] text-slate-500 font-mono">
            <span>START CONTEXT</span>
            <span>FUTURE FORECAST</span>
          </div>
        </div>

        {/* System parameters checklist */}
        <div className="space-y-2">
          <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-900/40 flex items-center gap-3">
            <div className="p-1 rounded-md bg-emerald-500/10 text-[#00D4B4]">
              <Check className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-200">FINANCIAL FORECAST ENGINE ACTIVE</p>
              <p className="text-[9px] text-slate-500 font-mono">98.4% System compatibility rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Button footer */}
      <div className="space-y-3 pb-4">
        <button
          onClick={onStart}
          className="w-full py-4 bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-1.5 shadow-lg shadow-[#00D4B4]/10 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
        >
          Start Journey <ChevronRight className="w-4 h-4 text-slate-950" />
        </button>

        <p className="text-[8px] text-slate-500 text-center font-mono uppercase tracking-wider">
          SECURE ENCRYPTED PIPELINE • TRAJECTORY SYSTEM
        </p>
      </div>
    </div>
  );
}
