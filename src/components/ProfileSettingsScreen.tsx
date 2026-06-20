import React from 'react';
import { User, ShieldAlert, Key, Globe, Shield, CreditCard, Sliders, LogOut, ChevronRight } from 'lucide-react';

interface ProfileSettingsScreenProps {
  onSignOut: () => void;
  onSetScreen: (id: number) => void;
}

export default function ProfileSettingsScreen({
  onSignOut,
  onSetScreen
}: ProfileSettingsScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <div className="space-y-4 flex-grow flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded block w-fit">
            MOMENTUM EXECUTIVE EXECUTIVE
          </span>
          <h2 className="text-xl font-black text-white">Alexander Vance</h2>
          <p className="text-[10px] text-slate-450 text-slate-400">
            Chartered Member • Elite Portfolio Account
          </p>
        </div>

        {/* Pro user card representation */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl space-y-3 relative overflow-hidden shadow-lg">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-[#00D4B4]/10 border border-[#00D4B4]/20 flex items-center justify-center text-[#00D4B4]">
            <CrownIcon className="w-4 h-4 text-[#00D4B4]" />
          </div>

          <div className="space-y-0.5">
            <span className="text-[8.5px] text-slate-500 font-mono block">Dynamic portfolio value</span>
            <p className="text-xl font-mono font-black text-white">$4,281,092.48</p>
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono pt-1 text-slate-400 border-t border-slate-800/80">
            <span>Security Index: <strong className="text-emerald-400 font-bold uppercase select-none">82 High</strong></span>
            <span>PRO LEVEL NODE</span>
          </div>
        </div>

        {/* Navigation settings links */}
        <div className="space-y-1.5 flex-grow overflow-y-auto mt-2 pr-1 hide-scrollbar">
          
          <button 
            onClick={() => onSetScreen(21)} // Systems general settings
            className="w-full p-3.5 bg-slate-950/50 hover:bg-slate-900 rounded-2xl border border-slate-900 flex items-center justify-between text-xs text-left cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-[#00D4B4]" />
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200">Personal Details</span>
                <p className="text-[9px] text-slate-500 font-mono uppercase">Update biometrics info</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-505 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button 
            onClick={() => onSetScreen(16)} // Alerts
            className="w-full p-3.5 bg-slate-950/50 hover:bg-slate-900 rounded-2xl border border-slate-900 flex items-center justify-between text-xs text-left cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-amber-400" />
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200">Security & Privacy</span>
                <p className="text-[9px] text-slate-500 font-mono uppercase">2 Key alerts synchronized</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-505 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button 
            onClick={() => onSetScreen(14)} // Connect Bank selector
            className="w-full p-3.5 bg-slate-950/50 hover:bg-slate-900 rounded-2xl border border-slate-900 flex items-center justify-between text-xs text-left cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-3">
              <CreditCard className="w-4 h-4 text-sky-400" />
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200">Connected Accounts</span>
                <p className="text-[9px] text-slate-500 font-mono uppercase">Plaid link status maps</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-505 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button 
            onClick={() => onSetScreen(21)} // General configs
            className="w-full p-3.5 bg-slate-950/50 hover:bg-slate-900 rounded-2xl border border-slate-900 flex items-center justify-between text-xs text-left cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-3">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200">App Preferences</span>
                <p className="text-[9px] text-slate-500 font-mono uppercase">Customize interface themes</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-505 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

        </div>
      </div>

      {/* Corporate logoff primary button */}
      <div className="pt-2 pb-2">
        <button
          onClick={onSignOut}
          className="w-full py-4.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 font-black text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-1.5 transition-all text-center cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Sign Out Global Account
        </button>
      </div>
    </div>
  );
}

function CrownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.24 19a2.72 2.75 0 0 0 2.24-2.75 2.73 2.75 0 0 0-2.24-2.75 2.73 2.75 0 0 0-2.24 2.75A2.72 2.75 0 0 0 2.24 19Z" />
      <path d="M6.22 17.5 3 3 12 10 21 3l-3.22 14.5Z" />
    </svg>
  );
}
