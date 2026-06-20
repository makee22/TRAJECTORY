/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Goal } from '../types';

interface WizardProps {
  onBack: () => void;
  onComplete: (newGoal: Goal) => void;
}

export default function Wizard({ onBack, onComplete }: WizardProps) {
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>('');
  const [category, setCategory] = useState<'REAL ESTATE' | 'VENTURE' | 'LIFESTYLE' | 'PORTFOLIO'>('REAL ESTATE');
  const [targetAmount, setTargetAmount] = useState<number>(500000);
  const [months, setMonths] = useState<number>(36);
  const [contribution, setContribution] = useState<number>(12500);
  const [loading, setLoading] = useState<boolean>(false);

  const categoriesColorsAndIcons = {
    'REAL_ESTATE': { label: 'REAL ESTATE', icon: 'home' },
    'VENTURE': { label: 'VENTURE', icon: 'rocket_launch' },
    'LIFESTYLE': { label: 'LIFESTYLE', icon: 'directions_boat' },
    'PORTFOLIO': { label: 'PORTFOLIO', icon: 'monitoring' },
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        const calculatedDate = new Date();
        calculatedDate.setMonth(calculatedDate.getMonth() + months);
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const formattedDate = `${monthNames[calculatedDate.getMonth()]} ${calculatedDate.getFullYear()}`;

        const newGoal: Goal = {
          id: `goal-${Date.now()}`,
          name: name || 'Alpine Estate Fund',
          category,
          targetAmount,
          currentAmount: Math.round(targetAmount * 0.1), // 10% seeding
          timelineMonths: months,
          monthlyContribution: contribution,
          arrivalDate: formattedDate,
          priority: false,
          momentumScore: contribution > 15000 ? 'High Precision' : 'Optimal'
        };
        onComplete(newGoal);
        setLoading(false);
      }, 1200);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    } else {
      onBack();
    }
  };

  // Dynamic values based on parameters
  const targetReachedMonths = contribution > 0 ? Math.max(12, Math.round((targetAmount / contribution) * 0.75)) : 36;
  const projectDate = new Date();
  projectDate.setMonth(projectDate.getMonth() + targetReachedMonths);
  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const formattedProjectedDate = `${monthNames[projectDate.getMonth()]} ${projectDate.getFullYear()}`;

  return (
    <div className="max-w-xl mx-auto min-h-[80vh] flex flex-col justify-between py-6">
      {/* Step Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="font-sans text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            Step {step} of 3: {step === 1 ? 'Definition' : step === 2 ? 'Scope' : 'Velocity'}
          </span>
          <span className="font-mono text-[11px] font-semibold text-accent-mint font-mono-data">
            {step === 1 ? '33%' : step === 2 ? '66%' : '100%'}
          </span>
        </div>
        <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent-mint transition-all duration-500 ease-out" 
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Steps Content */}
      <div className="flex-grow">
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-sans text-3xl font-extrabold text-primary-dark tracking-tight">What are we building?</h2>
              <p className="text-slate-medium font-sans text-sm">Identify your destination. Precision is the first step to velocity.</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-6 shadow-sm border border-slate-200">
              <div className="space-y-2">
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Goal Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alpine Estate Fund"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary-dark font-sans font-medium focus:outline-none focus:border-accent-mint transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Category</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setCategory('REAL ESTATE')}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-left transition-all ${category === 'REAL ESTATE' ? 'border-[#00D4B4] bg-[#00D4B4]/5 text-[#00D4B4]' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">home</span>
                    <span className="text-[10px] font-bold tracking-wider">REAL ESTATE</span>
                  </button>
                  <button 
                    onClick={() => setCategory('VENTURE')}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-left transition-all ${category === 'VENTURE' ? 'border-[#00D4B4] bg-[#00D4B4]/5 text-[#00D4B4]' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
                    <span className="text-[10px] font-bold tracking-wider">VENTURE</span>
                  </button>
                  <button 
                    onClick={() => setCategory('LIFESTYLE')}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-left transition-all ${category === 'LIFESTYLE' ? 'border-[#00D4B4] bg-[#00D4B4]/5 text-[#00D4B4]' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">directions_boat</span>
                    <span className="text-[10px] font-bold tracking-wider">LIFESTYLE</span>
                  </button>
                  <button 
                    onClick={() => setCategory('PORTFOLIO')}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-left transition-all ${category === 'PORTFOLIO' ? 'border-[#00D4B4] bg-[#00D4B4]/5 text-[#00D4B4]' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">monitoring</span>
                    <span className="text-[10px] font-bold tracking-wider">PORTFOLIO</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h2 className="font-sans text-3xl font-extrabold text-primary-dark tracking-tight">Define the Scope</h2>
              <p className="text-slate-medium font-sans text-sm">Quantify the capital mass required for your financial momentum.</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-6 shadow-sm border border-slate-200">
              <div className="space-y-2">
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Target Capital</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-accent-mint font-mono font-bold">$</span>
                  <input 
                    type="number" 
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-3 text-primary-dark font-mono text-2xl font-semibold focus:outline-none focus:border-accent-mint transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Estimated Runway (Months)</label>
                <div className="flex gap-4 items-center">
                  <input 
                    type="range" 
                    min="6" 
                    max="120" 
                    step="6"
                    value={months}
                    onChange={(e) => setMonths(parseInt(e.target.value))}
                    className="flex-grow accent-accent-mint"
                  />
                  <span className="font-mono text-xl text-primary-dark font-bold min-w-[3.5rem] text-right">{months} Mo</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h2 className="font-sans text-3xl font-extrabold text-primary-dark tracking-tight">Trajectory Simulator</h2>
              <p className="text-slate-medium font-sans text-sm">Adjust your monthly engine contribution to preview target arrival acceleration.</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-8 shadow-sm border border-slate-200">
              <div className="text-center space-y-2 pt-2">
                <p className="text-[10px] font-extrabold text-[#475569] uppercase tracking-widest">PROJECTED COMPLETION</p>
                <h3 className="text-4xl font-extrabold tracking-tight font-mono text-[#0F172A]">
                  {formattedProjectedDate}
                </h3>
                <p className="text-[#00D4B4] font-bold text-sm">
                  {(targetReachedMonths / 12).toFixed(1)} years from now
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Monthly Allocation ($)</label>
                  <span className="font-mono text-xl text-primary-dark font-bold" id="contribution-display">
                    ${contribution.toLocaleString()}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="100000" 
                  step="500"
                  value={contribution}
                  onChange={(e) => setContribution(parseInt(e.target.value))}
                  className="w-full accent-accent-mint h-2 rounded-lg bg-slate-100"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>$500</span>
                  <span>$100K / mo</span>
                </div>
              </div>

              <div className="bg-[#00D4B4]/5 rounded-xl p-4 border border-[#00D4B4]/10 flex items-center gap-4">
                <div className="p-2.5 bg-[#00D4B4]/10 rounded-full text-[#00D4B4] shrink-0">
                  <span className="material-symbols-outlined text-lg">insights</span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Increasing contribution by <span className="text-primary-dark font-bold">$2,500</span> would accelerate arrival projection by <span className="text-accent-mint font-bold">8 months</span>.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Next/Prev Actions Section */}
      <div className="pt-8 flex gap-4 w-full">
        <button 
          onClick={handlePrev}
          type="button"
          className="flex-1 py-4 text-center rounded-xl border border-slate-200 font-sans text-[12px] font-bold uppercase tracking-wider text-primary-dark hover:bg-slate-50 cursor-pointer active:scale-95 transition-all"
        >
          {step === 1 ? 'Cancel' : 'Back'}
        </button>
        <button 
          onClick={handleNext}
          disabled={loading}
          type="button"
          className={`flex-[2] py-4 text-center rounded-xl font-sans text-[12px] font-bold uppercase tracking-wider text-white cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2 btn-glow-mint ${step === 3 ? 'bg-primary-dark' : 'bg-accent-mint'}`}
        >
          {loading ? (
            <span className="material-symbols-outlined animate-spin text-[18px]">refresh</span>
          ) : step === 3 ? (
            'INITIALIZE GOAL'
          ) : (
            'NEXT PHASE'
          )}
        </button>
      </div>
    </div>
  );
}
