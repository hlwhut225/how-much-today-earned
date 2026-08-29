import type { DashboardSettings } from '../types';

const STORAGE_KEY = 'earnings-dashboard-settings';

export function loadSettings(): DashboardSettings | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) as DashboardSettings : null;
  } catch {
    return null;
  }
}

export function saveSettings(settings: DashboardSettings): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}
