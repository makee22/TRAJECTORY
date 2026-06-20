/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BANK_INSTITUTIONS } from '../data';
import { BankInstitution } from '../types';

interface AccountSyncModalProps {
  onDismiss: () => void;
  onSyncComplete: (bankName: string) => void;
}

export default function AccountSyncModal({ onDismiss, onSyncComplete }: AccountSyncModalProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedInst, setSelectedInst] = useState<BankInstitution | null>(null);
  const [syncingState, setSyncingState] = useState<'IDLE' | 'AUTHORIZING' | 'SUCCESS'>('IDLE');
  const [accountNo, setAccountNo] = useState<string>('');
  const [passcode, setPasscode] = useState<string>('');

  const filteredBanks = BANK_INSTITUTIONS.filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startConnection = (bank: BankInstitution) => {
    setSelectedInst(bank);
    setSyncingState('IDLE');
  };

  const executeHandshake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountNo || !passcode) {
      alert("Please enter credentials to simulate the Plaid AES-256 secure handshake.");
      return;
    }
    setSyncingState('AUTHORIZING');
    setTimeout(() => {
      setSyncingState('SUCCESS');
      setTimeout(() => {
        onSyncComplete(selectedInst?.name || 'External Account');
        onDismiss();
      }, 1500);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden border border-slate-200/50 shadow-2xl animate-fade-in relative">
        
        {/* Decorative background glows */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00D4B4]/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-accent-mint text-xl font-bold">lock</span>
            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest font-mono">
              PLAID SECURE NETWORK LINK
            </span>
          </div>
          <button 
            type="button" 
            onClick={onDismiss}
            className="w-8 h-8 rounded-full hover:bg-slate-200 flex items-center justify-center cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-slate-500 text-lg">close</span>
          </button>
        </div>

        {/* Modal content */}
        <div className="p-6">
          {selectedInst === null ? (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-extrabold text-primary-dark">Sync Your Accounts</h3>
                <p className="text-xs text-slate-medium">
                  Aggregate your accounts into a single trajectory-tracked dashboard. Safe, private, and instantaneous.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">
                  search
                </span>
                <input 
                  type="text"
                  placeholder="Search over 12,000+ institutions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm text-primary-dark focus:outline-none focus:border-accent-mint focus:ring-1 focus:ring-accent-mint transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Grid of bank options */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-60 overflow-y-auto pr-1">
                {filteredBanks.map(bank => (
                  <button
                    key={bank.id}
                    onClick={() => startConnection(bank)}
                    className="glass-panel group p-4 rounded-xl flex flex-col items-center justify-center gap-3 border border-slate-200/60 hover:border-accent-mint hover:bg-slate-50/50 transition-all cursor-pointer active:scale-95"
                  >
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden border border-slate-100 p-1 bg-white">
                      <img 
                        src={bank.logoUrl} 
                        alt={bank.name} 
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-contain group-hover:scale-105 transition-all"
                      />
                    </div>
                    <span className="text-[9px] font-extrabold text-slate-500 group-hover:text-primary-dark tracking-wide truncate max-w-full">
                      {bank.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#475569]">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-emerald-500">verified_user</span>
                  <span>FCA REGULATED</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-accent-mint">policy</span>
                  <span>GDPR COMPLIANT</span>
                </div>
              </div>
            </div>
          ) : (
            /* Authentication and handshake screens */
            <div className="space-y-6">
              {syncingState === 'IDLE' && (
                <form onSubmit={executeHandshake} className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <img 
                      src={selectedInst.logoUrl} 
                      alt={selectedInst.name} 
                      className="w-10 h-10 object-contain rounded bg-white p-1"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A]">{selectedInst.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">SECURE INTEGRATION CHANNEL</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-slate-medium">
                      Authorize PLAID secure pipeline connection. Your private data is never shared.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                        User Pin / Account Identifier
                      </label>
                      <input 
                        type="text"
                        placeholder="e.g. alex_vance_92"
                        value={accountNo}
                        onChange={(e) => setAccountNo(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-accent-mint focus:ring-1 focus:ring-accent-mint"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                        Secure Authentication Password
                      </label>
                      <input 
                        type="password"
                        placeholder="••••••••"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-accent-mint focus:ring-1 focus:ring-accent-mint"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedInst(null)}
                      className="flex-1 py-3 text-center border border-slate-200 rounded-xl text-xs font-bold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                    >
                      Choose Other
                    </button>
                    <button
                      type="submit"
                      className="flex-[2] py-3 text-center rounded-xl bg-accent-mint text-white text-xs font-bold uppercase tracking-wider hover:brightness-105 cursor-pointer active:scale-95 transition-all btn-glow-mint"
                    >
                      Initiate Handshake
                    </button>
                  </div>
                </form>
              )}

              {syncingState === 'AUTHORIZING' && (
                <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center animate-pulse">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-accent-mint border-t-transparent rounded-full animate-spin"></div>
                    <span className="material-symbols-outlined text-4xl text-accent-mint">sync_alt</span>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-[#0F172A]">Negotiating Secure Pipeline</h4>
                    <p className="text-xs text-slate-medium font-mono">
                      CONNECTING SECURELY WITH {selectedInst.name}...
                    </p>
                  </div>
                </div>
              )}

              {syncingState === 'SUCCESS' && (
                <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full border border-emerald-500/20 flex items-center justify-center text-emerald-500 animate-bounce">
                    <span className="material-symbols-outlined text-4xl font-extrabold">verified</span>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-[#0F172A] uppercase">Pipeline Established</h4>
                    <p className="text-xs text-emerald-500 font-bold font-mono">
                      MOMENTUM VELOCITY SYNCED FOR {selectedInst.name}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
