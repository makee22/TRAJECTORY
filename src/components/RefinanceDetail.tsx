/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

interface RefinanceDetailProps {
  onBack: () => void;
  onExecute: () => void;
}

export default function RefinanceDetail({ onBack, onExecute }: RefinanceDetailProps) {
  const [step2Confirmed, setStep2Confirmed] = useState<boolean>(false);
  const [executionDone, setExecutionDone] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'STANDARD' | 'OPTIMISTIC'>('STANDARD');

  return (
    <div className="relative z-10 max-w-2xl mx-auto py-4">
      {/* Back button header */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 group text-[#475569] text-xs font-bold uppercase tracking-wider cursor-pointer font-sans"
        >
          <span className="material-symbols-outlined text-accent-mint text-[18px] group-hover:-translate-x-1 transition-transform">
            arrow_back
          </span>
          Back to Insights
        </button>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-accent-mint bg-accent-mint/10 px-3 py-1.5 rounded-full border border-accent-mint/20 uppercase tracking-widest">
            {executionDone ? 'COMPLETED' : 'Active Decision'}
          </span>
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <span className="material-symbols-outlined text-[#475569] text-xl">share</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <section className="mb-10 animate-fade-in">
        <div className="space-y-1 mb-4">
          <span className="text-[10px] font-bold text-accent-mint tracking-[0.2em] uppercase">Apex Opportunity</span>
          <h1 className="text-[32px] font-extrabold text-primary-dark leading-tight tracking-tight font-sans">
            Commercial Refinance
          </h1>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-slate-200">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-accent-mint"></div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-extrabold text-[#00D4B4] uppercase tracking-widest">The Finding</span>
            <p className="text-[20px] font-bold text-[#0F172A] leading-snug">
              Consolidate liabilities into a singular high-velocity credit facility.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-black/5">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#3B82F6] text-lg mt-0.5">info</span>
              <div className="text-sm text-[#475569] leading-relaxed">
                <span className="font-extrabold text-[#3B82F6] uppercase text-[10px] tracking-wider block mb-0.5">Signal</span>
                Current debt structure creates a <span className="text-[#0F172A] font-semibold">1.8% drag</span> on tech-sector equity accumulation.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact metrics */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="glass-panel p-6 rounded-2xl md:col-span-2 flex flex-col justify-between border border-slate-200">
          <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-extrabold text-[#475569] uppercase tracking-widest">Impact: Trajectory Gain</span>
            <span className="material-symbols-outlined text-accent-mint animate-pulse">rocket_launch</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-[56px] text-accent-mint font-mono font-extrabold leading-none">
              {step2Confirmed ? '+94' : '+84'}
            </span>
            <span className="text-[18px] font-bold text-[#475569]">PTS</span>
          </div>
          <div className="mt-6 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-accent-mint to-[#3B82F6] rounded-full transition-all duration-1000"
              style={{ width: step2Confirmed ? '94%' : '84%' }}
            ></div>
          </div>
        </div>

        {/* Drag reduction */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between border border-slate-200">
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-4">Drag Reduction</span>
          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-slate-500">Current Drag</span>
              <span className="text-sm font-semibold text-primary-dark font-mono">6.4%</span>
            </div>
            <div className="h-px bg-slate-100"></div>
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-slate-500">Optimized Drag</span>
              <span className="text-sm font-bold text-accent-mint font-mono">4.6%</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="inline-block text-[9px] font-bold bg-[#00D4B4]/10 text-accent-mint px-2 py-1 rounded border border-[#00D4B4]/20 uppercase">
              Highly Efficient
            </span>
          </div>
        </div>

        {/* Capital gain */}
        <div className="glass-panel p-5 rounded-2xl bg-accent-mint/5 border border-[#00D4B4]/20 flex flex-col justify-between">
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-4">5-Year Capital Gain</span>
          <div>
            <div className="text-2xl text-[#0F172A] font-bold font-mono leading-tight">$248,500</div>
            <div className="mt-2 flex items-center gap-1.5 text-accent-mint">
              <span className="material-symbols-outlined text-[16px] font-bold">trending_up</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-accent-mint">Outperforms Market</span>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#475569]">
            Monthly savings instantly reallocated auto-directed to High-Yield pools.
          </p>
        </div>
      </section>

      {/* Execution protocol step list */}
      <section className="mb-10">
        <h2 className="text-[18px] font-bold text-primary-dark mb-6 flex items-center gap-2">
          Execution Protocol
          <span className="text-[10px] font-extrabold bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full uppercase tracking-wider">
            {executionDone ? 'ALL SYNCED' : step2Confirmed ? 'PENDING FINAL SIGN' : 'In Progress'}
          </span>
        </h2>

        <div className="space-y-4 relative">
          {/* Connecting line */}
          <div className="absolute left-6 top-6 bottom-6 w-px bg-slate-200 z-0"></div>

          {/* Step 1 */}
          <div className="glass-panel p-5 rounded-xl flex gap-4 relative z-10 border border-slate-200">
            <div className="w-8 h-8 rounded-full bg-[#00D4B4]/10 border border-[#00D4B4]/30 flex items-center justify-center shrink-0 text-accent-mint shadow-sm">
              <span className="material-symbols-outlined text-[18px] font-bold">check</span>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-primary-dark">Digital Asset Verification</h3>
              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                Tax returns and global portfolio statements fully synthesized. Integrity parameter: 100%.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className={`glass-panel p-5 rounded-xl flex gap-4 relative z-10 transition-all border duration-300 ${!step2Confirmed ? 'border-accent-mint bg-white shadow-md' : 'border-slate-200'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold font-mono text-[13px] ${step2Confirmed ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500' : 'bg-accent-mint text-white'}`}>
              {step2Confirmed ? <span className="material-symbols-outlined text-[18px] font-bold">check</span> : '02'}
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-[15px] font-semibold text-primary-dark">Confirm Terms &amp; Velocity</h3>
                {!step2Confirmed && (
                  <span className="text-[9px] font-bold text-accent-mint bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 tracking-wider">
                    ACTION REQUIRED
                  </span>
                )}
              </div>
              
              {!step2Confirmed ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  <button 
                    onClick={() => setStep2Confirmed(true)}
                    type="button"
                    className="bg-accent-mint text-white py-2 px-4 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all hover:brightness-105 active:scale-95 cursor-pointer"
                  >
                    Confirm Terms
                  </button>
                  <button 
                    onClick={() => alert("Verification report: Fixed 4.6% APR with 5-year leverage locked of $248.5K.")}
                    type="button"
                    className="border border-slate-200 text-slate-500 py-2 px-4 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 hover:text-primary-dark hover:border-slate-300 transition-all cursor-pointer"
                  >
                    Review Details
                  </button>
                </div>
              ) : (
                <p className="text-xs text-[#475569] mt-1">Confirmed by user at {new Date().toLocaleDateString()}. Fixed 4.6% APR leverage metrics verified.</p>
              )}
            </div>
          </div>

          {/* Step 3 */}
          <div className={`glass-panel p-5 rounded-xl flex gap-4 relative z-10 transition-all border ${!step2Confirmed ? 'opacity-40 grayscale pointer-events-none border-slate-100' : 'border-accent-mint bg-white shadow-md'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold font-mono text-[13px] ${executionDone ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500' : step2Confirmed ? 'bg-accent-mint text-white animate-pulse' : 'bg-slate-100 border border-slate-200 text-slate-400'}`}>
              {executionDone ? <span className="material-symbols-outlined text-[18px] font-bold">check</span> : '03'}
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-center">
                <h3 className="text-[15px] font-semibold text-primary-dark">Legal Signature</h3>
                {!executionDone && step2Confirmed && (
                  <span className="text-[9px] font-bold text-accent-mint animate-pulse bg-accent-mint/10 px-2 py-0.5 rounded border border-accent-mint/20 tracking-wider">
                    READY FOR LOCK
                  </span>
                )}
                {!step2Confirmed && <span className="material-symbols-outlined text-[16px] text-slate-400">lock</span>}
              </div>
              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                Biometric vault identity verification and secure transaction execution.
              </p>
              {step2Confirmed && !executionDone && (
                <button 
                  onClick={() => {
                    setExecutionDone(true);
                    onExecute();
                  }}
                  type="button"
                  className="mt-3 bg-primary-dark hover:bg-slate-800 text-white text-[10px] font-bold px-4 py-2 rounded-lg uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1 btn-glow-mint"
                >
                  <span className="material-symbols-outlined text-[14px]">lock_open</span>
                  Authorize Signature
                </button>
              )}
            </div>
          </div>

          {/* Step 4 */}
          <div className={`glass-panel p-5 rounded-xl flex gap-4 relative z-10 transition-all border ${!executionDone ? 'opacity-40 grayscale pointer-events-none border-slate-100' : 'border-emerald-500 bg-[#EAFDF9]/30'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold font-mono text-[13px] ${executionDone ? 'bg-emerald-500 text-white' : 'bg-slate-100 border border-slate-200 text-slate-400'}`}>
              04
            </div>
            <div>
              <div className="flex justify-between items-center">
                <h3 className="text-[15px] font-semibold text-[#0F172A]">Portfolio Rebalancing</h3>
                <span className="material-symbols-outlined text-[16px] text-emerald-500">auto_mode</span>
              </div>
              <p className="text-xs text-[#475569] mt-1">
                Automatic redirection of $4,200/mo surplus directly into wealth generators.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Equity Acceleration Chart (Custom Plotted SVG) */}
      <section className="mb-10 animate-fade-in">
        <div className="glass-panel p-6 rounded-2xl border border-slate-200">
          <div className="flex flex-col gap-1 mb-6">
            <h2 className="text-[18px] font-bold text-primary-dark">Equity Acceleration</h2>
            <div className="flex flex-wrap gap-4 mt-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-accent-mint shadow-sm"></div>
                <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
                  Optimized Trajectory
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-dashed border-slate-400"></div>
                <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest opacity-60">
                  Current Path
                </span>
              </div>
            </div>
          </div>

          {/* Chart Core (SVG Vector Chart) */}
          <div className="h-48 relative flex items-end px-2 pt-8">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 200">
              <defs>
                <linearGradient id="glowGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#00D4B4" stopOpacity="0.2"></stop>
                  <stop offset="100%" stopColor="#00D4B4" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              
              {/* Grid Horizontal Guide Lines */}
              <line x1="0" y1="150" x2="800" y2="150" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="100" x2="800" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="50" x2="800" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />

              {/* Trajectory Guide 1 (Dashed) */}
              <path 
                d="M0,180 C200,175 400,165 800,150" 
                fill="none" 
                stroke="#cbd5e1" 
                strokeWidth="2" 
                strokeDasharray="8 4"
              ></path>

              {/* Optimized Trajectory Curve Fill Area */}
              <path 
                d="M0,180 C200,150 400,110 800,30 L800,200 L0,200 Z" 
                fill="url(#glowGrad)"
              ></path>

              {/* Optimized Trajectory Line (Glowing Cyan) */}
              <path 
                d="M0,180 C200,150 400,110 800,30" 
                fill="none" 
                stroke="#00D4B4" 
                strokeLinecap="round" 
                strokeWidth="4"
              ></path>

              {/* Key Intersection Nodes */}
              <circle cx="400" cy="110" fill="#0F172A" r="5" stroke="white" strokeWidth="1"></circle>
              <circle cx="800" cy="30" fill="#00D4B4" r="6" stroke="white" strokeWidth="2" className="animate-pulse"></circle>
            </svg>

            {/* Labels beneath chart */}
            <div className="absolute bottom-[-20px] left-0 w-full flex justify-between text-[9px] font-extrabold text-slate-400 uppercase tracking-[0.15em] border-t border-slate-100 pt-2 font-mono">
              <span>Year 1</span>
              <span>Year 3 (Junction)</span>
              <span>Year 5 Projection</span>
            </div>
          </div>
        </div>
      </section>

      {/* final action bottom banner */}
      <section className="glass-panel p-8 rounded-3xl text-center relative overflow-hidden bg-white border border-slate-200 mt-6 shadow-lg">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-mint via-[#3B82F6] to-accent-mint"></div>
        <div className="relative z-10 space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F172A] leading-tight">
            Initialize High-Velocity Refinance
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed max-w-sm mx-auto">
            Ready to secure the <span className="text-accent-mint font-bold">4.6% APR</span> and lock in your <span className="text-[#0F172A] font-bold">$248.5k</span> momentum gain? Offer valid for 24 hours.
          </p>
          
          <div className="flex flex-col gap-3 pt-4 max-w-sm mx-auto">
            <button 
              onClick={() => {
                setStep2Confirmed(true);
                setExecutionDone(true);
                onExecute();
              }}
              disabled={executionDone}
              type="button"
              className={`w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-lg hover:scale-[1.01] ${executionDone ? 'bg-emerald-500 text-white shadow-emerald-200' : 'bg-primary-dark text-white hover:bg-slate-800'}`}
            >
              {executionDone ? 'TRANSACTION COMPLETE' : 'Execute Now'}
            </button>
            <button 
              onClick={onBack}
              type="button"
              className="w-full bg-slate-50 text-[#0F172A] hover:bg-slate-100 py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
            >
              Save for Review
            </button>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
            <div className="flex items-center justify-center gap-1.5 text-[#475569]">
              <span className="material-symbols-outlined text-[16px] text-emerald-500">verified_user</span>
              <span className="text-[9px] font-extrabold uppercase tracking-wider">Biometric Vault Secured</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[#475569]">
              <span className="material-symbols-outlined text-[16px] text-accent-mint">gavel</span>
              <span className="text-[9px] font-extrabold uppercase tracking-wider">Regulatory Compliant</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
