/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BankInstitution, Goal, AlertNotification, AssetRecord, SimulatorItem, EvaluationRecord } from './types';

export const BANK_INSTITUTIONS: BankInstitution[] = [
  {
    id: 'chase',
    name: 'CHASE BANK',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHRRe0bOezt6JrztVUFPr3P8JScnI6NIBYdo2qcVDm4RTnTj4wI3rfcjCEmh9yHZ1Veh4rdtrq2rZygbtQcV0o5ZmxlPwmQz0GOMAMcmOkzOHS7v3KZXdheFurKi1bz-788aiYcq_bXdWjTSuZgE2NWngmDZSnmUhCg3BNYDkzHROUYkmifK1Zq7mLabF46YwJes0xuSs97xwZz9qjp9qimkDvr34IQ15c52Ow1hjULURczkDUA0nJym_QC_QVM_31aWR2jU6jZcMh',
    accent: '#114a82'
  },
  {
    id: 'boa',
    name: 'BANK OF AMERICA',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfIT4kgije8ArNkicpfGx_XENcA4u9lQhrlCMNsafwqA6GdmSmx7ur5hX66f-HNNvH5ev0cnwxYTBjBvlAOin3YeT4ol-kTemyXqbp4Fx9-XZ2X3OP0oA272OR1O14gPLaT9MMXasdl7S-MBzgZ2rIKlpQ5z_O2XGMFjAgg3aLpsDHjZT3Ym_qj8K4tzERXUsC0JrmyA6qczy7BDt2NECQz4cjZchdBgAuAxtAAuc3IJVZ_CTLUTRJARi5wlzexlY2_sjFUATBIweF',
    accent: '#002664'
  },
  {
    id: 'wells',
    name: 'WELLS FARGO',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYYmlU7o35a8ERlrCtfXgscUYH8MtIb0k69ln9IiPz8zxI-KRS0R45GpHeiDhrBlHL3CUDL9CcMJnDt-S6V8f_03vLkPxQvWklwK2NQ2ChAAI1HAARKdbR4TmN6f2LBtorgpaaxzcpHnCxnmgtB_QQGtC3HSbfmUkmy29BD1gmugVUju2LAJ5esbQ2SkpSKzow0RsHaQUMMXfY35-9Q1T3OVEUd9dZraI6UTcqfb0dM0CTGN5sIge2GPfC_7phqyJTpdd6EvpVuhm5',
    accent: '#d1121d'
  },
  {
    id: 'citi',
    name: 'CITIBANK',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhFFIoPNPeOyRjnVfYfuhlvvSwFJQ8IUfkRaDhvCocw-dOJVysHor6878wI1O6W_dEl3AQ33F10dbboGi6eGSzKdlpHQre5rstoXvTVJR_AgPmV3_2spvhJw8lzOTYJ783b29p61xNGAQxIvAg7fhN8a2Qv9AWRSu4tI_r77QgHmC-l5F0cdrD8-vGH80LnEtsehDx5rYfwgxXH8fpMG1qIBXyQbywnPRFmGkYAJSEdPhpxyiYWplXeGb4FnYsV8iOdxDDy01mMyS1',
    accent: '#056dae'
  },
  {
    id: 'amex',
    name: 'AMERICAN EXPRESS',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG7Fpzh3yPcb2Cc6NAjU92pDRN9jnamJG8Obkh5vPv7H_RV2X6AmYbJtYOeU-rGEoHxL-cYm8LsAGEuw2kAysZxq0Z-V_mRbIPHP8H049O0nArfLsIOyHe_O2GojZf6l1tq03RabDkaIql8jruqtvqNGrH3_ClDUZoMmmv8YBEou7_AQ7K-8JA7T4KldxqiHh6vSJguWiIEW2tUWZTizepDTe3aITrUNKvMjZcFprm99hEoZx90LDjHcaXNsstBspvyFEbzcNr9U2-',
    accent: '#006fcf'
  },
  {
    id: 'goldman',
    name: 'GOLDMAN SACHS',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpIWNq7Mh0NtTqZ9zrV5t4rdK2-XNYeZbWvCyIDsvHYDpWBW3t4aMk_ypHsEjX3n-99P0f1f9Fqt0GQLqYHq4LZ2HDvaH_rwW_g9wPLtR2XJPmyO__pFYSneNHB7LFvzeMEK8GFiujQlnha_Gn3NhnQwLQNawfHGrqyc-TGH0VioMKLmnAQS281JIcG3SPV8S6GwzrLxkwc5Zser7jTvxi-7odX3D3F7Zz6sqN6RwXUkwPXV4xbDZCfpj5LVE0Ls7Il0t9FcBV40JE',
    accent: '#6b5435'
  }
];

export const INITIAL_GOALS: Goal[] = [
  {
    id: 'goal-1',
    name: 'Estate Expansion',
    category: 'REAL ESTATE',
    targetAmount: 6000000,
    currentAmount: 4200000,
    timelineMonths: 14,
    monthlyContribution: 4200,
    arrivalDate: 'Aug 2027',
    priority: true,
    momentumScore: 'High Precision'
  },
  {
    id: 'goal-2',
    name: 'Venture Fund Alpha',
    category: 'VENTURE',
    targetAmount: 1200000,
    currentAmount: 540000,
    timelineMonths: 24,
    monthlyContribution: 15000,
    arrivalDate: 'Oct 2026',
    priority: false,
    momentumScore: 'Optimal'
  },
  {
    id: 'goal-3',
    name: 'Retirement Shield',
    category: 'PORTFOLIO',
    targetAmount: 10000000,
    currentAmount: 9200000,
    timelineMonths: 6,
    monthlyContribution: 45000,
    arrivalDate: 'Dec 2026',
    priority: false,
    momentumScore: 'Optimal'
  },
  {
    id: 'goal-4',
    name: 'Education Trust',
    category: 'LIFESTYLE',
    targetAmount: 500000,
    currentAmount: 75000,
    timelineMonths: 74,
    monthlyContribution: 1000,
    arrivalDate: 'Aug 2032',
    priority: false,
    momentumScore: 'Moderate'
  }
];

export const INITIAL_ALERTS: AlertNotification[] = [
  {
    id: 'alert-1',
    category: 'INTELLIGENCE',
    title: 'Alpha Capture: Tech Sector Pivot',
    timestampText: '2M AGO',
    content: 'Momentum Core detected a 4.2% deviation in semiconductor volatility. Rebalancing suggested for the High-Growth-24 portfolio.',
    unread: true,
    actionRequested: true,
    actionText: 'EXECUTE TRADE',
    secondaryActionText: 'DETAILS'
  },
  {
    id: 'alert-2',
    category: 'INTELLIGENCE',
    title: 'Weekly Velocity Report',
    timestampText: '4H AGO',
    content: 'Your net worth velocity has increased by 1.2% this week. View the full breakdown of your momentum trajectory.',
    unread: false
  },
  {
    id: 'alert-3',
    category: 'SYSTEM',
    title: 'Node Synchronization Complete',
    timestampText: '12H AGO',
    content: 'All 4 offshore banking nodes are now synchronized. Real-time liquidity reporting is fully active.',
    unread: false
  },
  {
    id: 'alert-4',
    category: 'SECURITY',
    title: 'New Login Detected',
    timestampText: 'JUST NOW',
    content: 'A new access point was identified in Singapore via a secure terminal. Was this you?',
    unread: true,
    actionRequested: true,
    actionText: "IT WASN'T ME",
    secondaryActionText: 'AUTHORIZE'
  },
  {
    id: 'alert-5',
    category: 'SYSTEM',
    title: 'Concierge Message',
    timestampText: '1D AGO',
    content: 'Your private wealth advisor, Julian, has sent an updated quarterly strategy document for your review.',
    unread: false
  }
];

export const INITIAL_ASSETS: AssetRecord[] = [
  {
    id: 'asset-1',
    type: 'Investments',
    name: 'Global Tech ETF',
    subText: 'Vanguard VGT • 1,240 Units',
    value: 4821002.50,
    changeRate: 12.4,
    changePeriod: 'Overall',
    iconName: 'show_chart',
    sparklinePoints: [25, 20, 22, 10, 15, 5, 8]
  },
  {
    id: 'asset-2',
    type: 'Property',
    name: 'Manhattan Penthouse',
    subText: 'Upper West Side • Primary',
    value: 3500000.00,
    changeRate: 8.2,
    changePeriod: 'Appreciation',
    iconName: 'apartment',
    sparklinePoints: [15, 12, 14, 18, 11, 13, 10]
  },
  {
    id: 'asset-3',
    type: 'Investments',
    name: 'Bitcoin Cold Storage',
    subText: '42.8 BTC • Self-Custody',
    value: 2810442.11,
    changeRate: 24.8,
    changePeriod: '30d',
    iconName: 'currency_bitcoin',
    sparklinePoints: [28, 15, 25, 5, 18, 2]
  },
  {
    id: 'asset-4',
    type: 'Cash',
    name: 'Offshore Reserves',
    subText: 'Swiss Franc (CHF) • High-Yield',
    value: 874204.00,
    changeRate: 4.5,
    changePeriod: 'APY',
    iconName: 'account_balance_wallet',
    sparklinePoints: [20, 20, 20, 20, 20, 20, 20]
  }
];

export const SIMULATORS: SimulatorItem[] = [
  {
    id: 'sim-1',
    name: 'Acquire Luxury Asset',
    complexity: 'Low',
    description: 'Evaluate the long-term momentum impact of high-end vehicle acquisition and depreciation curves.',
    iconName: 'directions_car'
  },
  {
    id: 'sim-2',
    name: 'Real Estate Investment',
    complexity: 'High',
    description: 'Model mortgage leverage, tax implications, and geographic yield forecasts for property ventures.',
    iconName: 'apartment'
  },
  {
    id: 'sim-3',
    name: 'Career Velocity Shift',
    complexity: 'Medium',
    description: 'Simulate the equity-vs-salary tradeoff for leadership roles in high-growth startups.',
    iconName: 'work'
  }
];

export const EVALUATIONS: EvaluationRecord[] = [
  {
    id: 'eval-1',
    name: 'Series C Diversification Strategy',
    statusText: 'Completed • 2 days ago',
    statusType: 'success',
    primaryValue: 'Optimal',
    subValue: 'Strategy Locked'
  },
  {
    id: 'eval-2',
    name: 'Offshore Holding Rebalancing',
    statusText: 'Interrupted • 5 days ago',
    statusType: 'warning',
    primaryValue: 'Risk: High',
    subValue: 'Action Required'
  },
  {
    id: 'eval-3',
    name: 'Venture Capital Fund IV Entry',
    statusText: 'Simulation Active • 22%',
    statusType: 'info',
    primaryValue: '94% Fit',
    subValue: 'Processing Data'
  }
];
