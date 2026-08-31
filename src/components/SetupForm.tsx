import { useState } from 'react';
import type { DashboardSettings, PayType } from '../types';
import { validateSettings } from '../lib/earnings';

interface SetupFormProps { initialSettings?: DashboardSettings; onSave: (settings: DashboardSettings) => void; }

export function SetupForm({ initialSettings, onSave }: SetupFormProps) {
  const [isExpanded, setIsExpanded] = useState(!initialSettings);
  const [payType, setPayType] = useState<PayType>(initialSettings?.payType ?? 'hourly');
  const [amount, setAmount] = useState(String(initialSettings?.amount ?? ''));
  const [currency, setCurrency] = useState(initialSettings?.currency ?? 'USD');
  const [startTime, setStartTime] = useState(initialSettings?.startTime ?? '09:00');
  const [endTime, setEndTime] = useState(initialSettings?.endTime ?? '18:00');
  const [breakMinutes, setBreakMinutes] = useState(String(initialSettings?.breakMinutes ?? 60));
  const [workDays, setWorkDays] = useState(String(initialSettings?.workDaysPerWeek ?? 5));
  const [errors, setErrors] = useState<string[]>([]);
  const timeZone = initialSettings?.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const kind = payType === 'hourly' ? '时薪' : payType === 'daily' ? '日薪' : '月薪';

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const settings: DashboardSettings = { payType, amount: Number(amount), currency, startTime, endTime, breakMinutes: Number(breakMinutes), workDaysPerWeek: payType === 'monthly' ? Number(workDays) : undefined, timeZone };
    const validationErrors = validateSettings(settings);
    setErrors(validationErrors);
    if (validationErrors.length === 0) { onSave(settings); setIsExpanded(false); }
  }

  return (
    <form className="setup-form" onSubmit={submit}>
      <div className="settings-heading">
        <h1>今天赚了多少？</h1>
        {initialSettings && <button type="button" onClick={() => setIsExpanded((value) => !value)}>{isExpanded ? '收起' : '修改'}</button>}
      </div>
      {!isExpanded && <p className="settings-summary">{kind} · {currency} {amount} · {startTime}–{endTime}</p>}
      {isExpanded && <div className="settings-fields">
        <label>收入类型<select value={payType} onChange={(event) => setPayType(event.target.value as PayType)}><option value="hourly">时薪</option><option value="daily">日薪</option><option value="monthly">月薪</option></select></label>
        <label>收入金额<input aria-label="收入金额" type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} /></label>
        <label>币种<select value={currency} onChange={(event) => setCurrency(event.target.value)}><option value="USD">美元 USD</option><option value="EUR">欧元 EUR</option><option value="GBP">英镑 GBP</option><option value="CAD">加元 CAD</option><option value="AUD">澳元 AUD</option><option value="JPY">日元 JPY</option><option value="CNY">人民币 CNY</option><option value="CHF">瑞士法郎 CHF</option><option value="KRW">韩元 KRW</option><option value="SGD">新加坡元 SGD</option><option value="HKD">港币 HKD</option></select></label>
        <label>上班时间<input type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} /></label>
        <label>下班时间<input type="time" value={endTime} onChange={(event) => setEndTime(event.target.value)} /></label>
        <label>休息分钟<input type="number" min="0" value={breakMinutes} onChange={(event) => setBreakMinutes(event.target.value)} /></label>
        {payType === 'monthly' && <label>每周工作天数<input type="number" min="1" max="7" value={workDays} onChange={(event) => setWorkDays(event.target.value)} /></label>}
        <p className="timezone">时区：{timeZone}</p>
        {errors.map((error) => <p key={error} role="alert">{error}</p>)}
        <button className="apply-settings" type="submit">应用设置</button>
      </div>}
    </form>
  );
}
