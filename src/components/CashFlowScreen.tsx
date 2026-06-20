import React, { useState } from 'react';
import { Landmark, ArrowUpRight, ArrowDownRight, Plus, HelpCircle, AlertCircle, Sparkles } from 'lucide-react';

interface Transaction {
  id: string;
  name: string;
  type: string;
  date: string;
  amount: number;
}

interface CashFlowScreenProps {
  currentMonthlySurplus: number;
  totalIncome: number;
  luxuryLifestyle: number;
  setLuxuryLifestyle: (val: number) => void;
  operatingExpenses: number;
  setOperatingExpenses: (val: number) => void;
  debtOptimized: boolean;
  transactions: Transaction[];
  onAddTransaction: (name: string, amount: number, type: 'Income' | 'Expense') => void;
  onDeploySurplus: () => void;
  onCancelSubscriptions: () => void;
}

export default function CashFlowScreen({
  currentMonthlySurplus,
  totalIncome,
  luxuryLifestyle,
  setLuxuryLifestyle,
  operatingExpenses,
  setOperatingExpenses,
  debtOptimized,
  transactions,
  onAddTransaction,
  onDeploySurplus,
  onCancelSubscriptions
}: CashFlowScreenProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTxName, setNewTxName] = useState('');
  const [newTxAmount, setNewTxAmount] = useState('');
  const [newTxType, setNewTxType] = useState<'Income' | 'Expense'>('Expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTxName.trim() || !newTxAmount) return;
    onAddTransaction(newTxName.trim(), parseFloat(newTxAmount), newTxType);
    setNewTxName('');
    setNewTxAmount('');
    setShowAddForm(false);
  };

  const calculatedDebt = debtOptimized ? 980 : 3500;
  // Calculate total monthly outflow dynamically based on slider values and active state
  const totalOutflows = luxuryLifestyle + operatingExpenses + calculatedDebt;
  const dynamicallyAdjustedSurplus = totalIncome - totalOutflows;

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Dynamic Surplus Display */}
        <div className="space-y-1">
          <span className="text-[8px] font-bold text-slate-400 tracking-widest font-mono uppercase block">
            Net Monthly Cash Flow Surplus
          </span>
          <div className="text-3xl font-mono font-bold text-white tracking-tight leading-none">
            +${dynamicallyAdjustedSurplus.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="inline-block text-[9px] font-bold text-[#00D4B4] bg-[#00D4B4]/10 border border-[#00D4B4]/20 rounded-full px-2 py-0.5">
              +12.4% vs last mo
            </span>
            <span className="text-[9px] text-slate-400">Velocity Synchronized</span>
          </div>
        </div>

        {/* Mini Arc Curve SVG */}
        <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <div className="flex justify-between items-center text-[8px] font-bold text-slate-500 font-mono uppercase tracking-wider mb-2">
            <span>Flow Convergence Profile</span>
            <span className="text-[#00D4B4]">Optimized Strategy</span>
          </div>
          <div className="h-10 flex items-end">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0,18 L20,16 L40,17 L60,11 L80,12 L100,2" fill="none" stroke="rgba(0, 212, 180, 0.15)" strokeWidth="3" strokeLinecap="round" />
              <path d="M0,18 L20,16 L40,17 L60,11 L80,12 L100,2" fill="none" stroke="#00D4B4" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Dynamic sliders representing outflows */}
        <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-4">
          <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Outflow Allocation Controls</span>
          
          {/* Luxury slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Luxury Lifestyle</span>
              <span className="font-semibold font-mono text-white">${luxuryLifestyle.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="500" 
              max="6000" 
              step="100"
              value={luxuryLifestyle}
              onChange={(e) => setLuxuryLifestyle(parseInt(e.target.value))}
              className="w-full accent-[#00D4B4] h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Debt slider (ReadOnly context, optimized vs base) */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <div className="flex items-center gap-1">
                <span className="text-slate-400 font-medium">Debt Interest Drains</span>
                {debtOptimized && (
                  <span className="bg-[#00D4B4]/10 text-[#00D4B4] text-[8px] px-1 rounded uppercase font-mono font-bold">Optimized</span>
                )}
              </div>
              <span className={`font-semibold font-mono ${debtOptimized ? 'text-emerald-400' : 'text-red-400'}`}>
                ${calculatedDebt.toLocaleString()}
              </span>
            </div>
            <div className="h-1 bg-slate-850 rounded-full overflow-hidden">
              <div className={`h-full ${debtOptimized ? 'bg-emerald-500' : 'bg-red-400'}`} style={{ width: debtOptimized ? '15%' : '52%' }}></div>
            </div>
          </div>

          {/* Operating sliders */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Operating Expenses</span>
              <span className="font-semibold font-mono text-white">${operatingExpenses.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="2000" 
              max="10050" 
              step="250"
              value={operatingExpenses}
              onChange={(e) => setOperatingExpenses(parseInt(e.target.value))}
              className="w-full accent-[#00D4B4] h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Suggestion actions */}
        <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold leading-tight">
          <button 
            onClick={onCancelSubscriptions}
            className="p-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 rounded-xl flex flex-col justify-between items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <span className="text-[10px] text-[#00D4B4] uppercase tracking-wider font-mono">Cancel Subs</span>
            <span className="text-[9px] text-slate-500 font-normal leading-normal">Shave redundant software subscriptions.</span>
          </button>
          
          <button 
            onClick={onDeploySurplus}
            className="p-3 bg-[#00D4B4]/10 hover:bg-[#00D4B4]/15 border border-[#00D4B4]/20 text-[#00D4B4] rounded-xl flex flex-col justify-between items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <span className="text-[10px] uppercase tracking-wider font-mono flex items-center gap-1"><Sparkles className="w-3 h-3 shrink-0" /> Deploy surplus</span>
            <span className="text-[9px] text-emerald-300 font-normal leading-normal">Route active cash into core assets yields.</span>
          </button>
        </div>

        {/* Transaction Adding & Log List */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase font-mono block">Actionable Flow Logs</span>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-6 h-6 rounded-lg bg-[#00D4B4]/10 hover:bg-[#00D4B4]/20 flex items-center justify-center text-[#00D4B4] border border-[#00D4B4]/25 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add Form Inline */}
          {showAddForm && (
            <form onSubmit={handleSubmit} className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <span className="text-[8px] font-bold text-slate-400 font-mono tracking-wider block uppercase">Log Custom Stream Transaction</span>
              
              <div className="space-y-1.5">
                <input 
                  type="text" 
                  placeholder="e.g. Consulting Invoice"
                  value={newTxName}
                  onChange={(e) => setNewTxName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00D4B4]"
                  required
                />
                
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    placeholder="Amount $"
                    value={newTxAmount}
                    onChange={(e) => setNewTxAmount(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00D4B4]"
                    required
                  />
                  <select
                    value={newTxType}
                    onChange={(e) => setNewTxType(e.target.value as 'Income' | 'Expense')}
                    className="bg-slate-950 border border-slate-850 rounded-xl px-2 py-2 text-xs text-slate-300 focus:outline-none"
                  >
                    <option value="Expense">Expense (-)</option>
                    <option value="Income">Income (+)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 text-xs">
                <button type="submit" className="flex-1 bg-[#00D4B4] py-1.5 rounded-lg text-slate-950 font-bold uppercase tracking-wider cursor-pointer">
                  Add Stream
                </button>
                <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 bg-slate-800 py-1.5 rounded-lg text-slate-400 font-bold uppercase tracking-wider cursor-pointer">
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Transaction List */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl divide-y divide-slate-800/70 overflow-hidden text-xs">
            {transactions.map((tx) => {
              const isIncome = tx.amount > 0;
              return (
                <div key={tx.id} className="p-3 flex items-center justify-between">
                  <div>
                    <p className="font-bold tracking-tight text-white">{tx.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{tx.type} • {tx.date}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-mono font-bold ${isIncome ? 'text-emerald-400' : 'text-slate-300'}`}>
                      {isIncome ? `+$${tx.amount.toLocaleString()}` : `-$${Math.abs(tx.amount).toLocaleString()}`}
                    </span>
                    {isIncome ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
