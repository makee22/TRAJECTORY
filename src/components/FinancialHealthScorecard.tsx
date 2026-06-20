import React from 'react';
import { ShieldCheck, Target, TrendingUp, DollarSign, Calendar, HelpCircle, Award, CheckCircle } from 'lucide-react';

interface FinancialHealthScorecardProps {
  verifiedBalance: number;
  debtOptimized: boolean;
  trsExecuted: boolean;
  activeSubscriptionTier: string;
}

export default function FinancialHealthScorecard({
  verifiedBalance,
  debtOptimized,
  trsExecuted,
  activeSubscriptionTier
}: FinancialHealthScorecardProps) {
  // Score calculations matching dynamicScore in App.tsx
  const financialHealthRating = (debtOptimized && trsExecuted) ? "A+ / Pristine" : "A- / Strong";
  const goalReadinessRating = "Ahead of Schedule (Fast-Tracked)";
  const debtEfficiencyRating = debtOptimized ? "100% Fully Optimized" : "High Drag (10.4% APR legacy)";
  const cashFlowRating = "Pristine (+$14,200/mo net surplus)";
  const retirementReadinessRating = "On Track (Estimated Age: 42)";

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl space-y-3.5 text-left shadow-xl relative overflow-hidden">
      {/* Subtle brand border flash */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-emerald-500 via-[#00C9A7] to-sky-500"></div>
      
      <div className="flex justify-between items-center pb-2 border-b border-slate-950">
        <div className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-[#00C9A7]" />
          <h3 className="text-[10px] font-black text-[#00C9A7] font-mono tracking-widest uppercase">
            Financial Health Scorecard
          </h3>
        </div>
        <span className="text-[7.5px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.25 rounded font-black uppercase">
          Consumer-Friendly Rating Mode
        </span>
      </div>

      <p className="text-[10px] text-slate-400 leading-normal font-sans">
        Simplifying complex asset-liability algorithms into clear consumer indices. Implement recommendations to reach a flawless A+ scorecard.
      </p>

      <div className="grid grid-cols-1 gap-2 text-[11.5px]">
        {/* Metric 1 */}
        <div className="flex items-center justify-between p-2 bg-slate-950/50 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-emerald-500/10 flex items-center justify-center border border-emerald-500/15">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="text-slate-300 font-bold text-[10.5px]">Financial Health</span>
          </div>
          <div className="text-right">
            <span className={`text-[#00C9A7] font-mono font-black ${debtOptimized && trsExecuted ? "text-[#00C9A7]" : "text-amber-400"}`}>
              {financialHealthRating}
            </span>
            <span className="text-[7.5px] text-slate-500 uppercase font-mono block mt-0.5">Asset/Liability Backing</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="flex items-center justify-between p-2 bg-slate-950/50 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-sky-500/10 flex items-center justify-center border border-sky-500/15">
              <Target className="w-3.5 h-3.5 text-[#00C9A7]" />
            </div>
            <span className="text-slate-300 font-bold text-[10.5px]">Goal Readiness</span>
          </div>
          <div className="text-right">
            <span className="text-emerald-400 font-mono font-bold">{goalReadinessRating}</span>
            <span className="text-[7.5px] text-slate-500 uppercase font-mono block mt-0.5">Based on active vector triggers</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="flex items-center justify-between p-2 bg-slate-950/50 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-amber-500/10 flex items-center justify-center border border-amber-500/15">
              <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <span className="text-slate-300 font-bold text-[10.5px]">Debt Efficiency</span>
          </div>
          <div className="text-right">
            <span className={`font-mono font-bold ${debtOptimized ? "text-[#00C9A7]" : "text-amber-500 animate-pulse"}`}>
              {debtEfficiencyRating}
            </span>
            <span className="text-[7.5px] text-slate-500 uppercase font-mono block mt-0.5">Interest drag bleed ratio</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="flex items-center justify-between p-2 bg-slate-950/50 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-emerald-500/10 flex items-center justify-center border border-emerald-500/15">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="text-slate-300 font-bold text-[10.5px]">Cash Flow Health</span>
          </div>
          <div className="text-right">
            <span className="text-[#00C9A7] font-mono font-bold">{cashFlowRating}</span>
            <span className="text-[7.5px] text-slate-500 uppercase font-mono block mt-0.5">Secured liquidity yields</span>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="flex items-center justify-between p-2 bg-slate-950/50 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-purple-500/10 flex items-center justify-center border border-purple-500/15">
              <Calendar className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <span className="text-slate-300 font-bold text-[10.5px]">Retirement Readiness</span>
          </div>
          <div className="text-right">
            <span className="text-white font-mono font-bold">{retirementReadinessRating}</span>
            <span className="text-[7.5px] text-slate-500 uppercase font-mono block mt-0.5">S-Curve lifecycle forecast</span>
          </div>
        </div>
      </div>

      {/* Mini Success Tip Block */}
      <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-2">
        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5 text-[9.5px]">
          <span className="text-[#00C9A7] font-bold font-mono uppercase text-[7.5px] block leading-none">RECOMMENDED IMMEDIATE FIX</span>
          <p className="text-slate-400 leading-normal">
            {!debtOptimized 
              ? "Refinancing Sapphire liability immediately raises overall Scorecard Health to A+ and saves $4k+ in annual interest drag."
              : "Awesome job. Your Scorecard is fully optimized for compounding high-velocity long-term growth!"}
          </p>
        </div>
      </div>
    </div>
  );
}
