import { render, screen } from '@testing-library/react';
import { EarningsDashboard } from './EarningsDashboard';
import type { DashboardSettings } from '../types';

const settings: DashboardSettings = { payType: 'hourly', amount: 60, currency: 'USD', startTime: '09:00', endTime: '18:00', breakMinutes: 60, timeZone: 'Asia/Shanghai' };

test('shows the current estimated earnings', () => {
  render(<EarningsDashboard settings={settings} now={new Date('2026-08-29T10:00:00+08:00')} onEdit={() => {}} />);
  expect(screen.getByText('今天已赚')).toBeInTheDocument();
  expect(screen.getByText('$60.00')).toBeInTheDocument();
  expect(screen.getByText('按计划工作时间估算')).toBeInTheDocument();
});
