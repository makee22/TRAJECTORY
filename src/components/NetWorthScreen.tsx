import React, { useState } from 'react';
import { Landmark, ShieldCheck, RefreshCw, Layers, Plus, ChevronRight, HelpCircle } from 'lucide-react';
import AccountSyncModal from './AccountSyncModal';

interface BankAccount {
  id: string;
  name: string;
  balance: number;
  lastSynced: string;
}

interface NetWorthScreenProps {
  verifiedBalance: number;
  linkedAccounts: BankAccount[];
  onAddNewAccount: (bankName: string, balance: number) => void;
  onSetScreen: (screenId: number) => void;
}

export default function NetWorthScreen({
  verifiedBalance,
  linkedAccounts,
  onAddNewAccount,
  onSetScreen
}: NetWorthScreenProps) {
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [syncingIndicator, setSyncingIndicator] = useState(false);

  // Trigger a fake sync pulse for visual polish
  const handleRefreshPulse = () => {
    setSyncingIndicator(true);
    setTimeout(() => {
      setSyncingIndicator(false);
    }, 1200);
  };

  const handleSyncComplete = (bankName: string) => {
    // Generate a beautiful randomized high value for the Plaid synced account balance
    const simulatedAccountAssets = Math.floor(Math.random() * (450000 - 120000 + 1)) + 120000;
    onAddNewAccount(bankName, simulatedAccountAssets);
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Verified Balance Block */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Certified Net Worth
            </span>
            <button
              onClick={handleRefreshPulse}
              className={`p-1 hover:bg-slate-900 rounded transition-all cursor-pointer ${syncingIndicator ? 'animate-spin' : ''}`}
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#00D4B4]" />
            </button>
          </div>
          
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight leading-tight">
            ${verifiedBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
          
          <div className="flex items-center gap-1.5 mt-1">
            <span className="inline-block text-[9.5px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded px-1.5 py-0.5 font-mono uppercase">
              SECURE PLAID VERIFIED
            </span>
            <span className="text-[9px] text-slate-400">99.8% precision index</span>
          </div>
        </div>

        {/* Dynamic Connected Accounts List */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Linked Ecosystem Pipelines</span>
            <button
              onClick={() => setShowSyncModal(true)}
              className="text-[9px] font-bold text-[#00D4B4] hover:text-[#00B494] flex items-center gap-0.5 uppercase cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Sync Account
            </button>
          </div>

          <div className="space-y-1.5 text-xs">
            {linkedAccounts.map((acc) => (
              <div key={acc.id} className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-slate-800 text-slate-400 flex items-center justify-center font-bold font-mono">
                    {acc.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold tracking-tight text-white">{acc.name}</h5>
                    <p className="text-[9px] text-slate-500 font-mono">Plaid connection • Sync {acc.lastSynced}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-white block">${acc.balance.toLocaleString('en-US')}</span>
                  <span className="text-[8.5px] text-emerald-400 font-mono font-semibold uppercase tracking-wider">SECURE</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Atmospheric Liquidity Box */}
        <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#00D4B4]/5 rounded-full blur-2xl pointer-events-none"></div>
          <span className="text-[8px] font-black tracking-widest text-[#00D4B4] font-mono block uppercase mb-1">Ecosystem Liquidity Indicator</span>
          <p className="text-xs font-bold leading-snug">Liquidity Velocity Target Allocation</p>
          <p className="text-[10px] text-slate-400 leading-normal mt-1">
            Secure linkage parameters match 82% threshold bounds. Consolidating high draft rates unlocks $4.2k monthly capital index deployment.
          </p>
        </div>

      </div>

      {/* Button to sync plaid network */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-900">
        <button
          onClick={() => setShowSyncModal(true)}
          className="w-full bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 text-center flex items-center justify-center gap-1.5"
        >
          <Landmark className="w-4 h-4 text-slate-950 shrink-0" /> LINK ACCOUNT THROUGH PLAID
        </button>
      </div>

      {/* Embedded Modal display */}
      {showSyncModal && (
        <AccountSyncModal 
          onDismiss={() => setShowSyncModal(false)}
          onSyncComplete={handleSyncComplete}
        />
      )}

    </div>
  );
}
