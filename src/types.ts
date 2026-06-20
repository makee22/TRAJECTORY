/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Available views in the high-fidelity Momentum prototype
export enum ViewState {
  LANDING = 'LANDING',
  CALIBRATING = 'CALIBRATING',
  EXECUTIVE_REPORT = 'EXECUTIVE_REPORT',
  WEALTH_ENGINE = 'WEALTH_ENGINE',
  ASSET_BREAKDOWN = 'ASSET_BREAKDOWN',
  DECISIONS_HUB = 'DECISIONS_HUB',
  OPPORTUNITY_DETAIL = 'OPPORTUNITY_DETAIL',
  GOALS_HUB = 'GOALS_HUB',
  CREATE_GOAL = 'CREATE_GOAL',
  ALERTS_FEED = 'ALERTS_FEED',
  USER_PROFILE = 'USER_PROFILE'
}

export interface BankInstitution {
  id: string;
  name: string;
  logoUrl: string;
  accent: string;
}

export interface Goal {
  id: string;
  name: string;
  category: 'REAL ESTATE' | 'VENTURE' | 'LIFESTYLE' | 'PORTFOLIO';
  targetAmount: number;
  currentAmount: number;
  timelineMonths: number;
  monthlyContribution: number;
  arrivalDate: string;
  priority: boolean;
  momentumScore: string;
}

export interface AlertNotification {
  id: string;
  category: 'INTELLIGENCE' | 'SYSTEM' | 'SECURITY';
  title: string;
  timestampText: string;
  content: string;
  unread: boolean;
  actionRequested?: boolean;
  actionText?: string;
  secondaryActionText?: string;
}

export interface AssetRecord {
  id: string;
  type: 'Investments' | 'Property' | 'Cash';
  name: string;
  subText: string;
  value: number;
  changeRate: number;
  changePeriod: string;
  iconName: string;
  sparklinePoints: number[];
}

export interface SimulatorItem {
  id: string;
  name: string;
  complexity: 'Low' | 'Medium' | 'High';
  description: string;
  iconName: string;
}

export interface EvaluationRecord {
  id: string;
  name: string;
  statusText: string;
  statusType: 'success' | 'warning' | 'info';
  primaryValue: string;
  subValue: string;
}
