import React from 'react';
import { Landmark, TrendingUp, RefreshCw, FileSpreadsheet, ChevronRight, PieChart } from 'lucide-react';
import { INITIAL_ASSETS } from '../data';

interface AssetsBreakdownScreenProps {
  onGenerateReport: () => void;
  onSetScreen: (id: number) => void;
}

export default function AssetsBreakdownScreen({
  onGenerateReport,
  onSetScreen
}: AssetsBreakdownScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white p-4 justify-between select-none font-sans">
      <div className="space-y-4 flex-grow flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-[9px] font-black tracking-widest text-[#00D4B4] font-mono bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded block w-fit">
            ASSET EXPOSURE REPORT
          </span>
          <h2 className="text-xl font-black text-white">$15,310,000</h2>
          <p className="text-[10px] text-slate-400 font-mono uppercase">
            TOTAL NET WORTH • Last updated Just now
          </p>
        </div>

        {/* Portfolio Distribution bar graph */}
        <div className="space-y-1.5 p-3.5 bg-slate-950 border border-slate-900 rounded-2xl">
          <div className="flex justify-between text-[8px] font-bold text-slate-500 font-mono uppercase tracking-wider">
            <span>Investments (62%)</span>
            <span>Property (28%)</span>
            <span>Cash (10%)</span>
          </div>
          
          <div className="w-full h-2.5 bg-slate-800 rounded-full flex overflow-hidden">
            <div className="h-full bg-[#00D4B4]" style={{ width: '62%' }}></div>
            <div className="h-full bg-blue-500" style={{ width: '28%' }}></div>
            <div className="h-full bg-amber-400" style={{ width: '10%' }}></div>
          </div>
        </div>

        {/* Assets Cards Scrollable List */}
        <div className="flex-grow overflow-y-auto pr-1 space-y-2 mt-1 hide-scrollbar">
          {INITIAL_ASSETS.map(asset => {
            return (
              <div
                key={asset.id}
                className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex justify-between items-center text-xs text-left"
              >
                <div className="space-y-0.5 max-w-[65%] shrink-0">
                  <p className="font-bold text-slate-100 tracking-tight leading-tight truncate">{asset.name}</p>
                  <p className="text-[9px] text-slate-400 font-mono truncate">{asset.subText}</p>
                </div>

                {/* Sparkling SVG path */}
                <div className="w-14 h-6 opacity-60">
                  <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                    <path 
                      d={`M0,30 Q25,25 50,${25 - Math.random() * 15} T100,5`}
                      fill="none" 
                      stroke="#00D4B4" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-mono font-bold text-slate-200 text-xs">
                    ${asset.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <span className="text-[9.5px] text-[#00D4B4] font-mono font-bold">
                    +{asset.changeRate}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Button PDF trigger */}
      <div className="pt-2 pb-2">
        <button
          onClick={onGenerateReport}
          className="w-full py-3.5 bg-[#00D4B4] hover:bg-[#00B494] text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-slate-950" /> Generate Excel Exposure Report
        </button>
      </div>
    </div>
  );
}
