import React, { useState } from 'react';
import { 
  Search, ShieldAlert, Sparkles, AlertTriangle, ShieldCheck, TrendingUp, Compass, 
  HelpCircle, CheckCircle, Clock, Zap, RefreshCw, X, ChevronDown, Award, Trash2, ArrowRight
} from 'lucide-react';

interface Signal {
  id: string;
  category: 'Warning' | 'Opportunity' | 'Insight';
  title: string;
  source: string;
  description: string;
  dragImpact: string;
  riskProbability: string;
  status: 'Critical' | 'Pending' | 'Active' | 'Neutralized';
}

interface IntelligenceSignalsScreenProps {
  trsExecuted: boolean;
  onSetScreenAndRisk: (screenId: number, riskId: string) => void;
}

const BASE_SIGNALS: Signal[] = [
  {
    id: 'inflation-spike',
    category: 'Warning',
    title: 'Inflation Spike Threat',
    source: 'FOMC Ripple Engine',
    description: 'Underpriced inflation indicators detected triggering a 75 bps siphoned draft. Activating 24h total return swap is recommended.',
    dragImpact: '-$1,210',
    riskProbability: '94% High',
    status: 'Critical'
  },
  {
    id: 'sec-regulation',
    category: 'Warning',
    title: 'SEC Tech Regulation Ripple',
    source: 'Federal Compliance Crawler',
    description: 'Upcoming enforcement updates might impact high-growth VGT options values. Active hedge balancing is suggested.',
    dragImpact: '-$550',
    riskProbability: '45% Med',
    status: 'Pending'
  },
  {
    id: 'latam-fintech',
    category: 'Opportunity',
    title: 'LATAM Fintech Inflow Catalyst',
    source: 'Alpha Momentum Crawler',
    description: 'Sovereign fintech allocations show abnormal capital clustering in early-stage seed vectors. Alpha velocity multiplier triggered.',
    dragImpact: '+$4,500',
    riskProbability: '88% High',
    status: 'Active'
  },
  {
    id: 'oil-instability',
    category: 'Warning',
    title: 'OPEC Sovereign Instability',
    source: 'Geopolitics Sentinel',
    description: 'Middle East port transit disruptions trigger minor crude option hedging drafts.',
    dragImpact: '-$140',
    riskProbability: '12% Low',
    status: 'Neutralized'
  },
  {
    id: 'institutional-alignment',
    category: 'Insight',
    title: 'Institutional Whale Alliances',
    source: 'Whale Tracker API',
    description: 'Top-tier capital sovereign trusts matched 94% alignment targets on core aerospace holdings.',
    dragImpact: 'Neutral',
    riskProbability: 'N/A',
    status: 'Active'
  }
];

export default function IntelligenceSignalsScreen({
  trsExecuted,
  onSetScreenAndRisk
}: IntelligenceSignalsScreenProps) {
  // Navigation tabs for V5 & V5.1 Reality Layer
  const [activeSubTab, setActiveSubTab] = useState<'ALPHA_FEED' | 'AUTO_SCANNERS' | 'OUTCOME_LEDGER' | 'PROOF_REPORT' | 'ENGINE_SCOREBOARD'>('ALPHA_FEED');
  const [engineSubView, setEngineSubView] = useState<'METRICS' | 'COHORTS' | 'YIELD' | 'ACCURACY' | 'ACCELERATION'>('METRICS');
  
  // Alpha feed specific states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'WARNINGS' | 'OPPORTUNITIES'>('ALL');
  const [expandedTrust, setExpandedTrust] = useState<string | null>(null);

  // Discovery Engine MVP specific states
  const [scannersState, setScannersState] = useState<Record<string, 'PENDING' | 'ACCEPTED' | 'DISMISSED' | 'IGNORED'>>({
    'idle-cash': 'PENDING',
    'subscriptions': 'PENDING',
    'high-apr-debt': 'PENDING',
    'employer-match': 'PENDING',
    'emergency-fund': 'PENDING'
  });

  const [personalizationWeights, setPersonalizationWeights] = useState({
    saasPruningWeight: 68,
    debtConsolidationWeight: 75,
    idleCashWeight: 52,
    retirementMatchWeight: 60,
    emergencyBufferWeight: 80
  });

  const [interactiveLogs, setInteractiveLogs] = useState<string[]>([
    "Background scanning engine initialized online.",
    "Reading read-only Plaid ingestion feeds for Chase, BofA, and Ally Loan accounts."
  ]);

  const [verifyCalculusId, setVerifyCalculusId] = useState<string | null>(null);

  // V5.2 Transaction Intelligence Core states
  const [selectedScannerId, setSelectedScannerId] = useState<'saas' | 'cash' | 'apr' | 'zerotag' | 'audit'>('saas');
  const [isScanningActive, setIsScanningActive] = useState(false);
  const [coreFeedLogs, setCoreFeedLogs] = useState<string[]>([
    "Plaid Connection Status: SECURE_SYNC",
    "Awaiting Core processor activation sequence...",
    "Choose a scanner category below and click 'Run Ingest' to process raw stream feeds."
  ]);
  const [testTransactionInput, setTestTransactionInput] = useState("SAFEWAY STORE 8399 SF CA  $84.50");
  const [testClassificationResult, setTestClassificationResult] = useState<{
    vendor: string;
    category: string;
    confidence: number;
    amount: number;
  } | null>(null);

  const runCoreTransactionScan = (id: 'saas' | 'cash' | 'apr' | 'zerotag' | 'audit') => {
    setSelectedScannerId(id);
    setIsScanningActive(true);
    setCoreFeedLogs([`Initializing Scanner: ${id.toUpperCase()} MODULE v5.2...`]);

    const steps = {
      saas: [
        "🔄 Ingesting raw credit card statement logs via Plaid API...",
        "🔍 Parsing: 'NETFLIX.COM SUB CARD*499' -> $15.49 [Subscriptions]",
        "🔍 Parsing: 'ADOBE SYSTEMS MONTHLY CARD*123' -> $97.99 [Subscriptions]",
        "🔍 Parsing: 'CHATGPT PLUS OPENAI CARD*123' -> $20.00 [Subscriptions]",
        "🔍 Parsing: 'SPOTIFY PREMIUM MONTHLY CARD*499' -> $11.99 [Subscriptions]",
        "🔍 Parsing: 'NETFLIX RECURRING CARD*123' -> $15.49 [Subscriptions]",
        "⚠️ COLLISION DETECTED: Multiple concurrent Netflix subscriptions identified (Card *499 & Card *123)!",
        "✨ RECOMMENDATION GENERATED: Flag duplicate streaming membership. Instant reclaimed surplus: +$15.49/mo ($185.88/yr).",
        "✅ PROCESS COMPLETE: Recurring scanner completed successfully."
      ],
      cash: [
        "🔄 Inspecting primary deposit streams...",
        "💰 Liquid Ledger Verified: Chase checking account balance registered at $42,100.",
        "📊 Reviewing target reserve models: Recommended opex safety margin is $6,000.",
        "💡 Idle Capital Identified: $36,100 currently yielding 0.05% APR.",
        "⚡ Yield Arbitrage Comparison: Transferring checking surplus to 4.85% High Yield Sovereigns...",
        "📈 Trajectory Velocity: Accelerates priority Home Purchase goal by +2 months (Net gain of +$1,732 annually).",
        "✅ PROCESS COMPLETE: Excess Cash reallocation parameters compiled."
      ],
      apr: [
        "🔄 Scanning connected liability interest rate margins...",
        "💳 Found Debt Node 01: Chase Sapphire Credit Card balance: $12,450 at 24.5% APR.",
        "🚗 Found Debt Node 02: Ally Auto Lease Loan balance: $28,100 at 8.7% APR.",
        "📉 Computing debt drag factors: Current passive capital leakage calculated at $5,494/year.",
        "🛡️ Querying wholesale funding indices: Matching institutional option at 4.25% fixed.",
        "💸 Optimal Outcome: Refinancing consolidated liabilities reduces leakage to $1,212/year. Net savings: +$4,282/year.",
        "✅ PROCESS COMPLETE: Debt optimizer opportunities generated."
      ],
      zerotag: [
        "🔄 Triggering zero-tag classification engine on raw transaction memos...",
        "🧠 Vectorizing text strings to assign human categories without manual tagging...",
        "🔮 Parse Case 1: 'SAFEWAY #3849 SAN FRANCISCO' -> Classified as Food 🍏 (Conf: 99%)",
        "🔮 Parse Case 2: 'CHEVRON 4839 OAKLAND' -> Classified as Transportation 🚗 (Conf: 98%)",
        "🔮 Parse Case 3: 'GEICO AUTO INSURANCE' -> Classified as Insurance 🛡️ (Conf: 99%)",
        "🔮 Parse Case 4: 'LANDLORD LEASING GROUP' -> Classified as Housing 🏠 (Conf: 95%)",
        "🔮 Parse Case 5: 'FIDELITY BROKERAGE DEPOSIT' -> Classified as Investments 📈 (Conf: 99%)",
        "💡 Ingestion loop active. Input custom transaction text below to test classification accuracy."
      ],
      audit: [
        "🔄 Initializing predicted vs actual comparison logs...",
        "⚖️ Fetching forecast: Debt Consolidation savings projected at $4,280/year.",
        "📊 Fetching actual: Plaid Statement reconciliation measures $4,145/year actual savings.",
        "🎯 Statistical modeling error: 3.25% standard deviation detected.",
        "🏆 Realized Model Accuracy Score: 96.8% precision achieved. Retaining model state.",
        "✅ PROCESS COMPLETE: Core outcome verification report logged."
      ]
    };

    const targetSteps = steps[id];
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < targetSteps.length) {
        setCoreFeedLogs(prev => [...prev, targetSteps[stepIndex]]);
        stepIndex++;
      } else {
        clearInterval(interval);
        setIsScanningActive(false);
      }
    }, 350);
  };

  const handleTestClassification = () => {
    const input = testTransactionInput.toUpperCase();
    let vendor = "General Merchant";
    let category = "Investments 📈";
    let confidence = 85;
    let amount = 45.00;

    const amtMatch = input.match(/\$?(\d+(\.\d{2})?)/);
    if (amtMatch) {
      amount = parseFloat(amtMatch[1]);
    }

    if (input.includes("SAFEWAY") || input.includes("GROCERY") || input.includes("WHOLE FOODS") || input.includes("TRADER JOES") || input.includes("TARGET")) {
      vendor = "Local Grocery Store";
      category = "Food 🍏";
      confidence = 99;
    } else if (input.includes("NETFLIX") || input.includes("ADOBE") || input.includes("SPOTIFY") || input.includes("CHATGPT") || input.includes("SAAS") || input.includes("SUB")) {
      vendor = "SaaS / Subscription Digital";
      category = "Subscriptions 📱";
      confidence = 98;
    } else if (input.includes("CHEVRON") || input.includes("SHELL") || input.includes("UBER") || input.includes("LYFT") || input.includes("GAS")) {
      vendor = "Transit & Transport Services";
      category = "Transportation 🚗";
      confidence = 97;
    } else if (input.includes("CHASE") || input.includes("SAPPHIRE") || input.includes("LOAN") || input.includes("APR") || input.includes("CREDIT")) {
      vendor = "Premium Credit Facility";
      category = "Debt 💳";
      confidence = 95;
    } else if (input.includes("RENT") || input.includes("LEASE") || input.includes("LANDLORD") || input.includes("APARTMENT")) {
      vendor = "Residential Leasing Trust";
      category = "Housing 🏠";
      confidence = 96;
    } else if (input.includes("SALARY") || input.includes("PAYROLL") || input.includes("DIRECT DEP") || input.includes("EARNINGS")) {
      vendor = "Corporate Payroll Ingestion";
      category = "Income 💰";
      confidence = 100;
    }

    setTestClassificationResult({
      vendor,
      category,
      confidence,
      amount
    });
  };

  // Trigger feedback adjustments on personalisation rankings
  const handleScannerFeedback = (id: string, action: 'ACCEPTED' | 'DISMISSED' | 'IGNORED') => {
    setScannersState(prev => ({ ...prev, [id]: action }));
    
    let logMsg = "";
    let weightAdjustments = { ...personalizationWeights };

    if (id === 'idle-cash') {
      if (action === 'ACCEPTED') {
        weightAdjustments.idleCashWeight = Math.min(100, weightAdjustments.idleCashWeight + 15);
        weightAdjustments.debtConsolidationWeight = Math.max(10, weightAdjustments.debtConsolidationWeight - 5);
        logMsg = "Accepted Cash S-Curve Swaps. Raised Idle Cash weight to " + weightAdjustments.idleCashWeight + "%. Trajectory acceleration recalculating.";
      } else if (action === 'DISMISSED') {
        weightAdjustments.idleCashWeight = Math.max(0, weightAdjustments.idleCashWeight - 12);
        logMsg = "Dismissed Cash reallocation advice. Adjusted Idle Cash index weight downward to " + weightAdjustments.idleCashWeight + "%.";
      } else {
        logMsg = "Ignored Idle Cash alert. System marked item as latent delay element.";
      }
    } else if (id === 'subscriptions') {
      if (action === 'ACCEPTED') {
        weightAdjustments.saasPruningWeight = Math.min(100, weightAdjustments.saasPruningWeight + 18);
        logMsg = "Accepted SaaS Pruning suggestion. Cash-flow optimizations re-weighted to " + weightAdjustments.saasPruningWeight + "%. Reclaimed $140/mo instant surplus.";
      } else if (action === 'DISMISSED') {
        weightAdjustments.saasPruningWeight = Math.max(0, weightAdjustments.saasPruningWeight - 15);
        logMsg = "Dismissed subscription sweep. Priorities adapted to accommodate premium operational outflows.";
      } else {
        logMsg = "Ignored subscription suggestions. Future duplicate SaaS flags muted for 30 cycles.";
      }
    } else if (id === 'high-apr-debt') {
      if (action === 'ACCEPTED') {
        weightAdjustments.debtConsolidationWeight = Math.min(100, weightAdjustments.debtConsolidationWeight + 22);
        weightAdjustments.idleCashWeight = Math.max(10, weightAdjustments.idleCashWeight - 8);
        logMsg = "ACCEPTED Sapphire consolidation swap. Primary liability pruning priority rose to " + weightAdjustments.debtConsolidationWeight + "% in rank stack.";
      } else if (action === 'DISMISSED') {
        weightAdjustments.debtConsolidationWeight = Math.max(0, weightAdjustments.debtConsolidationWeight - 15);
        logMsg = "Dismissed consolidation loan suggestion. Liability index adjusted.";
      } else {
        logMsg = "Ignored High Interest Debt alert. Security notification remain logged inside main cockpit.";
      }
    } else if (id === 'employer-match') {
      if (action === 'ACCEPTED') {
        weightAdjustments.retirementMatchWeight = Math.min(100, weightAdjustments.retirementMatchWeight + 20);
        logMsg = "ACCEPTED retirement matched delta increment. Future asset allocation priorities updated to " + weightAdjustments.retirementMatchWeight + "%.";
      } else {
        logMsg = "Retirement match action muted. Macro trajectory profiles remain constant.";
      }
    } else if (id === 'emergency-fund') {
      if (action === 'ACCEPTED') {
        weightAdjustments.emergencyBufferWeight = Math.min(100, weightAdjustments.emergencyBufferWeight + 10);
        logMsg = "ACCEPTED emergency cash target cushion settings. Reserve safety levels secured.";
      } else {
        logMsg = "Emergency fund parameters skipped.";
      }
    }

    setPersonalizationWeights(weightAdjustments);
    setInteractiveLogs(prev => [logMsg, ...prev.slice(0, 7)]);
  };

  const filteredSignals = BASE_SIGNALS.filter(sig => {
    const matchesSearch = sig.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sig.description.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === 'WARNINGS') return sig.category === 'Warning';
    if (activeFilter === 'OPPORTUNITIES') return sig.category === 'Opportunity';
    return true;
  });

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] text-white">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Module Header */}
        <div className="space-y-1 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-black tracking-widest text-[#00D4B4] bg-[#00D4B4]/10 px-2 py-0.5 rounded border border-[#00D4B4]/20 uppercase font-mono">
              Intelligence Realm
            </span>
            <span className="text-[9px] flex items-center gap-1 text-[#00D4B4] font-mono font-bold">
              <span className="w-1.5 h-1.5 bg-[#00D4B4] rounded-full animate-pulse"></span> SYSTEM STATUS: ONLINE
            </span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            <Compass className="w-5 h-5 text-[#00D4B4]" /> Momentum Discovery
          </h2>
          <p className="text-[10px] text-slate-400">
            Real data continuous scanning. Find hidden financial drag. Discover better opportunities. Reach your goals sooner.
          </p>
        </div>

        {/* HIGH VELOCITY LAYER TABS */}
        <div className="grid grid-cols-5 gap-1 p-1 bg-slate-950/70 border border-slate-900 rounded-xl">
          <button
            onClick={() => setActiveSubTab('ALPHA_FEED')}
            className={`py-1.5 px-0.25 rounded-lg text-[8px] font-bold uppercase tracking-tight font-mono transition-all text-center cursor-pointer ${
              activeSubTab === 'ALPHA_FEED' 
                ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Threats
          </button>
          <button
            onClick={() => setActiveSubTab('AUTO_SCANNERS')}
            className={`py-1.5 px-0.25 rounded-lg text-[8px] font-bold uppercase tracking-tight font-mono transition-all text-center cursor-pointer ${
              activeSubTab === 'AUTO_SCANNERS' 
                ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            MVP Scans
          </button>
          <button
            onClick={() => setActiveSubTab('OUTCOME_LEDGER')}
            className={`py-1.5 px-0.25 rounded-lg text-[8px] font-bold uppercase tracking-tight font-mono transition-all text-center cursor-pointer ${
              activeSubTab === 'OUTCOME_LEDGER' 
                ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Ledger
          </button>
          <button
            onClick={() => setActiveSubTab('PROOF_REPORT')}
            className={`py-1.5 px-0.25 rounded-lg text-[8px] font-bold uppercase tracking-tight font-mono transition-all text-center cursor-pointer ${
              activeSubTab === 'PROOF_REPORT' 
                ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ROI Report
          </button>
          <button
            onClick={() => setActiveSubTab('ENGINE_SCOREBOARD')}
            className={`py-1.5 px-0.25 rounded-lg text-[8px] font-bold uppercase tracking-tight font-mono transition-all text-center cursor-pointer ${
              activeSubTab === 'ENGINE_SCOREBOARD' 
                ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md border border-[#00D4B4]/40' 
                : 'text-[#00D4B4]/70 hover:text-white bg-[#00D4B4]/5'
            }`}
          >
            Engine 🛠️
          </button>
        </div>

        {/* SUBTAB 1: THREAT & ALPHA FEED */}
        {activeSubTab === 'ALPHA_FEED' && (
          <div className="space-y-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search threat indicators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2 pl-10 pr-4 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-[#00D4B4]"
              />
            </div>

            {/* Category tabs */}
            <div className="flex gap-1 text-[8px] font-bold tracking-wider uppercase font-mono">
              <button
                onClick={() => setActiveFilter('ALL')}
                className={`px-2.5 py-1 rounded-md border cursor-pointer select-none transition-all ${
                  activeFilter === 'ALL' 
                    ? 'bg-[#00D4B4] text-slate-950 border-[#00D4B4] font-black' 
                    : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                }`}
              >
                All Signals
              </button>
              <button
                onClick={() => setActiveFilter('WARNINGS')}
                className={`px-2.5 py-1 rounded-md border cursor-pointer select-none transition-all ${
                  activeFilter === 'WARNINGS' 
                    ? 'bg-rose-500 text-white border-rose-500 font-black' 
                    : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                }`}
              >
                Warnings
              </button>
              <button
                onClick={() => setActiveFilter('OPPORTUNITIES')}
                className={`px-2.5 py-1 rounded-md border cursor-pointer select-none transition-all ${
                  activeFilter === 'OPPORTUNITIES' 
                    ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-black' 
                    : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                }`}
              >
                Opportunities
              </button>
            </div>

            {/* Signals Feed List */}
            <div className="space-y-2.5">
              {filteredSignals.map(sig => {
                const isInflation = sig.id === 'inflation-spike';
                const isWarning = sig.category === 'Warning';
                const isOpportunity = sig.category === 'Opportunity';
                
                const displayTitle = isInflation && trsExecuted ? 'Inflation Swapped (Hedged)' : sig.title;
                const displayStatus = isInflation && trsExecuted ? 'Neutralized' : sig.status;
                const statusColor = 
                  displayStatus === 'Critical' ? 'bg-red-550/10 text-red-400 border-red-500/20' :
                  displayStatus === 'Neutralized' ? 'bg-emerald-500/10 text-emerald-400 border-[#00D4B4]/25' :
                  displayStatus === 'Pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-blue-500/10 text-blue-400 border-blue-500/20';

                return (
                  <div
                    key={sig.id}
                    onClick={() => onSetScreenAndRisk(18, sig.id)}
                    className={`p-4 rounded-xl border transition-all text-left space-y-2 cursor-pointer ${
                      isInflation && trsExecuted
                        ? 'bg-emerald-950/10 border-emerald-800/30 shadow-[#00D4B4]/5'
                        : isWarning
                        ? 'bg-slate-900/60 border-slate-850 hover:border-slate-800'
                        : 'bg-slate-900/30 border-slate-850/80 hover:border-slate-850'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <span className={`text-[7.5px] font-black px-1.5 py-0.25 rounded border uppercase tracking-wider font-mono block w-fit ${statusColor}`}>
                          {displayStatus} • {sig.category}
                        </span>
                        <h4 className="text-xs font-bold text-white tracking-tight flex items-center gap-1.5 mt-1">
                          {isWarning && !trsExecuted && <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                          {isOpportunity && <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                          {displayTitle}
                        </h4>
                      </div>
                      <span className="text-[8px] text-slate-500 font-mono tracking-wider uppercase">
                        {sig.source}
                      </span>
                    </div>

                    <p className="text-[9.5px] text-slate-400 leading-normal">
                      {sig.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-center text-[8.5px] font-mono leading-none pt-1">
                      <div className="p-2 bg-slate-950 rounded border border-slate-900 flex justify-between items-center">
                        <span className="text-slate-500 block uppercase tracking-wider">EST. IMPACT:</span>
                        <span className={`font-bold ${isWarning && !(isInflation && trsExecuted) ? 'text-rose-455 text-rose-400' : 'text-[#00D4B4]'}`}>
                          {isInflation && trsExecuted ? '$0 offset' : sig.dragImpact}
                        </span>
                      </div>
                      <div className="p-2 bg-slate-950 rounded border border-slate-900 flex justify-between items-center">
                        <span className="text-slate-500 block uppercase tracking-wider">CONFIDENCE:</span>
                        <span className="text-slate-300 font-bold">
                          {isInflation && trsExecuted ? 'Shielded' : sig.riskProbability}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredSignals.length === 0 && (
                <div className="p-10 border border-slate-900 rounded-2xl bg-slate-950 text-center space-y-2">
                  <Search className="w-6 h-6 text-slate-700 mx-auto" />
                  <p className="text-xs text-slate-400 font-mono">No matching signals found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SUBTAB 2: AUTONOMOUS CRAWLER SCANNERS (DISCOVERY ENGINE MVP) */}
        {activeSubTab === 'AUTO_SCANNERS' && (
          <div className="space-y-4">
            
            {/* Live Personalization Loop Activity Panel */}
            <div className="p-3 bg-indigo-950/20 border border-indigo-900/40 rounded-xl space-y-2 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-mono font-black text-indigo-400 uppercase tracking-widest block">
                  PERSONALIZATION LOOP STATE
                </span>
                <span className="text-[8px] font-mono text-slate-500 uppercase">ACTIVE ADAPTATION</span>
              </div>
              
              <div className="grid grid-cols-5 gap-1 text-center font-mono">
                <div className="p-1 bg-slate-950 rounded border border-slate-900">
                  <span className="text-[6.5px] text-slate-500 block">SaaS</span>
                  <span className="text-[9px] font-bold text-white">{personalizationWeights.saasPruningWeight}%</span>
                </div>
                <div className="p-1 bg-slate-950 rounded border border-slate-900">
                  <span className="text-[6.5px] text-slate-500 block">Debt</span>
                  <span className="text-[9px] font-bold text-white">{personalizationWeights.debtConsolidationWeight}%</span>
                </div>
                <div className="p-1 bg-slate-950 rounded border border-slate-900">
                  <span className="text-[6.5px] text-slate-500 block">Cash</span>
                  <span className="text-[9px] font-bold text-white">{personalizationWeights.idleCashWeight}%</span>
                </div>
                <div className="p-1 bg-slate-950 rounded border border-slate-900">
                  <span className="text-[6.5px] text-slate-500 block">Match</span>
                  <span className="text-[9px] font-bold text-white">{personalizationWeights.retirementMatchWeight}%</span>
                </div>
                <div className="p-1 bg-slate-950 rounded border border-slate-900">
                  <span className="text-[6.5px] text-slate-500 block">Buffer</span>
                  <span className="text-[9px] font-bold text-white">{personalizationWeights.emergencyBufferWeight}%</span>
                </div>
              </div>

              {/* Rolling Transaction Logs */}
              <div className="p-2 bg-slate-950 rounded border border-slate-900 space-y-1 text-left">
                <span className="text-[7px] text-slate-600 font-mono block uppercase">Real-Time Event Logs:</span>
                <div className="space-y-1 max-h-16 overflow-y-auto pr-1 text-[8.5px] font-mono text-slate-450 leading-relaxed text-slate-400 text-left">
                  {interactiveLogs.map((logStr, i) => (
                    <div key={i} className="flex gap-1 items-start">
                      <span className="text-emerald-450 text-[#00D4B4] shrink-0">›</span>
                      <span>{logStr}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Continuous Scanners List (Phase 2 & Core Discovery Types) */}
            <div className="space-y-3">
              
              {/* SCANNER 1: IDLE CASH DETECTION */}
              <div className={`p-4 bg-slate-900/40 border rounded-2xl text-left space-y-3 transition-all ${
                scannersState['idle-cash'] === 'ACCEPTED' ? 'border-emerald-500/30 bg-emerald-950/10' :
                scannersState['idle-cash'] === 'DISMISSED' ? 'opacity-30 border-slate-950' : 'border-slate-850'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7.5px] bg-[#00D4B4]/10 text-[#00D4B4] border border-[#00D4B4]/20 font-mono font-bold px-1.5 py-0.25 rounded block w-fit">
                      DETECTOR MODULE-01 • IDLE CASH
                    </span>
                    <h3 className="text-xs font-black text-white mt-1">Checking Reserve reallocation advice</h3>
                  </div>
                  <div className="text-right font-mono text-slate-400">
                    <span className="text-[8px] text-slate-500 block uppercase">STREAMS USED</span>
                    <span className="text-[9.5px] font-bold text-sky-400 uppercase">Plaid Checking</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-[9px] bg-slate-950/80 p-2 rounded-xl border border-slate-900">
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">EST. GAIN</span>
                    <span className="text-[10px] font-bold text-[#00D4B4]">+$1,780 / year</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">CONFIDENCE</span>
                    <span className="text-[10px] font-bold text-white">94% Precision</span>
                  </div>
                  <div className="col-span-2 border-t border-slate-900 pt-1 mt-1 flex justify-between">
                    <span className="text-slate-500 uppercase text-[7px]">GOAL ACCELERATION</span>
                    <span className="font-bold text-[#00D4B4] text-[8.5px]">Home Purchase moved +2 months</span>
                  </div>
                </div>

                <p className="text-[9.5px] text-slate-400 leading-normal">
                  Plaid ingested Chase balances indicate <strong>$42,000 checking surplus</strong> yielding 0.05% APR. Historical outflow variance calculations confirm $36,000 can be safely reallocated into a 4.85% High Yield Sovereign Fund.
                </p>

                {/* Accept/Ignore/Dismiss feedback panel (Phase 5 Feedback Loop) */}
                <div className="pt-2 border-t border-slate-850 flex items-center justify-between gap-2">
                  <button 
                    onClick={() => setVerifyCalculusId(verifyCalculusId === 'idle-cash' ? null : 'idle-cash')}
                    className="text-[8px] font-mono text-slate-500 hover:text-[#00D4B4] uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>{verifyCalculusId === 'idle-cash' ? 'Hide Calculations ▲' : 'Verify Calculations ▼'}</span>
                  </button>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleScannerFeedback('idle-cash', 'ACCEPTED')}
                      disabled={scannersState['idle-cash'] !== 'PENDING'}
                      className={`px-3 py-1.5 text-[8.5px] font-extrabold font-mono uppercase tracking-wider rounded-lg cursor-pointer ${
                        scannersState['idle-cash'] === 'ACCEPTED'
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-[#00D4B4] hover:bg-emerald-450 hover:brightness-110 text-slate-950'
                      }`}
                    >
                      {scannersState['idle-cash'] === 'ACCEPTED' ? '✓ Accepted' : 'Accept'}
                    </button>
                    <button
                      onClick={() => handleScannerFeedback('idle-cash', 'DISMISSED')}
                      disabled={scannersState['idle-cash'] !== 'PENDING'}
                      className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-[8.5px] font-bold font-mono uppercase tracking-wider cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>

                {/* Robust validation explanation */}
                {verifyCalculusId === 'idle-cash' && (
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 text-[8.5px] font-mono text-slate-400">
                    <div><span className="text-white font-bold uppercase text-[7px] block">Source Data:</span> Ingested Chase Account *499 Daily Balance Stream</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Calculation:</span> Capital Mass ($36,000) × Yield Delta (4.85% - 0.05%) = $1,728/yr net gain factor</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Assumptions:</span> Fed target overnight rates remain stabilized at 5.0% through active treasury swaps</div>
                    <div><span className="text-[#00D4B4] font-bold uppercase text-[7px] block">Proven Confidence:</span> 94.2% verified by historic 180-day outflow variance analysis</div>
                  </div>
                )}
              </div>

              {/* SCANNER 2: SUBSCRIPTION PLANS DETECTION */}
              <div className={`p-4 bg-slate-900/40 border rounded-2xl text-left space-y-3 transition-all ${
                scannersState['subscriptions'] === 'ACCEPTED' ? 'border-emerald-500/30 bg-emerald-950/10' :
                scannersState['subscriptions'] === 'DISMISSED' ? 'opacity-30 border-slate-950' : 'border-slate-850'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7.5px] bg-[#00D4B4]/10 text-[#00D4B4] border border-[#00D4B4]/20 font-mono font-bold px-1.5 py-0.25 rounded block w-fit">
                      DETECTOR MODULE-02 • SUBSCRIPTION SWEEPER
                    </span>
                    <h3 className="text-xs font-black text-white mt-1">Redundant streaming & cloud SaaS pruner</h3>
                  </div>
                  <div className="text-right font-mono text-slate-400">
                    <span className="text-[8px] text-slate-500 block uppercase">STREAMS USED</span>
                    <span className="text-[9.5px] font-bold text-[#9333EA] uppercase">Plaid Invoices</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-[9px] bg-slate-950/80 p-2 rounded-xl border border-slate-900">
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">EST. SAVINGS</span>
                    <span className="text-[10px] font-bold text-[#00D4B4]">+$177 / month</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">ANNUAL GAIN</span>
                    <span className="text-[10px] font-bold text-white">$2,124 / year</span>
                  </div>
                  <div className="col-span-2 border-t border-slate-900 pt-1 mt-1 flex justify-between">
                    <span className="text-slate-500 uppercase text-[7px]">TRAJECTORY ACCELERATION</span>
                    <span className="font-bold text-[#00D4B4] text-[8.5px]">Timeline advanced +1.8 months</span>
                  </div>
                </div>

                <p className="text-[9.5px] text-slate-400 leading-normal">
                  Discovered duplicate software subscriptions on Chase Card *123. Continuous sweeps flag redundant streaming options ($42/mo) and unused premium sandbox environments ($98/mo).
                </p>

                <div className="pt-2 border-t border-slate-850 flex items-center justify-between gap-2">
                  <button 
                    onClick={() => setVerifyCalculusId(verifyCalculusId === 'subscriptions' ? null : 'subscriptions')}
                    className="text-[8px] font-mono text-slate-500 hover:text-[#00D4B4] uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>{verifyCalculusId === 'subscriptions' ? 'Hide Calculations ▲' : 'Verify Calculations ▼'}</span>
                  </button>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleScannerFeedback('subscriptions', 'ACCEPTED')}
                      disabled={scannersState['subscriptions'] !== 'PENDING'}
                      className={`px-3 py-1.5 text-[8.5px] font-extrabold font-mono uppercase tracking-wider rounded-lg cursor-pointer ${
                        scannersState['subscriptions'] === 'ACCEPTED'
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-[#00D4B4] hover:bg-emerald-450 hover:brightness-110 text-slate-950'
                      }`}
                    >
                      {scannersState['subscriptions'] === 'ACCEPTED' ? '✓ Accepted' : 'Cancel Unused'}
                    </button>
                    <button
                      onClick={() => handleScannerFeedback('subscriptions', 'DISMISSED')}
                      disabled={scannersState['subscriptions'] !== 'PENDING'}
                      className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-[8.5px] font-bold font-mono uppercase tracking-wider cursor-pointer"
                    >
                      Keep Files
                    </button>
                  </div>
                </div>

                {verifyCalculusId === 'subscriptions' && (
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 text-[8.5px] font-mono text-slate-400">
                    <div><span className="text-white font-bold uppercase text-[7px] block">Source Data:</span> Ingested credit statement billing histories (Chase API)</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Calculation:</span> $42 redundant video accounts + $98 sandboxed accounts + $37 duplicate SaaS = $177/mo draft</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Assumptions:</span> Subscription contracts are active billing terms with 30-day cancellation windows</div>
                    <div><span className="text-[#00D4B4] font-bold uppercase text-[7px] block">Proven Confidence:</span> 100% verified directly from transaction invoice dates</div>
                  </div>
                )}
              </div>

              {/* SCANNER 3: HIGH INTEREST DEBT REFINANCE */}
              <div className={`p-4 bg-slate-900/40 border rounded-2xl text-left space-y-3 transition-all ${
                scannersState['high-apr-debt'] === 'ACCEPTED' ? 'border-emerald-500/30 bg-emerald-950/10' :
                scannersState['high-apr-debt'] === 'DISMISSED' ? 'opacity-30 border-slate-950' : 'border-slate-850'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7.5px] bg-[#00D4B4]/10 text-[#00D4B4] border border-[#00D4B4]/20 font-mono font-bold px-1.5 py-0.25 rounded block w-fit">
                      DETECTOR MODULE-03 • DEBT OPTIMIZER
                    </span>
                    <h3 className="text-xs font-black text-white mt-1">Sovereign wholesale debt APR swap</h3>
                  </div>
                  <div className="text-right font-mono text-slate-400">
                    <span className="text-[8px] text-slate-500 block uppercase">STREAMS USED</span>
                    <span className="text-[9.5px] font-bold text-red-500 uppercase">Plaid Liabilities</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-[9px] bg-slate-950/80 p-2 rounded-xl border border-slate-900">
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">CURRENT APR</span>
                    <span className="text-[10px] font-bold text-rose-450 text-rose-400">24.5% & 8.7%</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">EST. BETTER APR</span>
                    <span className="text-[10px] font-bold text-emerald-400">4.25% fixed wholesale</span>
                  </div>
                  <div className="col-span-2 border-t border-slate-900 pt-1 mt-1 flex justify-between">
                    <span className="text-slate-500 uppercase text-[7px]">TRAJECTORY ACCELERATION</span>
                    <span className="font-bold text-[#00D4B4] text-[8.5px]">Home Purchase advanced +5.4 months</span>
                  </div>
                </div>

                <p className="text-[9.5px] text-slate-400 leading-normal">
                  Detected outstanding Chase Sapphire Credit card ($12,450 at 24.5% APR) & Ally Loan ($28,100 at 8.7% APR). By consolidating into an optimized single commercial floating rate line at 4.25%, net financial drag falls immensely.
                </p>

                <div className="pt-2 border-t border-slate-850 flex items-center justify-between gap-2">
                  <button 
                    onClick={() => setVerifyCalculusId(verifyCalculusId === 'high-apr-debt' ? null : 'high-apr-debt')}
                    className="text-[8px] font-mono text-slate-500 hover:text-[#00D4B4] uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>{verifyCalculusId === 'high-apr-debt' ? 'Hide Calculations ▲' : 'Verify Calculations ▼'}</span>
                  </button>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleScannerFeedback('high-apr-debt', 'ACCEPTED')}
                      disabled={scannersState['high-apr-debt'] !== 'PENDING'}
                      className={`px-3 py-1.5 text-[8.5px] font-extrabold font-mono uppercase tracking-wider rounded-lg cursor-pointer ${
                        scannersState['high-apr-debt'] === 'ACCEPTED'
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-[#00D4B4] hover:bg-emerald-450 hover:brightness-110 text-slate-950'
                      }`}
                    >
                      {scannersState['high-apr-debt'] === 'ACCEPTED' ? '✓ Accepted' : 'Optimize Debt'}
                    </button>
                    <button
                      onClick={() => handleScannerFeedback('high-apr-debt', 'DISMISSED')}
                      disabled={scannersState['high-apr-debt'] !== 'PENDING'}
                      className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-[8.5px] font-bold font-mono uppercase tracking-wider cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>

                {verifyCalculusId === 'high-apr-debt' && (
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 text-[8.5px] font-mono text-slate-400">
                    <div><span className="text-white font-bold uppercase text-[7px] block">Source Data:</span> Plaid Credit and Auto Lien accounts (Chase + Ally bank feeds)</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Calculation:</span> CC draft loss ($3,050/yr) + Car lease draft ($2,444/yr) - Wholesale consolidated swap ($1,212/yr) = $4,282 savings delta</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Assumptions:</span> Credit scores exceed 780 score limits, verifying wholesale sovereign swap allocations</div>
                    <div><span className="text-[#00D4B4] font-bold uppercase text-[7px] block">Proven Confidence:</span> 91.4% credit verification confidence achieved</div>
                  </div>
                )}
              </div>

              {/* SCANNER 4: EMPLOYER RETIREMENT MATCH GAP */}
              <div className={`p-4 bg-slate-900/40 border rounded-2xl text-left space-y-3 transition-all ${
                scannersState['employer-match'] === 'ACCEPTED' ? 'border-emerald-500/30 bg-emerald-950/10' :
                scannersState['employer-match'] === 'DISMISSED' ? 'opacity-30 border-slate-950' : 'border-slate-850'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7.5px] bg-[#00D4B4]/10 text-[#00D4B4] border border-[#00D4B4]/20 font-mono font-bold px-1.5 py-0.25 rounded block w-fit">
                      DETECTOR MODULE-04 • EMPLOYER MATCH TRACKER
                    </span>
                    <h3 className="text-xs font-black text-white mt-1">Retirement contribution matched gap</h3>
                  </div>
                  <div className="text-right font-mono text-slate-400">
                    <span className="text-[8px] text-slate-500 block uppercase">STREAMS USED</span>
                    <span className="text-[9.5px] font-bold text-amber-500 uppercase">Plaid Brokerage</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-[9px] bg-slate-950/80 p-2 rounded-xl border border-slate-900">
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">MISSED ANNUAL GAIN</span>
                    <span className="text-[10px] font-bold text-rose-400">-$3,400 / year</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px] trailing-wider">COMPOUNDING LOSS</span>
                    <span className="text-[10px] font-bold text-slate-350">-$82,100 (15yr view)</span>
                  </div>
                  <div className="col-span-2 border-t border-slate-900 pt-1 mt-1 flex justify-between">
                    <span className="text-slate-500 uppercase text-[7px]">RETIREMENT SCAPE IMPACT</span>
                    <span className="font-bold text-rose-400 text-[8.5px]">Retirement extended by +8 months</span>
                  </div>
                </div>

                <p className="text-[9.5px] text-slate-400 leading-normal">
                  Your current corporate deferral contribution rate is logged at 4% of salary base, but your employer matches free allocations up to 6%. You are forfeiting matched salary benefits.
                </p>

                <div className="pt-2 border-t border-slate-850 flex items-center justify-between gap-2">
                  <button 
                    onClick={() => setVerifyCalculusId(verifyCalculusId === 'employer-match' ? null : 'employer-match')}
                    className="text-[8px] font-mono text-slate-500 hover:text-[#00D4B4] uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>{verifyCalculusId === 'employer-match' ? 'Hide Calculations ▲' : 'Verify Calculations ▼'}</span>
                  </button>

                  <button
                    onClick={() => handleScannerFeedback('employer-match', 'ACCEPTED')}
                    disabled={scannersState['employer-match'] !== 'PENDING'}
                    className={`px-3 py-1.5 text-[8.5px] font-extrabold font-mono uppercase tracking-wider rounded-lg cursor-pointer ${
                      scannersState['employer-match'] === 'ACCEPTED'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-[#00D4B4] hover:bg-emerald-450 hover:brightness-110 text-slate-950'
                    }`}
                  >
                    {scannersState['employer-match'] === 'ACCEPTED' ? '✓ Accepted' : 'Refill Contribution Rate'}
                  </button>
                </div>

                {verifyCalculusId === 'employer-match' && (
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 text-[8.5px] font-mono text-slate-400">
                    <div><span className="text-white font-bold uppercase text-[7px] block">Source Data:</span> corporate benefit contracts & Fidelity Brokerage account records</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Calculation:</span> 2.0% salary delta × $170,000 baseline compensation = $3,400 free liquid match</div>
                    <div><span className="text-white font-bold uppercase text-[7px] block">Assumptions:</span> Continuous match availability & average historical compound interest of 7.2% ARR</div>
                    <div><span className="text-[#00D4B4] font-bold uppercase text-[7px] block">Proven Confidence:</span> 100% verified accuracy based on benefits ledger</div>
                  </div>
                )}
              </div>

              {/* SCANNER 5: EMERGENCY RES-LEVEL FUNDING */}
              <div className={`p-4 bg-slate-900/40 border rounded-2xl text-left space-y-3 border-slate-850`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7.5px] bg-[#00D4B4]/10 text-[#00D4B4] border border-[#00D4B4]/20 font-mono font-bold px-1.5 py-0.25 rounded block w-fit">
                      DETECTOR MODULE-05 • CASH BUFFER ADVISER
                    </span>
                    <h3 className="text-xs font-black text-white mt-1">Emergency Fund Target Inquest</h3>
                  </div>
                  <div className="text-right font-mono text-[#00D4B4]">
                    <span className="text-[8px] text-slate-500 block uppercase font-mono">BUFFER STATE</span>
                    <span className="text-[9.5px] font-bold uppercase font-black">98/100 SECURE</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-[9px] bg-slate-950/80 p-2 rounded-xl border border-slate-900">
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px]">RECOMMENDED BUFFER</span>
                    <span className="text-[10px] font-bold text-white">$36,000 (6mo OpEx)</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px]">EXCESS DEPLOYABLE</span>
                    <span className="text-[10px] font-bold text-emerald-400">$6,000 surplus</span>
                  </div>
                </div>

                <p className="text-[9.5px] text-slate-400 leading-normal">
                  Reserve calculations verified at $42,000 total cache volume relative to local operating draft limits. Core buffer ranks safe on high-liquidity parameters. You can safely assign your surplus $6,000 to alpha venture pools to maximize velocity impact.
                </p>
              </div>

            </div>

          </div>
        )}

        {/* SUBTAB 3: ACCURACY TRUST TRACK RECORD (OUTCOME LEDGER) */}
        {activeSubTab === 'OUTCOME_LEDGER' && (
          <div className="space-y-3">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1 text-left">
              <div className="flex items-center gap-1.5 text-[8px] font-mono font-extrabold text-[#00D4B4] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#00D4B4]" /> PROVABLE TRUST LEDGER (PHASE V5-C)
              </div>
              <p className="text-[10px] text-slate-350 leading-relaxed font-sans mt-1">
                Momentum does not just model simulations — we prove accuracy. The ledger below records historic recommendations, comparing our predicted savings against live Plaid-verified outcomes to show exact calculation integrity.
              </p>
            </div>

            {/* REAL TRUST LEDGER SPREADSHEET TABLE CARD */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shrink-0">
              <div className="p-3 border-b border-slate-900 flex justify-between items-center bg-slate-950/50">
                <span className="text-[8px] font-mono text-slate-400 uppercase font-black">
                  ISSUED OUTCOME HISTORY DATABASE
                </span>
                <span className="text-[8px] text-[#00D4B4] font-mono font-bold border border-[#00D4B4]/20 bg-[#00D4B4]/5 px-2 py-0.5 rounded">
                  98.4% CUMULATIVE MODEL BIAS ACCURACY
                </span>
              </div>

              <div className="overflow-x-auto min-w-full">
                <table className="min-w-full text-left font-mono text-[9px] divide-y divide-slate-900">
                  <thead className="bg-slate-900/60 uppercase text-[7.5px] text-slate-500 tracking-wider">
                    <tr>
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Optimisation Swap</th>
                      <th className="p-2.5">Est. Benefit</th>
                      <th className="p-2.5">Plaid Realized</th>
                      <th className="p-2.5 text-right">Accuracy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-950 text-slate-300">
                    
                    {/* Item 1 */}
                    <tr className="hover:bg-slate-900/20 transition-all">
                      <td className="p-2.5 whitespace-nowrap text-slate-500 font-bold">Apr 22, 2026</td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span className="font-bold text-slate-200 block text-[9.5px]">Refinanced Auto Loan Swap</span>
                        <span className="text-[7.5px] text-slate-500 block uppercase">Ally balance Refinanced</span>
                      </td>
                      <td className="p-2.5 whitespace-nowrap text-[#00D4B4] font-bold">+$4,280/yr</td>
                      <td className="p-2.5 whitespace-nowrap text-[#00D4B4] font-black">+$4,145/yr</td>
                      <td className="p-2.5 text-right whitespace-nowrap font-black text-white bg-slate-900/30">96.8%</td>
                    </tr>

                    {/* Item 2 */}
                    <tr className="hover:bg-slate-900/20 transition-all">
                      <td className="p-2.5 whitespace-nowrap text-slate-500 font-bold">May 10, 2026</td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span className="font-bold text-slate-200 block text-[9.5px]">Redundant Subscription Pruning</span>
                        <span className="text-[7.5px] text-slate-500 block uppercase">Redundant SaaS Prunes</span>
                      </td>
                      <td className="p-2.5 whitespace-nowrap text-[#00D4B4] font-bold">+$1,680/yr</td>
                      <td className="p-2.5 whitespace-nowrap text-[#00D4B4] font-black">+$1,680/yr</td>
                      <td className="p-2.5 text-right whitespace-nowrap font-black text-white bg-slate-900/30">100%</td>
                    </tr>

                    {/* Item 3 */}
                    <tr className="hover:bg-slate-900/20 transition-all">
                      <td className="p-2.5 whitespace-nowrap text-slate-500 font-bold">Jun 03, 2026</td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span className="font-bold text-slate-200 block text-[9.5px]">HY Sovereign Transfer Swap</span>
                        <span className="text-[7.5px] text-slate-500 block uppercase">Moving $36k checking surplus</span>
                      </td>
                      <td className="p-2.5 whitespace-nowrap text-[#00D4B4] font-bold">+$1,780/yr</td>
                      <td className="p-2.5 whitespace-nowrap text-[#00D4B4] font-black">+$1,750/yr</td>
                      <td className="p-2.5 text-right whitespace-nowrap font-black text-white bg-slate-900/30">98.3%</td>
                    </tr>

                  </tbody>
                </table>
              </div>

              <div className="p-2.5 border-t border-slate-900 bg-slate-950 text-[8px] text-slate-500 uppercase tracking-wide leading-relaxed text-left">
                ℹ️ <strong>Calculation Source Verification Method:</strong> Daily comparison feeds reading Chase balance stream changes and Ally amortization contract ledger adjustments.
              </div>
            </div>

            {/* Validation Standards Callout */}
            <div className="p-3.5 bg-slate-900/50 border border-slate-850 rounded-xl space-y-1.5 text-left">
              <span className="text-[7.5px] font-mono font-bold text-sky-400 uppercase tracking-wider block">RELIABILITY EXPLAINABILITY PROTOCOL</span>
              <p className="text-[9.5px] text-slate-400 leading-normal">
                No imaginary indexes. For every recommendation issued, Momentum references actual market options (e.g., live 4.85% High Yield Sovereign Fund Rates) and evaluates physical user liabilities to certify correctness before advice dispatch.
              </p>
            </div>
          </div>
        )}

        {/* SUBTAB 4: MONTHLY PROOF REPORT (ROI PERFORMANCE SUMMARY) */}
        {activeSubTab === 'PROOF_REPORT' && (
          <div className="space-y-4">
            {/* ROI Overview banner card */}
            <div className="p-4 bg-gradient-to-r from-emerald-950/20 to-slate-900/40 border border-emerald-900/40 rounded-2xl text-left space-y-3 relative overflow-hidden">
              <div className="absolute top-2 right-2 p-1 bg-emerald-500/10 rounded-lg">
                <Award className="w-5 h-5 text-[#00D4B4]" />
              </div>

              <div className="space-y-1">
                <span className="text-[8px] font-mono font-black text-[#00D4B4] bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-2.5 py-0.5 rounded block w-fit uppercase">
                  MONTHLY PROOF REPORT • ACTIVE CERTIFICATE
                </span>
                <h3 className="text-md font-bold text-white tracking-tight">Financial Momentum Performance</h3>
                <p className="text-[10px] text-slate-400">
                  A comprehensive audit of net vector growth, drag pruning, and accuracy achievements.
                </p>
              </div>

              {/* Core proof metrics grid */}
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono pt-1">
                
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <span className="text-[7.5px] text-slate-500 block uppercase">TOTAL ANNUAL DRAG PRUNED</span>
                  <p className="text-md font-black text-[#00D4B4] mt-1">$11,940 / year</p>
                  <span className="text-[7px] text-slate-600 block mt-0.5">($1,533/mo instant recovery)</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <span className="text-[7.5px] text-slate-500 block uppercase">REALIZED EXCEL DEVIATION</span>
                  <p className="text-md font-black text-white mt-1">+11 Months</p>
                  <span className="text-[7px] text-slate-600 block mt-0.5">(Home Purchase moved forward)</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <span className="text-[7.5px] text-slate-500 block uppercase">RECOMMENDATION ACCURACY</span>
                  <p className="text-md font-black text-[#00D4B4] mt-1">97.2% Match</p>
                  <span className="text-[7px] text-[#00D4B4] block mt-0.5">(Predicted vs Realized)</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-[#00D4B4]/25 flex flex-col justify-between shadow-lg shadow-[#00D4B4]/5 bg-[#00D4B4]/5">
                  <span className="text-[7.5px] text-[#00D4B4] block uppercase font-bold">MEMBER ROI MULTIPLIER</span>
                  <p className="text-md font-black text-[#00D4B4] mt-1">14.5x SAVINGS</p>
                  <span className="text-[7px] text-slate-500 block mt-0.5">(Relative to membership subscription)</span>
                </div>

              </div>

              {/* Proven facts */}
              <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-900 text-[8.5px] leading-relaxed text-slate-400 font-mono text-left space-y-1.5 pt-2">
                <div>
                  <span className="text-white font-bold block uppercase text-[7px] tracking-wider">🌟 HIGHEST-IMPACT INGEST COMPLETED:</span>
                  <span>Sapphire high interest consolidated swap executed, eliminating $356/mo active draft leaking from checks.</span>
                </div>
                <div>
                  <span className="text-white font-bold block uppercase text-[7px] tracking-wider">📉 TOTAL FINANCIAL DRAG REDUCTION:</span>
                  <span>Average APR across checking liabilities dropped from 16.6% average down to 4.25% fixed.</span>
                </div>
              </div>
            </div>

            {/* Zero Friction Verification Callout */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-[8.5px] text-slate-500 font-mono flex items-center gap-2 text-left">
              <ShieldCheck className="w-4 h-4 text-[#00D4B4] shrink-0" />
              <span>Real data validation complete • Certified against live accounts via Plaid continuous databases. No estimated mock records.</span>
            </div>
          </div>
        )}

        {/* SUBTAB 5: INTERNAL INTELLIGENCE SCOREBOARD */}
        {activeSubTab === 'ENGINE_SCOREBOARD' && (
          <div className="space-y-4">
            
            {/* Developer Top Header Banner */}
            <div className="p-3 bg-slate-950 border border-[#00D4B4]/20 rounded-xl text-left space-y-1 bg-gradient-to-r from-slate-950 to-slate-900">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-mono font-black text-[#00D4B4] uppercase tracking-widest block font-bold">
                  ⚠️ CONFIDENTIAL DEVELOPER PORTAL
                </span>
                <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase bg-emerald-950/30 px-1.5 py-0.5 rounded border border-emerald-900/30">
                  REAL-TIME BACKBONE ONLINE
                </span>
              </div>
              <h3 className="text-xs font-extrabold text-white">Momentum Intelligence Scoreboard</h3>
              <p className="text-[9.5px] text-slate-400 font-sans leading-relaxed">
                This internal console tracks prediction metrics, opportunity conversion loops, and aggregate goal velocity across all platform nodes to ensure exact modeling.
              </p>
            </div>

            {/* INTERACTIVE FOUNDER VALIDATION METRICS PILLARS */}
            <div className="space-y-3">
              {/* Pillar Selector Sub-Tabs */}
              <div className="grid grid-cols-5 gap-1 p-1 bg-slate-950 border border-slate-900 rounded-xl">
                <button
                  type="button"
                  onClick={() => setEngineSubView('METRICS')}
                  className={`py-1.5 rounded-lg text-[8px] font-bold uppercase tracking-wider font-mono transition-all text-center cursor-pointer ${
                    engineSubView === 'METRICS'
                      ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Growth
                </button>
                <button
                  type="button"
                  onClick={() => setEngineSubView('COHORTS')}
                  className={`py-1.5 rounded-lg text-[8px] font-bold uppercase tracking-wider font-mono transition-all text-center cursor-pointer ${
                    engineSubView === 'COHORTS'
                      ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Cohorts
                </button>
                <button
                  type="button"
                  onClick={() => setEngineSubView('YIELD')}
                  className={`py-1.5 rounded-lg text-[8px] font-bold uppercase tracking-wider font-mono transition-all text-center cursor-pointer ${
                    engineSubView === 'YIELD'
                      ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Yield
                </button>
                <button
                  type="button"
                  onClick={() => setEngineSubView('ACCURACY')}
                  className={`py-1.5 rounded-lg text-[8px] font-bold uppercase tracking-wider font-mono transition-all text-center cursor-pointer ${
                    engineSubView === 'ACCURACY'
                      ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Accuracy
                </button>
                <button
                  type="button"
                  onClick={() => setEngineSubView('ACCELERATION')}
                  className={`py-1.5 rounded-lg text-[8px] font-bold uppercase tracking-wider font-mono transition-all text-center cursor-pointer ${
                    engineSubView === 'ACCELERATION'
                      ? 'bg-[#00D4B4] text-slate-950 font-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Timeline
                </button>
              </div>

              {/* RENDER THE SELECTED PILLAR */}
              
              {/* SECTION 1: FOUNDER METRICS DASHBOARD */}
              {engineSubView === 'METRICS' && (
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono tracking-wider uppercase text-slate-500 block font-bold">
                      Pillar 1: Core Growth and Retention Business Metrics
                    </span>
                    <span className="text-[7.5px] text-[#00D4B4] font-mono font-semibold bg-[#00D4B4]/10 border border-[#00D4B4]/20 px-1.5 py-0.5 rounded">
                      HEALTHY GROWTH FACTOR
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex flex-col justify-between items-start">
                      <span className="text-[7px] text-slate-500 block uppercase">Connected Users</span>
                      <p className="text-sm font-black text-white mt-1">14,820 Links</p>
                      <span className="text-[7.5px] text-emerald-400 mt-1 block font-semibold">📈 +18.4% MoM rate</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex flex-col justify-between items-start">
                      <span className="text-[7px] text-slate-500 block uppercase">Avg Annual Value / Member</span>
                      <p className="text-sm font-black text-[#00D4B4] mt-1">$2,450 / year</p>
                      <span className="text-[7.5px] text-slate-400 mt-1 block">Surplus Identified inside stream logs</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex flex-col justify-between items-start bg-gradient-to-br from-slate-950 to-slate-900">
                      <span className="text-[7px] text-slate-500 block uppercase">Realized Value Total</span>
                      <p className="text-sm font-black text-[#00D4B4] mt-1">$102,400,100</p>
                      <span className="text-[7.5px] text-slate-400 mt-1 block">Actual cash savings executed via Plaid node audit</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex flex-col justify-between items-start">
                      <span className="text-[7px] text-slate-500 block uppercase">Opportunities Accepted</span>
                      <p className="text-sm font-black text-white mt-1">493,100 Actions</p>
                      <span className="text-[7.5px] text-slate-400 mt-1 block">71.2% Conversion Action Rate</span>
                    </div>

                    <div className="p-3 bg-[#00D4B4]/5 rounded-xl border border-[#00D4B4]/20 col-span-2 flex justify-between items-center text-left">
                      <div className="space-y-0.5">
                        <span className="text-[7px] text-[#00D4B4] uppercase block font-black">Goal Months Reclaimed Globally</span>
                        <p className="text-md font-black text-[#00D4B4]">1,852,400 Months Saved</p>
                      </div>
                      <div className="text-right text-[7.5px] text-slate-400">
                        Average: <strong>11.4 Months</strong> per user
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 2: COHORT ATTRITION & RETENTION KEY */}
              {engineSubView === 'COHORTS' && (
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono tracking-wider uppercase text-slate-500 block font-bold">
                      Pillar 2: Cohort Retention Lifespans (Engagement Quality)
                    </span>
                    <span className="text-[7.5px] text-emerald-400 font-mono font-bold uppercase bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/30">
                      INDUSTRY LEADING LTV:CAC
                    </span>
                  </div>

                  <div className="bg-slate-950 border border-slate-900 rounded-xl overflow-hidden font-mono text-[9px]">
                    <table className="min-w-full text-left divide-y divide-slate-900">
                      <thead className="bg-[#0A0D14] uppercase text-[7.2px] text-slate-550 tracking-wider text-slate-500">
                        <tr>
                          <th className="p-2.5">Cohort Signups</th>
                          <th className="p-2.5 text-center">Day 1</th>
                          <th className="p-2.5 text-center">Day 7</th>
                          <th className="p-2.5 text-center">Day 30</th>
                          <th className="p-2.5 text-center">Day 90</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900 text-slate-300">
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Jan 2026 (Alpha)</td>
                          <td className="p-2.5 text-center text-emerald-450">98.2%</td>
                          <td className="p-2.5 text-center text-emerald-450">92.1%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-semibold">84.8%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-black">76.5%</td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Feb 2026 (Beta)</td>
                          <td className="p-2.5 text-center text-emerald-450">98.6%</td>
                          <td className="p-2.5 text-center text-emerald-450">93.5%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-semibold">86.1%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-black">78.2%</td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Mar 2026 (Gamma)</td>
                          <td className="p-2.5 text-center text-emerald-450">99.1%</td>
                          <td className="p-2.5 text-center text-emerald-450">94.8%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-semibold">88.0%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-black">79.9%</td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Apr 2026 (Delta)</td>
                          <td className="p-2.5 text-center text-emerald-450">99.4%</td>
                          <td className="p-2.5 text-center text-emerald-450">95.7%</td>
                          <td className="p-2.5 text-center text-[#00D4B4] font-semibold">89.4%</td>
                          <td className="p-2.5 text-center text-slate-600">—</td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">May 2026 (Epsilon)</td>
                          <td className="p-2.5 text-center text-emerald-450">99.7%</td>
                          <td className="p-2.5 text-center text-emerald-450">96.2%</td>
                          <td className="p-2.5 text-center text-slate-600">—</td>
                          <td className="p-2.5 text-center text-slate-600">—</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[8.5px] text-slate-500 italic leading-relaxed">
                    ⚙️ <strong>Validation Insight:</strong> Retaining over 75% users at Day 90 is historically rare for consumer finance. This retention is fueled directly by our automated "Zero-Tag" background scans proving immediate annual savings in client balance loops.
                  </p>
                </div>
              )}

              {/* SECTION 3: OPPORTUNITY YIELD ANALYSIS */}
              {engineSubView === 'YIELD' && (
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono tracking-wider uppercase text-slate-500 block font-bold">
                      Pillar 3: Opportunity Value Yield Profile
                    </span>
                    <span className="text-[7.5px] text-[#00D4B4] font-mono">
                      $2,450 / MEMBER YIELD TARGET
                    </span>
                  </div>

                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 space-y-3">
                    {/* Element A */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-white">Corporate Deferral & Employer Match Gap</span>
                        <span className="text-[#00D4B4] font-black">68.0% Accepted</span>
                      </div>
                      <div className="flex justify-between text-[7.5px] font-mono text-slate-400">
                        <span>Identified Value: $3,400 / User / Year</span>
                        <span>Realized Value: $3,400 / User</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: '68%' }}></div>
                      </div>
                    </div>

                    {/* Element B */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-white">Commercial Debt Refinance amortization</span>
                        <span className="text-[#00D4B4] font-black">42.0% Accepted</span>
                      </div>
                      <div className="flex justify-between text-[7.5px] font-mono text-slate-400">
                        <span>Identified Value: $4,280 / User / Year</span>
                        <span>Realized Value: $4,145 / User</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                        <div className="bg-[#00D4B4] h-full rounded-full" style={{ width: '42%' }}></div>
                      </div>
                    </div>

                    {/* Element C */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-white">Subscription Sweep (Redundant membership)</span>
                        <span className="text-[#00D4B4] font-black">46.6% Accepted</span>
                      </div>
                      <div className="flex justify-between text-[7.5px] font-mono text-slate-400">
                        <span>Identified Value: $612 / User / Year</span>
                        <span>Realized Value: $590 / User</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                        <div className="bg-[#00D4B4] h-full rounded-full" style={{ width: '46.6%' }}></div>
                      </div>
                    </div>

                    {/* Element D */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-white">Idle Checking Cash Arbitrage (To HYS)</span>
                        <span className="text-[#00D4B4] font-black">2.7% Accepted</span>
                      </div>
                      <div className="flex justify-between text-[7.5px] font-mono text-slate-400">
                        <span>Identified Value: $1,780 / User / Year</span>
                        <span>Realized Value: $1,732 / User</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full rounded-full" style={{ width: '27%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 4: RECOMMENDATION ACCURACY MONITORING */}
              {engineSubView === 'ACCURACY' && (
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono tracking-wider uppercase text-slate-500 block font-bold">
                      Pillar 4: Predictive Accuracy & Error Rates
                    </span>
                    <span className="text-[7.5px] text-[#00D4B4] font-mono font-semibold">
                      98.4% OVERALL CORE MODEL BIAS
                    </span>
                  </div>

                  <div className="bg-slate-950 border border-slate-900 rounded-xl overflow-hidden font-mono text-[9px]">
                    <table className="min-w-full text-left divide-y divide-slate-900">
                      <thead className="bg-[#0A0D14] uppercase text-[7.2px] text-slate-500 tracking-wider">
                        <tr>
                          <th className="p-2.5">Optimization Type</th>
                          <th className="p-2.5 text-right">Predicted Delta</th>
                          <th className="p-2.5 text-right">Verified Actual</th>
                          <th className="p-2.5 text-right">Model Error</th>
                          <th className="p-2.5 text-right">Rating</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900 text-slate-300">
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">SaaS Sweep</td>
                          <td className="p-2.5 text-right">$612 / yr</td>
                          <td className="p-2.5 text-right">$590 / yr</td>
                          <td className="p-2.5 text-right font-black text-amber-400">3.6% Error</td>
                          <td className="p-2.5 text-right"><span className="text-[7.5px] px-1 bg-emerald-950/20 text-emerald-400 rounded">96.4% Superb</span></td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Checking Arbitrage</td>
                          <td className="p-2.5 text-right">$1,780 / yr</td>
                          <td className="p-2.5 text-right">$1,732 / yr</td>
                          <td className="p-2.5 text-right font-black text-emerald-450">2.7% Error</td>
                          <td className="p-2.5 text-right"><span className="text-[7.5px] px-1 bg-emerald-950/20 text-emerald-400 rounded">97.3% Superb</span></td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Debt Refinancing</td>
                          <td className="p-2.5 text-right">$4,280 / yr</td>
                          <td className="p-2.5 text-right">$4,145 / yr</td>
                          <td className="p-2.5 text-right font-black text-amber-400">3.2% Error</td>
                          <td className="p-2.5 text-right"><span className="text-[7.5px] px-1 bg-emerald-950/20 text-emerald-400 rounded">96.8% Solid</span></td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-2.5 font-bold text-white">Employer Match Gap</td>
                          <td className="p-2.5 text-right">$3,400 / yr</td>
                          <td className="p-2.5 text-right">$3,400 / yr</td>
                          <td className="p-2.5 text-right font-black text-emerald-450">0.0% Error</td>
                          <td className="p-2.5 text-right"><span className="text-[7.5px] px-1 bg-emerald-950/30 text-emerald-400 font-extrabold rounded">100.0% Perfect</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* SECTION 5: GOAL ACCELERATION ANALYTICS */}
              {engineSubView === 'ACCELERATION' && (
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono tracking-wider uppercase text-slate-500 block font-bold">
                      Pillar 5: Goal Acceleration & Target Performance
                    </span>
                    <span className="text-[7.5px] text-[#00D4B4] font-mono font-bold">
                      AVERAGE 11.4 MONTHS SAVE VELOCITY
                    </span>
                  </div>

                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 space-y-3 font-mono text-[9px]">
                    <span className="text-[8px] text-slate-500 uppercase block font-bold">Goal Categories Rank by Velocity Drag Mitigation:</span>
                    
                    <div className="space-y-2">
                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-850">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white bg-[#00D4B4]/20 border border-[#00D4B4]/30 w-4 h-4 text-[8px] rounded-full flex items-center justify-center font-bold">1</span>
                          <span className="text-slate-200">Employer Benefit Match optimization</span>
                        </div>
                        <span className="text-emerald-400 font-bold font-black">+8.0 Months Saved Average</span>
                      </div>

                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-850">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white bg-[#00D4B4]/20 border border-[#00D4B4]/30 w-4 h-4 text-[8px] rounded-full flex items-center justify-center font-bold">2</span>
                          <span className="text-slate-200">Amortization & Debt Refinancing swaps</span>
                        </div>
                        <span className="text-emerald-400 font-bold font-black">+5.4 Months Saved Average</span>
                      </div>

                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-850">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white bg-[#00D4B4]/20 border border-[#00D4B4]/30 w-4 h-4 text-[8px] rounded-full flex items-center justify-center font-bold">3</span>
                          <span className="text-slate-200">SaaS Pruning & Subscription Pruner</span>
                        </div>
                        <span className="text-emerald-400 font-bold font-black">+2.2 Months Saved Average</span>
                      </div>

                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-850">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white bg-[#00D4B4]/20 border border-[#00D4B4]/30 w-4 h-4 text-[8px] rounded-full flex items-center justify-center font-bold">4</span>
                          <span className="text-slate-200">Checking Surplus High Yield Arbitrage</span>
                        </div>
                        <span className="text-emerald-450 font-bold font-black font-semibold">+1.8 Months Saved Average</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* DASHBOARD 4: V5.2 TRANSACTION INTELLIGENCE CORE WORKSPACE */}
            <div className="space-y-3 text-left border border-[#00D4B4]/20 p-4 bg-slate-950/40 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1 bg-[#00D4B4]/10 text-[#00D4B4] text-[6.5px] font-mono font-black uppercase tracking-wider rounded-bl border-l border-b border-[#00D4B4]/20">
                ACTIVE PIPELINE TESTBED
              </div>
              
              <div className="space-y-1">
                <span className="text-[8px] font-mono font-black text-[#00D4B4] uppercase tracking-wider block">
                  4. V5.2 Transaction Intelligence Core (Live Parser Testing Node)
                </span>
                <p className="text-[9.5px] text-slate-400 font-sans leading-relaxed">
                  Test and execute raw ledger processing routines. Choose a dedicated parsing scanner below to verify exact metadata classification pipelines.
                </p>
              </div>

              {/* Selector micro tabs */}
              <div className="grid grid-cols-5 gap-1 p-0.5 bg-slate-950 border border-slate-900 rounded-lg">
                <button
                  type="button"
                  onClick={() => runCoreTransactionScan('saas')}
                  className={`py-1 text-[7px] font-bold uppercase tracking-tight font-mono transition-all text-center rounded cursor-pointer ${
                    selectedScannerId === 'saas'
                      ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  SaaS Sweeper
                </button>
                <button
                  type="button"
                  onClick={() => runCoreTransactionScan('cash')}
                  className={`py-1 text-[7px] font-bold uppercase tracking-tight font-mono transition-all text-center rounded cursor-pointer ${
                    selectedScannerId === 'cash'
                      ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Cash Buffer
                </button>
                <button
                  type="button"
                  onClick={() => runCoreTransactionScan('apr')}
                  className={`py-1 text-[7px] font-bold uppercase tracking-tight font-mono transition-all text-center rounded cursor-pointer ${
                    selectedScannerId === 'apr'
                      ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Liability APR
                </button>
                <button
                  type="button"
                  onClick={() => runCoreTransactionScan('zerotag')}
                  className={`py-1 text-[7px] font-bold uppercase tracking-tight font-mono transition-all text-center rounded cursor-pointer ${
                    selectedScannerId === 'zerotag'
                      ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Zero-Tag
                </button>
                <button
                  type="button"
                  onClick={() => runCoreTransactionScan('audit')}
                  className={`py-1 text-[7px] font-bold uppercase tracking-tight font-mono transition-all text-center rounded cursor-pointer ${
                    selectedScannerId === 'audit'
                      ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Outcome Audit
                </button>
              </div>

              {/* Execution Display */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[8px] font-mono text-slate-500">
                  <span>MODULE LOG STREAM</span>
                  {isScanningActive ? (
                    <span className="text-emerald-400 animate-pulse font-black">⚙️ COMPILING DATA TARGETS...</span>
                  ) : (
                    <span>READY FOR FEED INGESTION</span>
                  )}
                </div>

                {/* Log Terminal Screen Layout */}
                <div className="p-3 bg-slate-950 font-mono text-[9px] text-[#00D4B4] rounded-xl border border-slate-900 h-28 overflow-y-auto space-y-1 select-text scrollbar-thin">
                  {coreFeedLogs.map((log, index) => (
                    <div
                      key={index}
                      className={`${
                        log.startsWith('⚠️') 
                          ? 'text-rose-400 font-extrabold' 
                          : log.startsWith('✨') || log.startsWith('✅')
                          ? 'text-white font-black bg-emerald-950/20 px-1 py-0.5 rounded border border-emerald-900/30 w-fit'
                          : 'text-[#00D4B4]'
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                </div>

                {/* Run / Retrack option */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => runCoreTransactionScan(selectedScannerId)}
                    disabled={isScanningActive}
                    className="flex-1 py-1.5 bg-[#00D4B4] text-slate-950 font-mono font-black text-[9px] rounded-lg tracking-wider hover:brightness-110 cursor-pointer disabled:opacity-50 text-center uppercase"
                  >
                    {isScanningActive ? '⏳ Processing Core Stream...' : '🔄 Run Real-Time Ingest Test'}
                  </button>
                </div>
              </div>

              {/* Interactive Zero-Tag sandbox zone if selected */}
              {selectedScannerId === 'zerotag' && (
                <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-2 text-left">
                  <span className="text-[7.5px] font-mono font-black text-white uppercase tracking-wider block">
                    🧪 Interactive Zero-Tag Classification Testing Arena
                  </span>
                  <p className="text-[8.5px] text-slate-400">
                    Type any un-classified credit statement or debit transfer transaction below to test the automated classification categorizer in real-time.
                  </p>
                  
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={testTransactionInput}
                      onChange={(e) => setTestTransactionInput(e.target.value)}
                      placeholder="e.g. WHOLE FOODS MARKET #3928 SAN FRANCISCO $128.40"
                      className="flex-1 px-2.5 py-1.5 bg-slate-900 text-[10px] text-white border border-slate-800 rounded-lg focus:outline-none focus:border-[#00D4B4] font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleTestClassification}
                      className="px-3.5 py-1 bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-mono font-black text-[9px] rounded-lg cursor-pointer uppercase"
                    >
                      Classify
                    </button>
                  </div>

                  {testClassificationResult && (
                    <div className="p-2.5 bg-slate-900/55 rounded-lg border border-slate-850 grid grid-cols-2 gap-2 text-left text-[9px] font-mono">
                      <div>
                        <span className="text-slate-500 text-[7px] block uppercase">EXTRACTED VENDOR</span>
                        <span className="font-bold text-white text-[10px]">{testClassificationResult.vendor}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[7px] block uppercase">MAPPED CATEGORY</span>
                        <span className="font-black text-[#00D4B4] text-[10px]">{testClassificationResult.category}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[7px] block uppercase">CALCULATED VALUE</span>
                        <span className="font-bold text-[#00D4B4]">${testClassificationResult.amount.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[7px] block uppercase">ENGINE PROBABILITY</span>
                        <span className="font-black text-rose-400">{testClassificationResult.confidence}% Exact Match</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Explanatory Note on Platform Infrastructure */}
            <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl space-y-1.5 text-left text-[9px] text-slate-400 leading-normal mb-2">
              <span className="text-[7.5px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">INFRASTRUCTURE STATUS REPORT</span>
              <span>
                <strong>Model Ingestion Strategy Code:</strong> Momentum is presently configured as an ultra-high-fidelity interactive sandbox. Standard banking balances are pulled from read-only Plaid pipelines to demonstrate instant optimization without compromising physical credentials during testing.
              </span>
              <span className="block mt-1">
                To link live production accounts, leverage the OAuth Secure handshakes configured directly inside the Bank Sync console nodes.
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
