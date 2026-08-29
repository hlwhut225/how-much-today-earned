import { calculateEarnings, formatMoney, validateSettings } from './earnings';
import type { DashboardSettings } from '../types';

const hourlySettings: DashboardSettings = {
  payType: 'hourly', amount: 60, currency: 'USD', startTime: '09:00', endTime: '18:00', breakMinutes: 60, timeZone: 'Asia/Shanghai',
};

test('calculates hourly pay from planned shift time', () => {
  expect(calculateEarnings(hourlySettings, new Date('2026-08-29T10:00:00+08:00')).earnedAmount).toBe(60);
});

test('deducts the midpoint break only after it starts', () => {
  expect(calculateEarnings(hourlySettings, new Date('2026-08-29T13:30:00+08:00')).paidMinutes).toBe(240);
});

test('caps earnings after the workday ends', () => {
  expect(calculateEarnings(hourlySettings, new Date('2026-08-29T20:00:00+08:00')).earnedAmount).toBe(480);
});

test('calculates daily pay as a proportion of paid minutes', () => {
  const daily = { ...hourlySettings, payType: 'daily' as const, amount: 480 };
  expect(calculateEarnings(daily, new Date('2026-08-29T13:30:00+08:00')).earnedAmount).toBe(240);
});

test('calculates monthly pay using average working weeks', () => {
  const monthly = { ...hourlySettings, payType: 'monthly' as const, amount: 5200, workDaysPerWeek: 5 };
  expect(calculateEarnings(monthly, new Date('2026-08-29T10:00:00+08:00')).earnedAmount).toBeCloseTo(30, 2);
});

test('rejects an overnight shift and missing monthly work days', () => {
  expect(validateSettings({ ...hourlySettings, endTime: '09:00' })).toContain('下班时间必须晚于上班时间');
  expect(validateSettings({ ...hourlySettings, payType: 'monthly' })).toContain('请填写每周工作天数');
});

test('formats currency using the browser formatter', () => {
  expect(formatMoney(12.5, 'USD', 'en-US')).toBe('$12.50');
});
