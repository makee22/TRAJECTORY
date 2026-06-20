import React from 'react';
import { ShieldAlert, AlertTriangle, Info, Bell, ShieldOff, Check, X, Shield, Activity } from 'lucide-react';
import { AlertNotification } from '../types';

interface AlertsHubScreenProps {
  alerts: AlertNotification[];
  onExecuteTrade: () => void;
  onBlockSingapore: () => void;
  onDismiss: (id: string) => void;
  semiconductorRebalanced: boolean;
  singaporeAccessBlocked: boolean;
}

export default function AlertsHubScreen({
  alerts,
  onExecuteTrade,
  onBlockSingapore,
  onDismiss,
  semiconductorRebalanced,
  singaporeAccessBlocked
}: AlertsHubScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2 py-0.5 rounded">
              ALERTS & COMMANDS
            </span>
            <span className="text-[9px] text-slate-500 font-mono font-bold uppercase">
              DATA FIDELITY: 98.4%
            </span>
          </div>
          <h2 className="text-xl font-black text-white">Alerts</h2>
          <p className="text-[10px] text-slate-400">
            Actionable insights and system protocols synchronized across your capital network.
          </p>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 mt-2 hide-scrollbar">
          
          {/* Custom Alpha Tech Pivot alert */}
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-amber-400 font-mono font-bold text-[9px] flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-amber-500" /> INTELLIGENCE
              </span>
              <span className="text-[8px] text-slate-500 font-mono">2M AGO</span>
            </div>
            <p className="text-xs font-bold text-white leading-snug">Alpha Capture: Tech Sector Pivot</p>
            <p className="text-[10px] text-slate-400 leading-normal">
              Trajectory Engine detected a 4.2% deviation in semiconductor volatility. Rebalancing suggested for the High-Growth-24 portfolio.
            </p>
            <div className="flex gap-2 pt-1 font-mono text-[9px]">
              {semiconductorRebalanced ? (
                <span className="px-2 py-1 bg-emerald-500/10 text-[#00D4B4] border border-emerald-500/20 rounded font-bold uppercase w-full text-center">
                  ✓ Rebalanced Successfully
                </span>
              ) : (
                <>
                  <button 
                    onClick={onExecuteTrade}
                    className="flex-1 py-1.5 bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-black rounded uppercase cursor-pointer"
                  >
                    REBALANCE NOW
                  </button>
                  <button 
                    onClick={() => onDismiss('alert-1')}
                    className="px-2.5 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 rounded uppercase font-bold cursor-pointer"
                  >
                    DISMISS
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Custom Singapore breach alert */}
          <div className={`p-4 rounded-2xl border transition-all ${
            singaporeAccessBlocked 
              ? 'border-emerald-500/20 bg-emerald-950/5' 
              : 'border-rose-500/30 bg-rose-500/5'
          } space-y-2`}>
            <div className="flex justify-between items-center font-mono">
              <span className={`text-[9px] font-bold flex items-center gap-1 ${
                singaporeAccessBlocked ? 'text-[#00D4B4]' : 'text-rose-450 text-rose-400'
              }`}>
                <Shield className="w-3.5 h-3.5" /> SECURITY DISPATCH
              </span>
              <span className="text-[8px] text-slate-500">JUST NOW</span>
            </div>
            <p className="text-xs font-bold text-white">Singapore Access point Detected</p>
            <p className="text-[10px] text-slate-400 leading-normal">
              A new access point was identified in Singapore via a secure terminal. Was this you?
            </p>
            
            <div className="flex gap-2 pt-1 font-mono text-[9px]">
              {singaporeAccessBlocked ? (
                <span className="px-2 py-1.5 bg-[#00D4B4]/10 text-[#00D4B4] rounded uppercase font-bold w-full text-center border border-[#00D4B4]/20">
                  ⚡ Client device secured. Access Lock engaged.
                </span>
              ) : (
                <>
                  <button 
                    onClick={onBlockSingapore}
                    className="flex-1 py-2 bg-rose-500 hover:bg-rose-600 text-white font-black rounded uppercase cursor-pointer border border-rose-450"
                  >
                    SECURE DEVICE
                  </button>
                  <button 
                    onClick={() => onBlockSingapore()}
                    className="px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 rounded uppercase font-bold cursor-pointer"
                  >
                    AUTHORIZE
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Standard logs and news syncs */}
          <div className="p-3.5 bg-slate-900/40 border border-slate-800/60 rounded-xl flex items-start gap-2.5">
            <Bell className="w-4 h-4 text-[#00D4B4] mt-0.5 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-[8px] text-slate-500 font-mono block">SYSTEM LOG • 12H AGO</span>
              <p className="text-[11.5px] font-bold text-slate-200">Node Synchronization Complete</p>
              <p className="text-[10px] text-slate-400 leading-tight">All 4 offshore banking nodes are now synchronized. Real-time liquidity reporting is fully active.</p>
            </div>
          </div>

          <div className="p-3.5 bg-slate-900/40 border border-slate-800/60 rounded-xl flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-[8px] text-slate-500 font-mono block">CONCIERGE • 1D AGO</span>
              <p className="text-[11.5px] font-bold text-slate-200">Concierge Message</p>
              <p className="text-[10px] text-slate-400 leading-tight">Your private wealth advisor, Julian, has sent an updated quarterly strategy document for review.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
