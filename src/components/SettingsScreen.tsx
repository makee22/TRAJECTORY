import React from 'react';
import { Settings, Shield, Bell, Volume2, Globe, FileText, Info, LogOut } from 'lucide-react';

interface SettingsScreenProps {
  biometricsEnabled: boolean;
  setBiometricsEnabled: (val: boolean) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (val: boolean) => void;
  voiceModeEnabled: boolean;
  setVoiceModeEnabled: (val: boolean) => void;
  systemLanguage: string;
  setSystemLanguage: (val: string) => void;
  activeSubscriptionTier: string;
  onResetEcosystem: () => void;
}

export default function SettingsScreen({
  biometricsEnabled,
  setBiometricsEnabled,
  notificationsEnabled,
  setNotificationsEnabled,
  voiceModeEnabled,
  setVoiceModeEnabled,
  systemLanguage,
  setSystemLanguage,
  activeSubscriptionTier,
  onResetEcosystem
}: SettingsScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Workspace Profile
            </span>
            <span className="text-[9px] text-slate-500 font-mono font-bold">VER 4.12.0</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            <Settings className="w-5 h-5 text-[#00D4B4]" /> Security Settings
          </h2>
          <p className="text-[10px] text-slate-400">
            Customize face biometrics, alerts, and regional language preferences.
          </p>
        </div>

        {/* User Account Tier Badge */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[8px] font-bold text-slate-400 block font-mono">WORKSPACE DEPLOYMENT</span>
            <p className="text-sm font-bold text-white">Alex Vance Portfolio</p>
            <p className="text-[10px] text-[#00D4B4] font-mono font-medium">Trajectory {activeSubscriptionTier} Active</p>
          </div>
          <span className="text-[10px] font-bold bg-[#00D4B4]/10 text-[#00D4B4] border border-[#00D4B4]/20 px-2 py-1 rounded">
            AUTHORIZED
          </span>
        </div>

        {/* Security / Toggle options */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-4">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Preferences</span>
          
          {/* Biometrics */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
                <Shield className="w-4 h-4 text-[#00D4B4]" />
              </div>
              <div className="space-y-0.5 text-left">
                <p className="text-xs font-bold">FaceID Biometrics</p>
                <p className="text-[9px] text-slate-400">Secure login identification.</p>
              </div>
            </div>
            <button
              onClick={() => setBiometricsEnabled(!biometricsEnabled)}
              className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer relative ${
                biometricsEnabled ? 'bg-[#00D4B4]' : 'bg-slate-800'
              }`}
            >
              <div className={`w-4.5 h-4.5 bg-[#0A0D14] rounded-full transition-transform ${
                biometricsEnabled ? 'translate-x-4.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
                <Bell className="w-4 h-4 text-[#00D4B4]" />
              </div>
              <div className="space-y-0.5 text-left">
                <p className="text-xs font-bold">System Alerts</p>
                <p className="text-[9px] text-slate-400">SMS / Push notifications on trajectory updates.</p>
              </div>
            </div>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer relative ${
                notificationsEnabled ? 'bg-[#00D4B4]' : 'bg-slate-800'
              }`}
            >
              <div className={`w-4.5 h-4.5 bg-[#0A0D14] rounded-full transition-transform ${
                notificationsEnabled ? 'translate-x-4.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Voice Prompt Mode */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
                <Volume2 className="w-4 h-4 text-[#00D4B4]" />
              </div>
              <div className="space-y-0.5 text-left">
                <p className="text-xs font-bold">Voice updates</p>
                <p className="text-[9px] text-slate-400">Speech synthesizer audio on forecast changes.</p>
              </div>
            </div>
            <button
              onClick={() => setVoiceModeEnabled(!voiceModeEnabled)}
              className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer relative ${
                voiceModeEnabled ? 'bg-[#00D4B4]' : 'bg-slate-800'
              }`}
            >
              <div className={`w-4.5 h-4.5 bg-[#0A0D14] rounded-full transition-transform ${
                voiceModeEnabled ? 'translate-x-4.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Languages Selector */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
                <Globe className="w-4 h-4 text-slate-400" />
              </div>
              <div className="space-y-0.5 text-left">
                <p className="text-xs font-bold">System Language</p>
                <p className="text-[9px] text-slate-400">Localization preferences overrides.</p>
              </div>
            </div>
            <select
              value={systemLanguage}
              onChange={(e) => setSystemLanguage(e.target.value)}
              className="bg-slate-800 text-xs font-bold px-2 py-1 border border-slate-700/80 rounded-lg text-slate-200 outline-none"
            >
              <option value="English">English</option>
              <option value="German">German</option>
              <option value="Spanish">Spanish</option>
              <option value="Japanese">Japanese</option>
            </select>
          </div>
        </div>

        {/* Compliance and Legals */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3.5">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Compliance & Legal</span>
          
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <FileText className="w-4 h-4 text-slate-500" />
              <span className="font-semibold">Terms of Protection & Privacy Policy</span>
            </div>
            <span className="material-symbols-outlined text-sm text-slate-500">chevron_right</span>
          </div>

          <div className="flex justify-between items-center text-xs pt-2.5 border-t border-slate-850">
            <div className="flex items-center gap-2 text-slate-300">
              <Info className="w-4 h-4 text-slate-500" />
              <span className="font-semibold">About Trajectory Network</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono font-bold">V4.12 SECURE</span>
          </div>
        </div>

        {/* Sign out bottom button */}
        <div className="pt-2">
          <button
            onClick={onResetEcosystem}
            className="w-full bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/20 text-rose-400 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 active:scale-95"
          >
            <LogOut className="w-4 h-4" /> Reset Simulator Data
          </button>
        </div>

      </div>
    </div>
  );
}
