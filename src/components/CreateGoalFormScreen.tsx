import React, { useState } from 'react';
import { Target, Landmark, Sliders, Play, CheckCircle2, DollarSign, Sparkles } from 'lucide-react';
import { Goal } from '../types';

interface CreateGoalFormScreenProps {
  onSaveGoal: (goal: {
    name: string;
    category: 'REAL ESTATE' | 'VENTURE' | 'LIFESTYLE' | 'PORTFOLIO';
    targetAmount: number;
    monthlyContribution: number;
    timelineMonths: number;
  }) => void;
}

export default function CreateGoalFormScreen({ onSaveGoal }: CreateGoalFormScreenProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'REAL ESTATE' | 'VENTURE' | 'LIFESTYLE' | 'PORTFOLIO'>('REAL ESTATE');
  const [targetAmount, setTargetAmount] = useState(1500000);
  const [monthlyContribution, setMonthlyContribution] = useState(12500);
  const [timelineMonths, setTimelineMonths] = useState(36);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter a valid descriptive objective name.");
      return;
    }
    onSaveGoal({
      name,
      category,
      targetAmount,
      monthlyContribution,
      timelineMonths
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <form onSubmit={handleSubmit} className="space-y-4 flex-grow flex flex-col overflow-hidden text-left">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded block w-fit">
            GOAL COMPOSITION NODE
          </span>
          <h2 className="text-xl font-black text-white">NEW GOAL</h2>
          <p className="text-[10px] text-slate-400">
            What are we building? Composition model triggers.
          </p>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-grow overflow-y-auto space-y-4 pr-1 mt-2 hide-scrollbar">
          
          {/* Goal Name */}
          <div className="space-y-1.5">
            <label className="text-[9.5px] font-bold text-slate-400 font-mono uppercase tracking-wider block">
              Objective Identifier Name
            </label>
            <input 
              type="text" 
              placeholder="e.g. Alpine Cabin Escape"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950/85 border border-slate-900 focus:border-[#00D4B4]/50 focus:outline-none rounded-xl py-3 px-3 text-xs text-white"
            />
          </div>

          {/* Goal Category Selector grids */}
          <div className="space-y-1.5">
            <label className="text-[9.5px] font-bold text-slate-400 font-mono uppercase tracking-wider block">
              Asset Class Allocation Type
            </label>
            <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
              {(['REAL ESTATE', 'VENTURE', 'LIFESTYLE', 'PORTFOLIO'] as const).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-3.5 px-2.5 rounded-xl border font-bold text-[9.5px] uppercase text-center cursor-pointer transition-all ${
                    category === cat
                      ? 'bg-[#00D4B4]/10 border-[#00D4B4] text-[#00D4B4] font-black shadow-inner shadow-[#00D4B4]/5'
                      : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders Target Amount */}
          <div className="space-y-1.5 bg-slate-950 p-3.5 border border-slate-900 rounded-2xl relative">
            <div className="flex justify-between items-baseline">
              <span className="text-[9px] text-slate-500 font-bold font-mono uppercase">TARGET CAPTURE AMOUNT</span>
              <span className="text-xs font-mono font-black text-[#00D4B4]">
                ${(targetAmount / 1000000).toFixed(2)}M
              </span>
            </div>
            <input 
              type="range" 
              min={100000}
              max={15000000}
              step={100000}
              value={targetAmount}
              onChange={(e) => setTargetAmount(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4B4]"
            />
          </div>

          {/* Sliders Monthly Contributions */}
          <div className="space-y-1.5 bg-slate-950 p-3.5 border border-slate-900 rounded-2xl relative">
            <div className="flex justify-between items-baseline">
              <span className="text-[9px] text-slate-500 font-bold font-mono uppercase">MONTHLY ALLOCATION VALUE</span>
              <span className="text-xs font-mono font-black text-[#00D4B4]">
                ${monthlyContribution.toLocaleString()}/mo
              </span>
            </div>
            <input 
              type="range" 
              min={500}
              max={100000}
              step={500}
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4B4]"
            />
          </div>

        </div>

        {/* Primary Form Save Button */}
        <div className="pt-3 pb-2 mt-auto">
          <button
            type="submit"
            className="w-full py-4 bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg active:scale-95 transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-950" /> Save Goal Vector
          </button>
        </div>
      </form>
    </div>
  );
}
