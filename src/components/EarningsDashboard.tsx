import { useState } from 'react';
import { calculateEarnings, formatMoney } from '../lib/earnings';
import { useDashboardClock } from '../hooks/useDashboardClock';
import { WalletReward } from './WalletReward';
import type { DashboardSettings } from '../types';

interface Props { settings: DashboardSettings; now?: Date; onEdit: () => void; }

export function EarningsDashboard({ settings, now: suppliedNow, onEdit }: Props) {
  const liveNow = useDashboardClock();
  const [isPaused, setIsPaused] = useState(false);
  const [endedAt, setEndedAt] = useState<Date | null>(null);
  const effectiveNow = endedAt ?? (isPaused ? suppliedNow ?? liveNow : suppliedNow ?? liveNow);
  const snapshot = calculateEarnings(settings, effectiveNow);
  const progress = snapshot.estimatedDailyAmount === 0 ? 0 : snapshot.earnedAmount / snapshot.estimatedDailyAmount * 100;
  return <main className="dashboard"><header><button onClick={onEdit}>设置</button><WalletReward amount={formatMoney(settings.amount / 12, settings.currency, 'en-US')} /></header><section className="hero"><p>今天已赚</p><strong>{formatMoney(snapshot.earnedAmount, settings.currency, 'en-US')}</strong><small>按计划工作时间估算</small></section><section className="metrics"><div><span>已计薪</span><b>{Math.floor(snapshot.paidMinutes / 60)}小时 {snapshot.paidMinutes % 60}分</b></div><div><span>下班倒计时</span><b>{Math.floor(snapshot.remainingMinutes / 60)}小时 {snapshot.remainingMinutes % 60}分</b></div></section><div className="progress"><i style={{ width: `${progress}%` }} /></div><footer>{settings.startTime} – {settings.endTime}<span>休息 {settings.breakMinutes} 分钟</span></footer><nav><button onClick={() => setIsPaused((value) => !value)}>{isPaused ? '继续' : '暂停'}</button><button onClick={() => setEndedAt(new Date())}>结束今天</button></nav></main>;
}
