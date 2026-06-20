import React from 'react';
import { Hexagon } from 'lucide-react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onTap: () => void;
}

export default function SplashScreen({ onTap }: SplashScreenProps) {
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 500);
    const timer2 = setTimeout(() => setStep(2), 1000);
    const timer3 = setTimeout(() => setStep(3), 1500);
    const timer4 = setTimeout(() => setStep(4), 2000);
    const timer5 = setTimeout(() => setStep(5), 2500);
    
    // Auto redirect when animation sequence completes (total ~3.5s)
    const redirectTimer = setTimeout(() => {
      onTap();
    }, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(redirectTimer);
    };
  }, [onTap]);

  return (
    <div 
      onClick={onTap}
      className="flex flex-col h-full bg-[#0A0D14] text-white p-6 justify-between items-center select-none cursor-pointer relative overflow-hidden font-sans"
    >
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#00D4B4]/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Defensive/Analytic Header tracker */}
      <div className="text-[8px] text-[#00D4B4] font-mono uppercase tracking-widest mt-2 font-bold animate-pulse">
        {step < 5 ? 'Analyzing Financial Trajectory' : 'Trajectory System Operational'}
      </div>

      {/* Emblem Frame Centerpiece */}
      <div className="flex flex-col items-center justify-center space-y-6 my-auto w-full max-w-xs relative">
        <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-2xl relative">
          {/* Hexagonal glowing mint core */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-[#00D4B4] flex items-center justify-center shadow-lg shadow-[#00D4B4]/20">
            <Hexagon className="w-9 h-9 text-slate-950 fill-slate-950/20" />
          </div>
          
          {/* Orbit spinner */}
          <div className="absolute inset-0 rounded-3xl border border-transparent border-t-[#00D4B4] animate-spin" style={{ animationDuration: '4s' }}></div>
        </div>

        {/* Corporate branding */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-black tracking-widest text-white uppercase font-mono">
            TRAJECTORY
          </h1>
          <p className="text-[10px] text-[#00D4B4] font-black tracking-widest uppercase font-mono">
            SEE WHERE YOUR FINANCIAL LIFE IS HEADING
          </p>
        </div>

        {/* Elegant Interactive Calibration Checklist Box */}
        <div className="w-full bg-slate-900/60 border border-slate-850 rounded-2xl p-4 mr-0 space-y-2.5 font-mono text-[9px] text-left shadow-lg">
          <p className="text-[7.5px] text-slate-500 font-bold uppercase tracking-wider pb-1.5 border-b border-slate-800/40 block leading-tight text-center">
            Calibrating Personal Future Pathways
          </p>
          
          <div className="space-y-2">
            {/* Step 1 */}
            <div className="flex items-center justify-between">
              <span className={step >= 1 ? 'text-slate-200 font-semibold' : 'text-slate-500'}>
                Accounts Connected
              </span>
              <div className="w-4 h-4 flex items-center justify-end">
                {step >= 1 ? (
                  <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="text-[#00D4B4] font-bold">
                    ✓
                  </motion.span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4]/40 animate-ping"></span>
                )}
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-center justify-between">
              <span className={step >= 2 ? 'text-slate-200 font-semibold' : 'text-slate-500'}>
                Goals Loaded
              </span>
              <div className="w-4 h-4 flex items-center justify-end">
                {step >= 2 ? (
                  <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="text-[#00D4B4] font-bold">
                    ✓
                  </motion.span>
                ) : step === 1 ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4]/40 animate-ping"></span>
                ) : (
                  <span className="w-1 h-1 rounded-full bg-slate-800"></span>
                )}
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-center justify-between">
              <span className={step >= 3 ? 'text-slate-200 font-semibold' : 'text-slate-500'}>
                Forecast Updated
              </span>
              <div className="w-4 h-4 flex items-center justify-end">
                {step >= 3 ? (
                  <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="text-[#00D4B4] font-bold">
                    ✓
                  </motion.span>
                ) : step === 2 ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4]/40 animate-ping"></span>
                ) : (
                  <span className="w-1 h-1 rounded-full bg-slate-800"></span>
                )}
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-center justify-between">
              <span className={step >= 4 ? 'text-slate-200 font-semibold' : 'text-slate-500'}>
                Opportunities Analyzed
              </span>
              <div className="w-4 h-4 flex items-center justify-end">
                {step >= 4 ? (
                  <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="text-[#00D4B4] font-bold">
                    ✓
                  </motion.span>
                ) : step === 3 ? (
                   <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4]/40 animate-ping"></span>
                ) : (
                  <span className="w-1 h-1 rounded-full bg-slate-800"></span>
                )}
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex items-center justify-between">
              <span className={step >= 5 ? 'text-slate-200 font-semibold font-bold text-[#00D4B4]' : 'text-slate-500'}>
                Trajectory Ready
              </span>
              <div className="w-4 h-4 flex items-center justify-end">
                {step >= 5 ? (
                  <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="text-[#00D4B4] font-extrabold text-[10px]">
                    ✓
                  </motion.span>
                ) : step === 4 ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4B4]/40 animate-ping"></span>
                ) : (
                  <span className="w-1 h-1 rounded-full bg-slate-800"></span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate slogan footer */}
      <div className="text-center space-y-1 pb-4">
        <p className="text-[11px] font-bold text-slate-300 font-sans">
          Smarter Insights. Stronger Future.
        </p>
        <p className="text-[8px] text-slate-500 font-mono uppercase tracking-widest">
          {step < 4 ? 'TAP ANYWHERE TO SKIP INTRO' : 'ENTERING PORTAL'}
        </p>
      </div>
    </div>
  );
}
