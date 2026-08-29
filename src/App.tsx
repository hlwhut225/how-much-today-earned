import { useState } from 'react';
import { SetupForm } from './components/SetupForm';
import { loadSettings, saveSettings } from './lib/storage';
import type { DashboardSettings } from './types';

export default function App() {
  const [settings, setSettings] = useState<DashboardSettings | null>(() => loadSettings());
  function handleSave(nextSettings: DashboardSettings) { saveSettings(nextSettings); setSettings(nextSettings); }
  return settings ? <main><h1>今天赚了多少？</h1><p>设置已保存，仪表盘即将上线。</p><button onClick={() => setSettings(null)}>修改设置</button></main> : <SetupForm onSave={handleSave} />;
}
