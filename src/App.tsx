import { useState } from 'react';
import { SetupForm } from './components/SetupForm';
import { loadSettings, saveSettings } from './lib/storage';
import type { DashboardSettings } from './types';
import { EarningsDashboard } from './components/EarningsDashboard';

export default function App() {
  const [settings, setSettings] = useState<DashboardSettings | null>(() => loadSettings());

  function handleSave(nextSettings: DashboardSettings) {
    saveSettings(nextSettings);
    setSettings(nextSettings);
  }

  return <main className="workbench"><section className="settings-panel" aria-labelledby="settings-title"><SetupForm initialSettings={settings ?? undefined} onSave={handleSave} /></section>{settings ? <EarningsDashboard settings={settings} /> : <section className="earnings-empty" aria-label="今日收入"><p>今日收入</p><strong>等待应用设置</strong><small>填写并应用上方设置后，这里会实时显示今天已赚。</small></section>}</main>;
}
