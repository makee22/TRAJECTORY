import React, { useEffect, useState } from 'react';
import { RefreshCw, Play, Shield, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface AnalyzingGaugeScreenProps {
  onComplete: () => void;
}

export default function AnalyzingGaugeScreen({ onComplete }: AnalyzingGaugeScreenProps) {
  const [progress, setProgress] = useState(0);
  const [rate, setRate] = useState(24);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 4) + 2;
      });
      setRate(Math.floor(Math.random() * 8) + 21);
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-5 justify-between select-none font-sans">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-[9px] font-bold text-slate-500 font-mono tracking-widest uppercase">
            CALIBRATION SYSTEM
          </span>
          <span className="text-xs text-[#00D4B4] font-mono font-bold animate-pulse">
            CALCULATING...
          </span>
        </div>
        <h2 className="text-xl font-black text-white">Synthesizing Forecast</h2>
        <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
          Trajectory is reading your accounts and syncing forecast variables to optimize your financial goals.
        </p>
      </div>

      {/* Futuristic High-Fidelity Dial Gauge Custom Canvas/HTML */}
      <div className="flex flex-col items-center justify-center my-6 relative">
        {/* Outer Glow Circle */}
        <div className="w-52 h-52 rounded-full border border-slate-900 flex items-center justify-center relative bg-radial from-slate-950 to-transparent">
          
          {/* Rotating scan ring */}
          <div 
            className="absolute inset-[4px] rounded-full border-[1.5px] border-transparent border-t-[#00D4B4] border-l-[#00D4B4]/20 animate-spin" 
            style={{ animationDuration: '3s' }}
          ></div>
          
          {/* Inner ring */}
          <div className="absolute inset-4 rounded-full border border-slate-800 flex flex-col items-center justify-center bg-slate-950/90 shadow-2xl">
            <span className="text-[10px] text-slate-500 font-bold tracking-widest font-mono uppercase mb-0.5">
              FORECAST
            </span>
            <span className="text-4xl font-black text-[#00D4B4] font-mono tracking-tight tabular-nums">
              84.7
            </span>
            <span className="text-[9px] text-[#00D4B4] font-bold tracking-widest font-mono uppercase mt-1 px-2 py-0.5 bg-[#00D4B4]/10 rounded border border-[#00D4B4]/20">
              ACCELERATING
            </span>
          </div>

          {/* Core Telemetry Gauge tick dots */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle 
              cx="104" 
              cy="104" 
              r="90" 
              fill="none" 
              stroke="rgba(15, 23, 42, 0.5)" 
              strokeWidth="6" 
            />
            <circle 
              cx="104" 
              cy="104" 
              r="90" 
              fill="none" 
              stroke="#00D4B4" 
              strokeWidth="4" 
              strokeDasharray="565" 
              strokeDashoffset={565 - (565 * progress) / 100} 
              strokeLinecap="round" 
              className="transition-all duration-150"
            />
          </svg>
        </div>

        {/* Sync Rate Info */}
        <div className="mt-6 text-center space-y-1">
          <p className="text-xs font-mono text-slate-400">
            Synthesizing absolute matrix <span className="text-white font-bold font-mono">[{progress}%]</span>
          </p>
          <p className="text-[9px] text-slate-500 font-mono">
            Evaluating calculations at <strong className="text-slate-300 font-bold font-mono">{rate}/s</strong>
          </p>
        </div>
      </div>

      {/* Tech diagnostics Footer block */}
      <div className="space-y-3 pb-4">
        <div className="p-3 bg-slate-900/40 border border-slate-800 rounded-xl flex items-center gap-2.5 justify-center">
          <Activity className="w-4 h-4 text-[#00D4B4] animate-pulse" />
          <p className="text-[10px] font-semibold text-slate-400 font-mono uppercase tracking-wide">
            PIPELINE STATUS: SHIELD SECURITY ENFORCED
          </p>
        </div>

        <button
          onClick={onComplete}
          className="w-full py-2 bg-slate-900 border border-slate-800 text-slate-400 font-mono text-[9px] uppercase tracking-widest rounded-xl hover:text-white"
        >
          Skip Verification Sequence
        </button>
      </div>
    </div>
  );
}
