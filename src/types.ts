export type PayType = 'hourly' | 'daily' | 'monthly';

export interface DashboardSettings {
  payType: PayType;
  amount: number;
  currency: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  workDaysPerWeek?: number;
  timeZone: string;
}

export interface EarningsSnapshot {
  earnedAmount: number;
  estimatedDailyAmount: number;
  paidMinutes: number;
  remainingMinutes: number;
  phase: 'before' | 'working' | 'break' | 'ended';
}
