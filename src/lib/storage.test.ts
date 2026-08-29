import { loadSettings, saveSettings } from './storage';
import type { DashboardSettings } from '../types';

const settings: DashboardSettings = { payType: 'hourly', amount: 30, currency: 'USD', startTime: '09:00', endTime: '18:00', breakMinutes: 60, timeZone: 'Asia/Shanghai' };

beforeEach(() => localStorage.clear());

test('saves and restores dashboard settings', () => {
  expect(saveSettings(settings)).toBe(true);
  expect(loadSettings()).toEqual(settings);
});
