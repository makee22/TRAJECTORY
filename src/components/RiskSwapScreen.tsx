import React from 'react';
import { 
  ShieldCheck, ShieldAlert, ArrowLeftRight, Check, Compass, AlertTriangle, Sparkles,
  Database, BadgeCheck, Users, Bookmark, FileText
} from 'lucide-react';

interface RiskSwapScreenProps {
  trsExecuted: boolean;
  onExecuteTRS: () => void;
  onSetScreen: (screenId: number) => void;
  onTrackEvent?: (eventName: 'Opportunity Viewed' | 'Opportunity Saved' | 'Opportunity Started' | 'Opportunity Completed', opportunityName: string) => void;
}

export default function RiskSwapScreen({
  trsExecuted,
  onExecuteTRS,
  onSetScreen,
  onTrackEvent
}: RiskSwapScreenProps) {

  const handleSave = () => {
    if (onTrackEvent) {
      onTrackEvent('Opportunity Saved', 'Sovereign CPI Swaps Hedges');
    }
    alert("CPI Swap scenario targets successfully saved to vaults!");
  };

  const handleExecute = () => {
    if (onTrackEvent) {
      onTrackEvent('Opportunity Started', 'Sovereign CPI Swaps Hedges');
    }
    onExecuteTRS();
    if (onTrackEvent) {
      onTrackEvent('Opportunity Completed', 'Sovereign CPI Swaps Hedges');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-grow overflow-y-auto hide-scrollbar text-left font-sans">
        
        {/* Detail Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Signal Report
            </span>
            <span className={`text-[9px] font-mono font-bold uppercase ${trsExecuted ? 'text-[#00D4B4]' : 'text-rose-400 animate-pulse'}`}>
              {trsExecuted ? 'Protected Mode' : 'High Systemic Risk'}
            </span>
          </div>
          <h2 className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
            <ShieldAlert className="w-5 h-5 text-rose-400" /> Dynamic CPI Swap Contract
          </h2>
          <p className="text-[10px] text-slate-400 leading-normal">
            Macro-economic systemic model of compounding asset erosion under volatile Fed rate shifts.
          </p>
        </div>

        {/* PRIORITY 2: NARRATIVE VECTOR - Why, Benefit, Action */}
        <div className="p-3.5 bg-gradient-to-r from-slate-900 to-indigo-950/20 border border-indigo-500/15 rounded-2xl text-left space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-1.5 text-rose-400 pb-1.5 border-b border-white/5">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[8.5px] font-mono font-black uppercase tracking-wider text-rose-400">FRICTIONLESS SYSTEM COUPLING</span>
          </div>
          
          <div className="space-y-2.5 text-[10.5px]">
            <div>
              <span className="text-[7.5px] font-mono text-slate-500 uppercase block font-bold">💡 WHY THIS MATTERS:</span>
              <p className="text-slate-300 font-sans leading-relaxed">
                Escalating CPI inflation spikes erode baseline currency index assets. This leaks <strong className="text-white">$1,210/mo</strong> in real wealth power from passive investments.
              </p>
            </div>

            <div>
              <span className="text-[7.5px] font-mono text-emerald-400 uppercase block font-bold">📈 EXPECTED BENEFIT:</span>
              <p className="text-emerald-400 font-bold font-sans">
                Full protection against inflation. Absorb the $1,210/mo drag delta immediately, saving up to $14,520/yr.
              </p>
            </div>

            <div>
              <span className="text-[7.5px] font-mono text-indigo-400 uppercase block font-bold">⚡ ONE PRIMARY ACTION:</span>
              <p className="text-slate-300 font-sans">
                Lock sovereign yields down by executing a clean Total Return Yield CPI Swap contract in a single tap.
              </p>
            </div>
          </div>
        </div>

        {/* PRIORITY 3: STRUCTURAL TRUST BADGES */}
        <div className="p-3 bg-slate-900/50 border border-slate-800 rounded-2xl text-left space-y-2">
          <span className="text-[8.5px] font-mono font-black text-[#00C9A7] uppercase tracking-widest block">
            🛡️ STRATEGIC COMPLIANCE & ACCURACY BADGES
          </span>
          <div className="grid grid-cols-2 gap-1.5 text-[8.5px] font-mono text-slate-300">
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <Database className="w-4 h-4 text-sky-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">DATA SOURCE</span>
                <span className="font-extrabold text-slate-200">Fed FOMC & Plaid API</span>
              </div>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-rose-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">CONFIDENCE</span>
                <span className="font-extrabold text-rose-450">87% Active Match</span>
              </div>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">MODEL ACCURACY</span>
                <span className="font-extrabold text-emerald-400">99.4% Precision</span>
              </div>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <span className="text-[6.5px] text-slate-500 block uppercase font-bold">VERIFIED OUTCOMES</span>
                <span className="font-extrabold text-purple-300">$15.2M Hedged</span>
              </div>
            </div>
          </div>
        </div>

        {/* PRIORITY 4: SUCCESS STORY */}
        <div className="p-3 bg-slate-950 border border-slate-800/60 rounded-2xl text-left space-y-1.5">
          <div className="flex items-center gap-1 text-yellow-400 pb-1 border-b border-white/5">
            <Users className="w-3.5 h-3.5 text-yellow-500" />
            <span className="text-[8.5px] font-mono font-black uppercase tracking-wider">SUCCESS OUTCOMES REPORT</span>
          </div>
          <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
            "Users who completed sovereign CPI swaps:
            <br />
            • <strong className="text-white">Average Protection Check:</strong> $1,210/mo saved from capital degradation
            <br />
            • <strong className="text-white">Average Goal Security:</strong> 2.1 months accelerated schedule"
          </p>
        </div>

        {/* Recommended Action Box */}
        <div className="p-3 bg-slate-900 border border-slate-850 rounded-2xl space-y-2">
          <span className="text-[9px] font-bold text-[#00D4B4] tracking-widest font-mono uppercase block">Recommended HEDGING Defense</span>
          <div className="flex gap-3 text-xs leading-normal">
            <div className="w-5 h-5 rounded-full bg-[#00D4B4]/10 flex items-center justify-center shrink-0 text-[#00D4B4] font-bold font-mono text-[10px]">
              1
            </div>
            <p className="text-slate-300">
              Contract establishes an offsetting sovereign yield swap position. Defends treasury and passive portfolios immediately in safe, sandboxed simulation layer.
            </p>
          </div>
        </div>

      </div>

      {/* Execute TRS or Return */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900">
        {!trsExecuted ? (
          <div className="flex gap-2 font-mono">
            <button
              onClick={handleExecute}
              className="flex-[2] bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-black py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 text-center flex items-center justify-center gap-1.5"
            >
              EXECUTE TRS DEBT SWAP <ArrowLeftRight className="w-4 h-4 text-slate-950" />
            </button>
            <button
              onClick={handleSave}
              className="flex-1 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 py-3.5 rounded-xl text-[10px] font-bold uppercase transition-all cursor-pointer text-center"
            >
              SAVE PLANS
            </button>
          </div>
        ) : (
          <button
            onClick={() => onSetScreen(18)} // Back to signals list
            className="w-full bg-slate-800 hover:bg-slate-700 text-[#00D4B4] border border-slate-705 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1"
          >
            TRS DEBT SWAP ACTIVE • RETURN SHIELDED
          </button>
        )}
      </div>

    </div>
  );
}
