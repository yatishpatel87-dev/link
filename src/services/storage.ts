import { AppItem, UserSettings } from '../types';
import { INITIAL_SEED_APPS, DEFAULT_CATEGORIES } from '../data/seedApps';

const STORAGE_KEY_APPS = 'yatish_ai_apps_hub_items_v1';
const STORAGE_KEY_SETTINGS = 'yatish_ai_apps_hub_settings_v1';

export function getStoredApps(): AppItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_APPS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(INITIAL_SEED_APPS));
      return INITIAL_SEED_APPS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading apps from localStorage', err);
    return INITIAL_SEED_APPS;
  }
}

export function saveStoredApps(apps: AppItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(apps));
  } catch (err) {
    console.error('Error saving apps to localStorage', err);
  }
}

export function getStoredSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) {
      const defaultSettings: UserSettings = {
        language: 'gu', // Default language Gujarati
        theme: 'dark',
        storageMode: 'local',
        customCategories: []
      };
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(defaultSettings));
      return defaultSettings;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading settings', err);
    return {
      language: 'gu',
      theme: 'dark',
      storageMode: 'local',
      customCategories: []
    };
  }
}

export function saveStoredSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch (err) {
    console.error('Error saving settings', err);
  }
}

export function checkDuplicateUrl(url: string, excludeId?: string, apps?: AppItem[]): boolean {
  const currentApps = apps || getStoredApps();
  const normalizedUrl = url.trim().toLowerCase().replace(/\/$/, '');
  return currentApps.some(app => {
    if (excludeId && app.id === excludeId) return false;
    const appNorm = app.url.trim().toLowerCase().replace(/\/$/, '');
    return appNorm === normalizedUrl;
  });
}
