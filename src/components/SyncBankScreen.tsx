import React, { useState } from 'react';
import { Search, ShieldAlert, Landmark, ChevronRight, CheckCircle2, RefreshCw, Key, ArrowRight } from 'lucide-react';
import { BANK_INSTITUTIONS } from '../data';
import { BankInstitution } from '../types';

interface SyncBankScreenProps {
  onSelectBank: (bank: BankInstitution) => void;
  onPlaidConnect: () => void;
}

export default function SyncBankScreen({ onSelectBank, onPlaidConnect }: SyncBankScreenProps) {
  const [bankSearch, setBankSearch] = useState('');
  const [connectSimulatorStatus, setConnectSimulatorStatus] = useState<'IDLE' | 'SYNCING' | 'CONNECTED'>('CONNECTED'); // Start synced to show the V5 core values automatically
  const [successAnimation, setSuccessAnimation] = useState(false);

  const filteredBanks = BANK_INSTITUTIONS.filter(bank =>
    bank.name.toLowerCase().includes(bankSearch.toLowerCase())
  );

  const handleSimulateHandshake = () => {
    setConnectSimulatorStatus('SYNCING');
    setTimeout(() => {
      setConnectSimulatorStatus('CONNECTED');
      setSuccessAnimation(true);
      setTimeout(() => {
        setSuccessAnimation(false);
      }, 3000);
    }, 2000);
  };

  const handleResetSim = () => {
    setConnectSimulatorStatus('IDLE');
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-5 justify-between select-none font-sans">
      <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono uppercase bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2 py-0.5 rounded block w-fit">
              PLAID DATA FOUNDATION (PHASE V5)
            </span>
            <span className="text-[8px] font-bold text-slate-500 font-mono">SECURED • READ-ONLY</span>
          </div>
          <h2 className="text-xl font-black text-white leading-tight">Verified Financial Pipeline</h2>
          <p className="text-[10px] text-slate-400">
            Automate your trajectory. Real banking databases pull credentials securely with absolute zero manual entry.
          </p>
        </div>

        {connectSimulatorStatus === 'CONNECTED' ? (
          /* ACTIVE SECURE DATABASE PORTAL */
          <div className="flex-grow flex flex-col justify-between overflow-hidden gap-3">
            
            {/* Live Pipeline Status Banner */}
            <div className={`p-2.5 bg-emerald-950/20 border ${successAnimation ? 'border-emerald-500/50 animate-bounce' : 'border-emerald-900/30'} rounded-xl flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[9px] font-mono uppercase text-emerald-400 font-extrabold tracking-wider">
                  PLAID PIPELINE ACTIVE • 100% SECURE
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[8.5px] text-slate-500 font-mono uppercase">Synced Just Now</span>
                <RefreshCw className="w-2.5 h-2.5 text-emerald-400 animate-spin-slow cursor-pointer" onClick={handleSimulateHandshake} />
              </div>
            </div>

            {/* List of 5 Connected Account Types (Checking, Savings, Credit Cards, Loans, Investments) */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 hide-scrollbar">
              <span className="text-[7.5px] font-mono tracking-wider uppercase text-slate-500 block mb-1">
                INGESTED ACCOUNTS & INVENTORY (NO MANUAL INPUT)
              </span>

              {/* Account 1: Checking */}
              <div className="p-3 bg-slate-900/50 border border-slate-850 rounded-xl flex justify-between items-center hover:border-slate-800 transition-all">
                <div className="space-y-0.5 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.25 bg-[#114a82]/20 border border-[#114a82]/30 text-sky-400 rounded">CHASE *499</span>
                    <span className="text-[8px] bg-slate-950/80 text-slate-400 border border-slate-900 px-1 py-0.25 rounded uppercase font-mono">Checking</span>
                  </div>
                  <p className="text-[9.5px] font-bold text-slate-200">Chase Core Premier Cash</p>
                  <p className="text-[8px] text-slate-500 font-mono">Daily Ingestion • Balance History Track Active</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black font-mono text-white">$1,420,100</p>
                  <p className="text-[7.5px] text-emerald-400 font-mono tracking-tighter">0.05% APR • (Idle Reserve Hazard)</p>
                </div>
              </div>

              {/* Account 2: Savings */}
              <div className="p-3 bg-slate-900/50 border border-slate-850 rounded-xl flex justify-between items-center hover:border-slate-800 transition-all">
                <div className="space-y-0.5 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.25 bg-red-950/20 border border-red-900/30 text-rose-400 rounded">BofA *922</span>
                    <span className="text-[8px] bg-slate-950/80 text-slate-400 border border-slate-900 px-1 py-0.25 rounded uppercase font-mono">Savings</span>
                  </div>
                  <p className="text-[9.5px] font-bold text-slate-200">Bank of America Growth</p>
                  <p className="text-[8px] text-slate-500 font-mono">Idle Cash Scanner Connected • 24h Auto-Sync</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black font-mono text-white">$2,154,350</p>
                  <p className="text-[7.5px] text-amber-500 font-mono tracking-tighter">0.01% APR • (Underpriced Yield)</p>
                </div>
              </div>

              {/* Account 3: Investments */}
              <div className="p-3 bg-slate-900/50 border border-slate-850 rounded-xl flex justify-between items-center hover:border-slate-800 transition-all">
                <div className="space-y-0.5 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.25 bg-amber-950/20 border border-amber-900/30 text-amber-400 rounded">FIDELITY *344</span>
                    <span className="text-[8px] bg-slate-950/80 text-slate-400 border border-slate-900 px-1 py-0.25 rounded uppercase font-mono">Investments</span>
                  </div>
                  <p className="text-[9.5px] font-bold text-slate-200">Fidelity Active Alpha Trust</p>
                  <p className="text-[8px] text-slate-500 font-mono">Employer Match Gap Ingest Sourced</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black font-mono text-white">$1,318,000</p>
                  <p className="text-[7.5px] text-[#00D4B4] font-mono tracking-tighter">Equity & Index Pool Target</p>
                </div>
              </div>

              {/* Account 4: Credit Cards */}
              <div className="p-3 bg-slate-900/50 border border-slate-850 rounded-xl flex justify-between items-center hover:border-slate-800 transition-all">
                <div className="space-y-0.5 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.25 bg-blue-950/20 border border-blue-900/30 text-blue-400 rounded">CHASE *123</span>
                    <span className="text-[8px] bg-slate-950/80 text-rose-450 text-rose-400 border border-slate-900 px-1 py-0.25 rounded uppercase font-mono">Liability</span>
                  </div>
                  <p className="text-[9.5px] font-bold text-slate-200">Sapphire Card Outflow Drag</p>
                  <p className="text-[8px] text-slate-500 font-mono">Active APR Ingestion • Subscription Sweeper Linked</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black font-mono text-rose-400">-$12,450</p>
                  <p className="text-[7.5px] text-rose-400 font-mono tracking-tighter">24.5% Variable APR Drag</p>
                </div>
              </div>

              {/* Account 5: Loans */}
              <div className="p-3 bg-slate-900/50 border border-slate-850 rounded-xl flex justify-between items-center hover:border-slate-800 transition-all">
                <div className="space-y-0.5 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.25 bg-purple-950/20 border border-purple-900/30 text-purple-400 rounded">ALLY *884</span>
                    <span className="text-[8px] bg-slate-950/80 text-[#9333EA] border border-slate-900 px-1 py-0.25 rounded uppercase font-mono">Auto Loan</span>
                  </div>
                  <p className="text-[9.5px] font-bold text-slate-200">Sovereign Auto Finance Lien</p>
                  <p className="text-[8px] text-slate-500 font-mono">Plaid Lien Contract Checked Daily</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black font-mono text-rose-400">-$28,100</p>
                  <p className="text-[7.5px] text-rose-400 font-mono tracking-tighter">8.7% Fixed APR Drag</p>
                </div>
              </div>

            </div>

            {/* Direct transition CTA to Intelligence feed scan */}
            <div className="space-y-2.5 pt-2">
              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900 flex justify-between items-center">
                <div className="space-y-0.5 text-left">
                  <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block">AUTONOMOUS CRAWLER HARVESTING</span>
                  <p className="text-[10px] text-slate-300">Continuous scans found <strong>$12,400</strong> opportunities!</p>
                </div>
                <button 
                  onClick={() => {
                    onPlaidConnect();
                  }}
                  className="p-2 bg-gradient-to-r from-emerald-500 to-[#00D4B4] hover:brightness-110 text-slate-950 text-[10px] font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center gap-1 transition-all"
                >
                  Inspect Scanners <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleResetSim}
                className="w-full py-2.5 border border-slate-800 text-slate-400 hover:text-white font-bold text-[9px] uppercase tracking-wider rounded-xl transition-all text-center cursor-pointer"
              >
                disconnect current credentials pipeline
              </button>
            </div>

          </div>
        ) : (
          /* SEARCHABLE PLIAD BANK LIST (FOR INITIAL CONNECTIONS OR ADDING ASSETS) */
          <>
            {/* Live Search bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search for your institution..."
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                className="w-full bg-slate-950/85 border border-slate-900 focus:border-[#00D4B4]/50 focus:outline-none rounded-xl py-2.5 pl-9 pr-4 text-xs font-mono text-white placeholder-slate-500"
              />
            </div>

            {/* Bank Grid Grid list */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-2 mt-2 hide-scrollbar w-full">
              <div className="grid grid-cols-2 gap-2">
                {filteredBanks.map(bank => (
                  <button
                    key={bank.id}
                    onClick={() => onSelectBank(bank)}
                    className="p-3 rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 hover:border-slate-700 text-left transition-all flex flex-col justify-between h-20 relative overflow-hidden group cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded bg-white p-1 flex items-center justify-center shrink-0">
                      <img 
                        src={bank.logoUrl} 
                        alt={`${bank.name} visual identity`} 
                        referrerPolicy="no-referrer"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="flex justify-between items-end mt-1.5 w-full">
                      <span className="text-[9.5px] font-bold font-mono tracking-tight text-slate-200">
                        {bank.name}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>

              {filteredBanks.length === 0 && (
                <div className="text-center py-8 text-xs text-slate-500 font-mono">
                  No matching institutions found on system.
                </div>
              )}
            </div>

            {/* Primary Connect CTA */}
            <div className="space-y-3 pt-3">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-[9.5px] text-slate-500 font-mono flex items-center gap-2 text-left">
                <ShieldAlert className="w-4 h-4 text-[#00D4B4] shrink-0" />
                <span>Plaid network connects standard feeds & balances. Client liabilities will ingest automatically under AES-256 shields.</span>
              </div>

              <button
                onClick={handleSimulateHandshake}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-[#00D4B4] text-slate-950 font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Landmark className="w-4 h-4 text-slate-950" /> Connect via Plaid Secure Link
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

