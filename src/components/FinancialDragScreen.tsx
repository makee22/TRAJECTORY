import React, { useState } from 'react';
import { CreditCard, AlertTriangle, ArrowRightLeft, Sparkles, CheckCircle, ShieldAlert, Coins, ChevronDown, ChevronUp, Brain } from 'lucide-react';

interface FinancialDragScreenProps {
  debtOptimized: boolean;
  onConsolidate: () => void;
  onSetScreen: (screenId: number) => void;
}

export default function FinancialDragScreen({
  debtOptimized,
  onConsolidate,
  onSetScreen
}: FinancialDragScreenProps) {
  const [refinanceRate, setRefinanceRate] = useState(4.25);
  const [savingPeriodMonths, setSavingPeriodMonths] = useState(36);
  const [showCalculationDetails, setShowCalculationDetails] = useState(false);

  // Math equations based on state
  const totalDebtBalance = 12300 + 21100 + 14700; // $48,100 principal
  const annualDrag = debtOptimized ? 6440 : 24840.12;
  const potentialSavings = 18400;

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Header Indicator */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Liability Audit
            </span>
            <span className="text-[9px] text-[#00D4B4] font-mono font-bold">WACC: {debtOptimized ? '4.25%' : '13.7%'}</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            <Coins className="w-5 h-5 text-amber-400" /> Financial Drag
          </h2>
          <p className="text-[10px] text-slate-400">
            Optimize high-interest liabilities into compressed absolute treasury bounds.
          </p>
        </div>

        {/* Drag Stats Block */}
        <div className={`p-4 rounded-2xl border transition-all ${
          debtOptimized 
            ? 'bg-[#00D4B4]/5 border-[#00D4B4]/30' 
            : 'bg-linear-to-b from-slate-900 to-slate-950 border-rose-500/10'
        }`}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[8px] font-bold text-slate-400 tracking-wider uppercase font-mono">Annualized Siphoned Velocity</span>
            <span className={`text-[8.5px] font-bold uppercase font-mono ${debtOptimized ? 'text-[#00D4B4]' : 'text-rose-400 animate-pulse'}`}>
              {debtOptimized ? 'Optimized' : 'Active Leak'}
            </span>
          </div>

          <div className="text-3xl font-mono font-bold tracking-tight text-white">
            ${annualDrag.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>

          {!debtOptimized ? (
            <div className="flex items-start gap-2 mt-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-400 leading-normal">
                Your current debt interest rates are actively siphoning <span className="text-rose-300 font-semibold">$18,400.00</span> in annual velocity. Let's route this surplus back into your active <span className="text-[#00D4B4] font-bold">Home Purchase</span> vector.
              </p>
            </div>
          ) : (
            <div className="flex items-start gap-2 mt-2">
              <CheckCircle className="w-4 h-4 text-[#00D4B4] shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-300 leading-normal">
                Refinanced. <span className="text-[#00D4B4] font-bold">$18,400.00</span> in annual interest expense has been successfully reclaimed and deployment strategies are initialized.
              </p>
            </div>
          )}

          {/* Translation Layer explanation (Priority 5) */}
          <div className="pt-2.5 mt-2 border-t border-slate-950 text-[8.5px] leading-relaxed text-slate-400 text-left space-y-1">
            <div>
              <strong className="text-slate-300 uppercase font-mono text-[7px] tracking-wider block">🚨 DRAINS TRANSLATION GUIDE</strong>
              <strong>Financial Drag</strong> measures how high APR interest liabilities siphon off your cash flow capacity. This drag actively counters your <strong>Velocity</strong> vector, delaying purchase dates on long term goals by up to 2.5 years.
            </div>
            <div className="text-slate-500 font-mono text-[7.5px]">
              👉 <em>Recommended Action:</em> Consolidation limits interest bleed to a compressed rate, locking in +$18,400/yr in saved mass!
            </div>
          </div>
        </div>

        {/* PRIORITY 1: RECOMMENDATION REASONING ENGINE */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-left space-y-3.5 relative overflow-hidden shadow-lg">
          <div className="flex justify-between items-center pb-2 border-b border-slate-950">
            <span className="text-[9.5px] font-black tracking-widest uppercase font-mono text-[#00D4B4] flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 text-[#00D4B4]" /> RECOMMENDATION INTELLIGENCE
            </span>
            <span className="text-[8px] font-mono bg-indigo-500/10 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/15 font-bold uppercase">
              Delta Calibrated
            </span>
          </div>

          <div className="space-y-0.5">
            <h4 className="text-xs font-black text-white">Refinance Outstanding Consumer Drains</h4>
            <p className="text-[10px] text-slate-300">
              Sweep Sapphire Reserve balance, Tesla loan, and Starlink margin into a pre-approved wholesale swap liquidity vault.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[9px] font-mono leading-none">
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850">
              <span className="text-slate-500 block uppercase tracking-wider scale-[0.9] origin-left mb-1">Expected Benefit</span>
              <span className="text-emerald-400 font-bold block text-xs">+$18,400/year</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850">
              <span className="text-slate-500 block uppercase tracking-wider scale-[0.9] origin-left mb-1">Confidence Score</span>
              <span className="text-[#00D4B4] font-bold block text-xs">95% Calibrated</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850">
              <span className="text-slate-500 block uppercase tracking-wider scale-[0.9] origin-left mb-1">Timeline Impact</span>
              <span className="text-[#00D4B4] font-bold block text-xs">Home Purchase accelerated by 5 months</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850">
              <span className="text-slate-500 block uppercase tracking-wider scale-[0.9] origin-left mb-1">Risk Level</span>
              <span className="text-[#00D4B4] font-bold block text-xs">Very Low (Fixed floor rate)</span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-slate-450 font-bold uppercase block tracking-wider font-mono text-[8px]">📊 SUPPORTING REASONING</span>
            <ul className="list-disc pl-3 text-[10px] text-slate-400 space-y-1">
              <li>Current raw APR averages reach <strong className="text-rose-450 text-rose-400">13.7%</strong>, which far exceeds threshold boundaries.</li>
              <li>Consolidating siphoned rates back to a single <strong className="text-[#00D4B4]">4.25%</strong> swap reduces compounding friction permanently.</li>
              <li>Reclaims <strong className="text-[#00D4B4] font-bold">$1,533/month</strong> in active cash flow drag.</li>
            </ul>
          </div>

          <div className="pt-1 text-[9.5px]">
            <span className="text-[#00D4B4] font-bold block uppercase font-mono text-[8.5px] mb-0.5">Recommended Action:</span>
            <span>Sweep existing liabilities below to activate the interest reduction block.</span>
          </div>

          {/* PRIORITY 5: EXPANDABLE TRUST & EXPLAINABILITY LAYER */}
          <div className="pt-2 border-t border-slate-950">
            <button 
              onClick={() => setShowCalculationDetails(!showCalculationDetails)}
              className="w-full flex justify-between items-center text-[8.5px] font-mono font-bold tracking-widest text-[#00D4B4] hover:text-[#00C9A7] uppercase cursor-pointer"
            >
              <span>{showCalculationDetails ? "Hide Trust Calculations ▲" : "How We Calculated This (Expand Details) ▼"}</span>
            </button>

            {showCalculationDetails && (
              <div className="mt-2.5 p-3 bg-slate-950/80 rounded-xl border border-slate-850 space-y-2.5 text-[9.5px] leading-relaxed text-slate-400">
                <div>
                  <span className="text-white font-bold block text-[8.5px] uppercase font-mono tracking-wider mb-0.5">📥 Inputs Used:</span>
                  <ul className="list-disc pl-3 space-y-0.5 font-mono text-[8.5px]">
                    <li>Sapphire Credit balance: $12,300 at 24.5% APR</li>
                    <li>Tesla Model 3 loan: $21,100 at 5.4% APR</li>
                    <li>Starlink Margin line: $14,700 at 11.2% APR</li>
                    <li>Target partner swap offer: 4.25% fixed.</li>
                  </ul>
                </div>
                <div>
                  <span className="text-white font-bold block text-[8.5px] uppercase font-mono tracking-wider mb-0.5">🧠 Assumptions Made:</span>
                  <p>Assuming constant repayment schedules and direct compound reinvestments of the saved $1,533/month cash flow delta back into premium S-Curve capital assets yield (compounding at a baseline of 8% ARR).</p>
                </div>
                <div>
                  <span className="text-white font-bold block text-[8.5px] uppercase font-mono tracking-wider mb-0.5">🛡️ Confidence Factors:</span>
                  <p>Guaranteed wholesale rate index contract valid for 18 hours until next block expiration and subject to secured credit ratings.</p>
                </div>
                <div>
                  <span className="text-[#00D4B4] font-bold block text-[8.5px] uppercase font-mono tracking-wider mb-0.5">❓ Missing Information:</span>
                  <p>Estimates do not account for external margin fluctuations of the non-custodial Starlink escrow balances.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reclaim Prominent Display */}
        {!debtOptimized && (
          <div className="p-3.5 bg-linear-to-r from-emerald-500/10 to-indigo-500/10 border border-[#00D4B4]/20 rounded-2xl flex justify-between items-center">
            <div className="space-y-0.5 text-left">
              <p className="text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest">Reclaim Potential</p>
              <p className="text-xs font-bold text-white leading-normal flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#00D4B4] animate-pulse" /> Reclaim $18,400 in Annual Momentum
              </p>
            </div>
            <ArrowRightLeft className="w-5 h-5 text-[#00D4B4] animate-bounce-horizontal" />
          </div>
        )}

        {/* Debt Liability Breakdown Cards */}
        <div className="space-y-2">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Debt Allocation Breakdown</span>
          <div className="space-y-1.5 text-xs">
            
            {/* Sapphire Card */}
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold tracking-tight text-white">Sapphire Reserve Credit</p>
                  <p className="text-[9.5px] text-slate-400 font-mono">{debtOptimized ? 'Rate compressed to 4.25%' : 'Annual APR: 24.5% siphoned'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold">$12,300.00</p>
                <p className="text-[9px] text-slate-500">Creditor Hold</p>
              </div>
            </div>

            {/* Tesla Model 3 */}
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold tracking-tight text-white">Tesla Model 3 Loan</p>
                  <p className="text-[9.5px] text-slate-400 font-mono">{debtOptimized ? 'Rate compressed to 4.25%' : 'Annual APR: 5.40% loan'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold">$21,100.00</p>
                <p className="text-[9px] text-slate-500">Auto Lien</p>
              </div>
            </div>

            {/* Starlink Venture */}
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold tracking-tight text-white">Starlink Venture Float</p>
                  <p className="text-[9.5px] text-slate-400 font-mono">{debtOptimized ? 'Rate compressed to 4.25%' : 'Annual APR: 11.20% margin'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold">$14,700.00</p>
                <p className="text-[9px] text-slate-500">Venture Escrow</p>
              </div>
            </div>

          </div>
        </div>

        {/* Refinancing Simulation Controls */}
        <div className="p-3.5 bg-slate-900/40 border border-slate-800/60 rounded-2xl space-y-3 mt-1">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Consolidation Rates Simulator</span>
          
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Consolidated APR Goal</span>
              <span className="font-semibold text-[#00D4B4] font-mono">{refinanceRate}%</span>
            </div>
            <input 
              type="range" 
              min="2.50" 
              max="9.00" 
              step="0.25"
              value={refinanceRate}
              onChange={(e) => setRefinanceRate(parseFloat(e.target.value))}
              className="w-full accent-[#00D4B4] h-1 bg-slate-850 rounded-lg cursor-pointer"
            />
          </div>

          <div className="flex justify-between items-center font-mono text-[10px] text-slate-500 pt-1.5 border-t border-slate-850">
            <span>TARGET PORTFOLIO LIQUIDITY</span>
            <span className="text-white font-bold">${totalDebtBalance.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* Consolidation Action Trigger */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900">
        {!debtOptimized ? (
          <button
            onClick={onConsolidate}
            className="w-full bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 text-center flex items-center justify-center gap-1"
          >
            CONSOLIDATE DRAINS <ArrowRightLeft className="w-4 h-4 text-slate-950" />
          </button>
        ) : (
          <button
            onClick={() => onSetScreen(1)} // Return to Goal Details to see result
            className="w-full bg-slate-800 hover:bg-slate-700 text-[#00D4B4] border border-slate-700/80 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1"
          >
            LIABILITY DEBTS OPTIMIZED • INSPECT SPEED
          </button>
        )}
      </div>

    </div>
  );
}
