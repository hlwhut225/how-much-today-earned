import type { DashboardSettings, EarningsSnapshot } from '../types';

const MINUTES_PER_HOUR = 60;
const WEEKS_PER_MONTH = 52 / 12;

function parseTime(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * MINUTES_PER_HOUR + minutes;
}

function getMinutesInTimeZone(now: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return value('hour') * MINUTES_PER_HOUR + value('minute');
}

export function validateSettings(settings: DashboardSettings): string[] {
  const errors: string[] = [];
  if (!Number.isFinite(settings.amount) || settings.amount <= 0) errors.push('收入金额必须大于零');
  if (!Number.isFinite(settings.breakMinutes) || settings.breakMinutes < 0) errors.push('休息时间不能为负数');
  if (!settings.startTime || !settings.endTime || parseTime(settings.endTime) <= parseTime(settings.startTime)) errors.push('下班时间必须晚于上班时间');
  if (settings.payType === 'monthly' && (!settings.workDaysPerWeek || settings.workDaysPerWeek <= 0)) errors.push('请填写每周工作天数');
  return errors;
}

export function calculateEarnings(settings: DashboardSettings, now: Date): EarningsSnapshot {
  const start = parseTime(settings.startTime);
  const end = parseTime(settings.endTime);
  const shiftMinutes = Math.max(0, end - start);
  const breakMinutes = Math.min(Math.max(0, settings.breakMinutes), shiftMinutes);
  const breakStart = start + Math.floor((shiftMinutes - breakMinutes) / 2);
  const current = getMinutesInTimeZone(now, settings.timeZone);
  const elapsedShift = Math.min(Math.max(current - start, 0), shiftMinutes);
  const elapsedBreak = Math.min(Math.max(current - breakStart, 0), breakMinutes);
  const paidMinutes = Math.max(0, elapsedShift - elapsedBreak);
  const totalPaidMinutes = shiftMinutes - breakMinutes;
  const hourlyRate = settings.payType === 'hourly' ? settings.amount : settings.payType === 'daily'
    ? settings.amount / totalPaidMinutes * MINUTES_PER_HOUR
    : settings.amount / (WEEKS_PER_MONTH * (settings.workDaysPerWeek ?? 0) * (totalPaidMinutes / MINUTES_PER_HOUR));
  const earnedAmount = totalPaidMinutes === 0 ? 0 : hourlyRate * paidMinutes / MINUTES_PER_HOUR;
  const phase: EarningsSnapshot['phase'] = current < start ? 'before' : current >= end ? 'ended' : current >= breakStart && current < breakStart + breakMinutes ? 'break' : 'working';
  return { earnedAmount, estimatedDailyAmount: totalPaidMinutes === 0 ? 0 : hourlyRate * totalPaidMinutes / MINUTES_PER_HOUR, paidMinutes, remainingMinutes: Math.max(0, totalPaidMinutes - paidMinutes), phase };
}

export function formatMoney(amount: number, currency: string, locale: string): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
}
