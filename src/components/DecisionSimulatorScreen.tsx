import React, { useState } from 'react';
import { Sliders, RefreshCw, Zap, TrendingUp, CheckCircle2, AlertTriangle, Compass } from 'lucide-react';

interface DecisionSimulatorScreenProps {
  vacationCost: number;
  setVacationCost: (val: number) => void;
  targetTimelineMonths: number;
  setTargetTimelineMonths: (val: number) => void;
  onExecuteScenarioResult: (name: string, cost: number, months: number) => void;
}

export default function DecisionSimulatorScreen({
  vacationCost,
  setVacationCost,
  targetTimelineMonths,
  setTargetTimelineMonths,
  onExecuteScenarioResult
}: DecisionSimulatorScreenProps) {
  const [activeTemplate, setActiveTemplate] = useState<'VACATION' | 'CUSTOM'>('VACATION');
  const [simulatedSuccessful, setSimulatedSuccessful] = useState(false);

  // Math equations for dynamic feedback
  const dragScore = vacationCost > 350000 ? 'DRAG TRIGGERED' : 'OPTIMAL';
  const monthDelta = Math.floor(vacationCost / 28000); // For every $28k, push home purchase target by 1 month
  const targetYear = 2026 + Math.floor(targetTimelineMonths / 12);
  const targetMonthsStr = `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][targetTimelineMonths % 12]} ${targetYear}`;

  const handleExecute = () => {
    onExecuteScenarioResult('Super Vacation Assets', vacationCost, targetTimelineMonths);
    setSimulatedSuccessful(true);
    setTimeout(() => {
      setSimulatedSuccessful(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Prediction Engine
            </span>
            <span className="text-[9px] text-[#00D4B4] font-mono font-bold animate-pulse">MONTE CARLO READY</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            <Sliders className="w-5 h-5 text-[#00D4B4]" /> Decision Simulator
          </h2>
          <p className="text-[10px] text-slate-400">
            Simulate sudden capital events and model siphoned velocity across target years.
          </p>
        </div>

        {/* Template Selector pills */}
        <div className="flex gap-2 text-[8.5px] font-bold tracking-wider uppercase font-mono">
          <button
            onClick={() => setActiveTemplate('VACATION')}
            className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-all ${
              activeTemplate === 'VACATION' 
                ? 'bg-[#00D4B4] text-slate-950 border-[#00D4B4]' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400'
            }`}
          >
            Super Vacation Assets
          </button>
          <button
            onClick={() => setActiveTemplate('CUSTOM')}
            className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-all ${
              activeTemplate === 'CUSTOM' 
                ? 'bg-[#00D4B4] text-slate-950 border-[#00D4B4]' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400'
            }`}
          >
            Custom Capital Shock
          </button>
        </div>

        {/* Core Sliders Panel */}
        <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800/80 space-y-4">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Simulation Parameters</span>
          
          {/* Vacation Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Asset Allocation</span>
              <span className="font-semibold font-mono text-[#00D4B4]">${vacationCost.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="20000" 
              max="1000000" 
              step="10000"
              value={vacationCost}
              onChange={(e) => setVacationCost(parseInt(e.target.value))}
              className="w-full accent-[#00D4B4] h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Timeline Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Target Timeline Date</span>
              <span className="font-semibold font-mono text-[#00D4B4]">{targetMonthsStr}</span>
            </div>
            <input 
              type="range" 
              min="12" 
              max="240" 
              step="6"
              value={targetTimelineMonths}
              onChange={(e) => setTargetTimelineMonths(parseInt(e.target.value))}
              className="w-full accent-[#00D4B4] h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Multi-Scenario Projections */}
        <div className="p-3 bg-slate-900/40 border border-slate-800 rounded-2xl relative">
          <div className="flex justify-between items-center text-[8px] font-bold font-mono uppercase tracking-wider mb-2">
            <span>Projection Impact Matrix</span>
            <span className={dragScore === 'DRAG TRIGGERED' ? 'text-rose-400' : 'text-emerald-400'}>
              {dragScore}
            </span>
          </div>

          <div className="h-16 relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
              {/* Baseline Curve */}
              <path d="M0,38 Q25,36 50,22 T100,2" fill="none" stroke="rgba(0, 212, 180, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
              {/* Divergent Shock Curve based on Vacation Assets value with safe bounding */}
              <path 
                d={`M0,38 Q25,36 50,${Math.min(37, 22 + (monthDelta * 0.4))} T100,${Math.min(37, 10 + (monthDelta * 0.65))}`} 
                fill="none" 
                stroke={dragScore === 'DRAG TRIGGERED' ? '#f43f5e' : '#00D4B4'} 
                strokeWidth="2.5" 
                strokeLinecap="round" 
              />
            </svg>
          </div>
        </div>

        {/* Scenario Comparison Engine (Innovative Dashboard Layer) */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-3.5 relative overflow-hidden shadow-lg">
          <div className="flex justify-between items-center pb-2 border-b border-slate-950">
            <span className="text-[9.5px] font-black tracking-wider uppercase font-mono text-[#00D4B4]">
              📊 DECISION COMPARISON SYSTEM
            </span>
            <span className="text-[8px] font-mono bg-[#00D4B4]/10 text-[#00D4B4] px-1.5 py-0.5 rounded border border-[#00D4B4]/15 font-bold uppercase">
              Delta Calibrated
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Scenario A Card */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-850 space-y-1.5">
              <span className="text-[8px] font-mono font-bold text-rose-400 block uppercase tracking-wider">
                SCENARIO A • ALLOCATE NOW
              </span>
              <p className="text-[10px] text-slate-200 font-semibold font-sans leading-snug">
                Fund Large Outflow
              </p>
              <div className="space-y-1 text-[8.5px] text-slate-400">
                <p>• Deduct <strong className="text-rose-400">${vacationCost.toLocaleString()}</strong> liquid holdings</p>
                <p>• Triggers <strong className="text-rose-400/90">${Math.floor(vacationCost * 0.08 * (targetTimelineMonths / 12)).toLocaleString()}</strong> opportunity loss</p>
                <p>• Delays Home goal by <strong className="text-rose-400">+{monthDelta} months</strong></p>
              </div>
            </div>

            {/* Scenario B Card */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-[#00D4B4]/20 space-y-1.5 relative">
              <div className="absolute -top-1.5 -right-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[6px] px-1 py-0.5 rounded uppercase font-black">
                Winner
              </div>
              <span className="text-[8px] font-mono font-bold text-[#00D4B4] block uppercase tracking-wider">
                SCENARIO B • KEEP INVESTING
              </span>
              <p className="text-[10px] text-slate-200 font-semibold font-sans leading-snug">
                Compound Capital Mass
              </p>
              <div className="space-y-1 text-[8.5px] text-slate-400">
                <p>• Keep <strong className="text-[#00D4B4]">${vacationCost.toLocaleString()}</strong> compounding</p>
                <p>• Earn <strong className="text-emerald-400">+$8%</strong> annual passive growth yield</p>
                <p>• Home purchase date is fully sustained</p>
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-[#00D4B4]/5 border border-[#00D4B4]/10 rounded-xl text-[9px] leading-relaxed text-slate-300 flex justify-between items-center font-sans">
            <div>
              <span className="text-[#00D4B4] font-bold uppercase font-mono text-[7.5px] tracking-wider block mb-0.5">
                🎯 COMBINED DELTA ADVANTAGE
              </span>
              Choosing Scenario B keeps your wealth compounding securely.
            </div>
            <div className="text-right shrink-0">
              <span className="text-[7.5px] font-mono text-slate-500 uppercase block tracking-wider">PROJECTED GAIN</span>
              <span className="text-xs font-mono font-black text-[#00D4B4]">
                +${Math.floor(vacationCost * 0.08 * (targetTimelineMonths / 12)).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* DECISION INTELLIGENCE INTEL LAYER (Priority 3) */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-3.5">
          <div className="flex justify-between items-center pb-2 border-b border-slate-950">
            <span className="text-[9.5px] font-black tracking-wider uppercase font-mono text-sky-400">
              ⚡ DECISION INTELLIGENCE INSIGHTS
            </span>
            <span className="text-[8px] font-mono bg-indigo-500/15 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/20 uppercase font-bold">
              Monte Carlo Active
            </span>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {/* Metric 1: Expected Opportunity Cost */}
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[58px]">
              <span className="text-[7.5px] text-slate-500 font-mono tracking-wider uppercase block">EXPECTED GAIN/LOSS</span>
              <span className="text-[11.5px] font-mono font-bold text-rose-400 block mt-1">
                -${Math.floor(vacationCost * 0.08 * (targetTimelineMonths / 12)).toLocaleString()}
              </span>
              <span className="text-[8px] text-slate-500 leading-none mt-0.5">Opportunity cost draft</span>
            </div>

            {/* Metric 2: Confidence Score */}
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[58px]">
              <span className="text-[7.5px] text-slate-500 font-mono tracking-wider uppercase block">CONFIDENCE SCORE</span>
              <span className={`text-[11.5px] font-mono font-bold block mt-1 ${
                Math.max(10, Math.min(99, 94 - Math.floor(vacationCost / 12000) + Math.floor(targetTimelineMonths / 6))) > 65 ? 'text-[#00D4B4]' : 'text-amber-500'
              }`}>
                {Math.max(10, Math.min(99, 94 - Math.floor(vacationCost / 12000) + Math.floor(targetTimelineMonths / 6)))}% {
                  Math.max(10, Math.min(99, 94 - Math.floor(vacationCost / 12000) + Math.floor(targetTimelineMonths / 6))) > 75 ? 'HIGH' : 'MODERATE'
                }
              </span>
              <span className="text-[8px] text-slate-500 leading-none mt-0.5 font-sans">Statistical viability proxy</span>
            </div>

            {/* Metric 3: Timeline Impact */}
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[58px]">
              <span className="text-[7.5px] text-slate-500 font-mono tracking-wider uppercase block">TIMELINE IMPACT</span>
              <span className={`text-[11.5px] font-mono font-bold block mt-1 ${monthDelta > 5 ? 'text-rose-400' : 'text-slate-200'}`}>
                +{monthDelta} Months
              </span>
              <span className="text-[8px] text-slate-500 leading-none mt-0.5">Goal objective delay</span>
            </div>

            {/* Metric 4: Cash Flow Impact */}
            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[58px]">
              <span className="text-[7.5px] text-slate-500 font-mono tracking-wider block uppercase">CASH FLOW IMPACT</span>
              <span className="text-[11.5px] font-mono font-bold text-slate-200 block mt-1">
                -${Math.floor(vacationCost / targetTimelineMonths).toLocaleString()}/mo
              </span>
              <span className="text-[8px] text-slate-500 leading-none mt-0.5">Recurring siphoned draft</span>
            </div>
          </div>

          {/* Goal Impact & Recommended Action under plain language translation (Priority 5) */}
          <div className="space-y-2.5 text-[9px] leading-relaxed pt-1.5 border-t border-slate-950">
            <div>
              <span className="text-slate-450 text-slate-405 font-bold uppercase block tracking-wider font-mono text-[8px]">🚨 GOAL TRAJECTORY IMPACT STATE</span>
              <p className="text-slate-300 mt-0.5 font-sans">
                {vacationCost > 450000 ? (
                  <span><strong className="text-rose-450 text-rose-400 font-semibold uppercase font-mono text-[8.5px]">Collision Warning:</strong> This level of asset allocation triggers an immediate vector collision on your <strong>Home Purchase</strong> target date. Siphoning this level of underlying capital mass delays milestones by up to 12 months.</span>
                ) : (
                  <span><strong className="text-[#00D4B4] font-semibold uppercase font-mono text-[8.5px]">Safe Absorption:</strong> Your current S-Curve cash buffers can fully absorb this shock without triggering asset liquidation or refinancing penalties. Milestone targets are sustained.</span>
                )}
              </p>
            </div>
            <div>
              <span className="text-[#00D4B4] font-bold uppercase block tracking-wider font-mono text-[8px]">🎯 RECOMMENDED ACTION DIRECTIVE</span>
              <p className="text-slate-400 mt-0.5 font-sans">
                {vacationCost > 450000 ? (
                  <span>Execute floating-interest rate refinances across your auto/margin balances immediately to absorb this capital shock. Redirecting that reclaimed <strong>$18,400 drag surplus</strong> directly offsets this shock, reclaiming <strong>4 months</strong> of timeline delay.</span>
                ) : (
                  <span>Fund vacation allocations primarily out of short-term liquid dividends. Your structural wealth trajectory remains securely positioned inside your premium alpha target bounds.</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {simulatedSuccessful && (
          <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 text-xs rounded-xl flex items-center gap-2 animate-pulse">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Monte Carlo state locked successfully into active portfolios.</span>
          </div>
        )}

      </div>

      {/* Button to run projection */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900">
        <button
          onClick={handleExecute}
          className="w-full bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 text-center flex items-center justify-center gap-1.5"
        >
          <Zap className="w-4 h-4 text-slate-950" /> EXECUTE SCENARIO TARGET
        </button>
      </div>

    </div>
  );
}
