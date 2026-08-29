import { useState } from 'react';
import { SetupForm } from './components/SetupForm';
import { loadSettings, saveSettings } from './lib/storage';
import type { DashboardSettings } from './types';
import { EarningsDashboard } from './components/EarningsDashboard';

export default function App() {
  const [settings, setSettings] = useState<DashboardSettings | null>(() => loadSettings());
  function handleSave(nextSettings: DashboardSettings) { saveSettings(nextSettings); setSettings(nextSettings); }
  return settings ? <EarningsDashboard settings={settings} onEdit={() => setSettings(null)} /> : <SetupForm onSave={handleSave} />;
}
