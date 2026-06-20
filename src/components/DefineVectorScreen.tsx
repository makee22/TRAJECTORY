import React, { useState } from 'react';
import { Target, Check, ChevronRight, Sparkles, Plus, Trash2 } from 'lucide-react';

interface DefineVectorScreenProps {
  selectedMilestones: string[];
  toggleMilestone: (name: string) => void;
  onSetScreen: (screenId: number) => void;
}

const MILESTONE_DEFS = [
  { name: 'Retire Early', desc: 'Secure terminal independence & maximum multi-generational buffers.', tag: 'STABILITY', icon: 'shield_with_heart' },
  { name: 'Buy of Home', desc: 'Acquire major real estate tokens via optimal capital structuring.', tag: 'EQUITY', icon: 'home' },
  { name: 'Education', desc: 'Establish trust accounts & structural support for future descendants.', tag: 'GROWTH', icon: 'graduation-cap' },
  { name: 'Wealth Building', desc: 'Aggressive alpha allocation in private equity / seed projects.', tag: 'ALPHA', icon: 'trending-up' },
  { name: 'Philanthropy', desc: 'Establish charitable structures to deploy capital where it matters.', tag: 'IMPACT', icon: 'heart' },
  { name: 'Luxury Assets', desc: 'Acquisition of yachts, collectibles, or exotic lifestyle portfolios.', tag: 'LIFESTYLE', icon: 'compass' }
];

export default function DefineVectorScreen({
  selectedMilestones,
  toggleMilestone,
  onSetScreen
}: DefineVectorScreenProps) {
  const [customMilestones, setCustomMilestones] = useState<string[]>([]);
  const [newMilestoneText, setNewMilestoneText] = useState('');

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneText.trim()) return;
    const name = newMilestoneText.trim();
    if (!selectedMilestones.includes(name)) {
      toggleMilestone(name);
    }
    setCustomMilestones(prev => [...prev, name]);
    setNewMilestoneText('');
  };

  const handleRemoveCustom = (name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedMilestones.includes(name)) {
      toggleMilestone(name);
    }
    setCustomMilestones(prev => prev.filter(m => m !== name));
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Vector Definition
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4] animate-pulse"></span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            <Target className="w-5 h-5 text-[#00D4B4]" /> Define your vector.
          </h2>
          <p className="text-[10px] text-slate-400">
            Select milestones to synthesize custom allocation matrices dynamically.
          </p>
        </div>

        {/* Milestone Selector Grid */}
        <div className="space-y-2">
          {MILESTONE_DEFS.map((item, id) => {
            const isChecked = selectedMilestones.includes(item.name);
            return (
              <button
                key={id}
                onClick={() => toggleMilestone(item.name)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-3 items-start relative ${
                  isChecked 
                    ? 'border-[#00D4B4] bg-[#00D4B4]/5 shadow-md shadow-[#00D4B4]/5' 
                    : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  isChecked ? 'bg-[#00D4B4] text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                }`}>
                  <span className="text-xs font-mono font-bold">{id !== undefined ? item.tag[0] : ''}</span>
                </div>
                
                <div className="flex-1 min-w-0 space-y-0.5 pr-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold leading-tight">{item.name}</span>
                    <span className="text-[8px] font-bold text-slate-500 font-mono tracking-wider">{item.tag}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                    {item.desc}
                  </p>
                </div>

                <div className="shrink-0 flex items-center justify-center self-center h-full">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                    isChecked ? 'bg-[#00D4B4] border-[#00D4B4] text-slate-950' : 'border-slate-700 bg-slate-950'
                  }`}>
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
              </button>
            );
          })}

          {/* Render User Custom Milestones */}
          {customMilestones.map((name, idx) => {
            const isChecked = selectedMilestones.includes(name);
            return (
              <div
                key={`custom-${idx}`}
                onClick={() => toggleMilestone(name)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-3 items-start relative ${
                  isChecked 
                    ? 'border-indigo-400 bg-indigo-500/5 shadow-md shadow-indigo-500/5' 
                    : 'border-slate-800 bg-slate-900/40'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  isChecked ? 'bg-indigo-500 text-white font-bold' : 'bg-slate-800 text-slate-400'
                }`}>
                  <Sparkles className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold leading-tight truncate">{name}</span>
                    <span className="text-[8px] font-bold text-indigo-400 font-mono tracking-wider">CUSTOM</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    User defined portfolio goal initialized dynamically.
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2 self-center">
                  <button
                    onClick={(e) => handleRemoveCustom(name, e)}
                    className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                    isChecked ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-700 bg-slate-950'
                  }`}>
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Form to add Customized Milestones */}
        <form onSubmit={handleAddCustom} className="p-3 bg-slate-900/50 border border-slate-800/80 rounded-2xl mt-4 space-y-2">
          <label className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">
            Add Custom Vector Target
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="e.g. Purchase Startup Options"
              value={newMilestoneText}
              onChange={(e) => setNewMilestoneText(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#00D4B4] placeholder-slate-600 text-white"
            />
            <button
              type="submit"
              className="px-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl flex items-center justify-center text-white cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>

      {/* Continue */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900">
        <button
          onClick={() => onSetScreen(5)} // Redirect to financial snapshot
          className="w-full bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg hover:scale-[1.01] active:scale-95 text-center flex items-center justify-center gap-1"
        >
          CONTINUE TO VECTOR <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
