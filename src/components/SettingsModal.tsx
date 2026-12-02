import React from 'react';
import { X, Settings as SettingsIcon, Globe, Moon, Sun, Database, Shield, Info } from 'lucide-react';
import { Language, ThemeMode, UserSettings } from '../types';
import { translations } from '../translations';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdateSettings: (newSettings: UserSettings) => void;
  onOpenExportImport: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onOpenExportImport,
}) => {
  const t = translations[settings.language];
  const isDark = settings.theme === 'dark';

  if (!isOpen) return null;

  const handleLanguageChange = (lang: Language) => {
    onUpdateSettings({ ...settings, language: lang });
  };

  const handleThemeChange = (theme: ThemeMode) => {
    onUpdateSettings({ ...settings, theme });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className={`w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl ${
        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black">{t.settings}</h2>
              <p className="text-xs text-slate-400">Manage preferences, theme, and language</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          
          {/* Language Preference */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-indigo-400" />
              <h3 className="font-bold text-sm">{t.language}</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleLanguageChange('gu')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition ${
                  settings.language === 'gu'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                ગુજરાતી (Default)
              </button>
              <button
                onClick={() => handleLanguageChange('hi')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition ${
                  settings.language === 'hi'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                हिन्दी
              </button>
              <button
                onClick={() => handleLanguageChange('en')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition ${
                  settings.language === 'en'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Theme Preference */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center gap-2 mb-3">
              {settings.theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              <h3 className="font-bold text-sm">{t.theme}</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleThemeChange('dark')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition ${
                  settings.theme === 'dark'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>{t.darkMode}</span>
              </button>
              <button
                onClick={() => handleThemeChange('light')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition ${
                  settings.theme === 'light'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-400" />
                <span>{t.lightMode}</span>
              </button>
            </div>
          </div>

          {/* Backup & Restore shortcut */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-400" />
                <div>
                  <h3 className="font-bold text-sm">{t.backupRestore}</h3>
                  <p className="text-xs text-slate-400">Export or import JSON backup files</p>
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenExportImport();
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition"
              >
                Open Backup
              </button>
            </div>
          </div>

          {/* App Info & Storage Mode */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm mb-1">Secure Local & Cloud Sync Mode</h3>
                <p className="text-xs text-slate-400 mb-2">
                  Applications are safely persisted in LocalStorage. Sync across devices is supported via JSON export/import backups.
                </p>
                <div className="flex items-center gap-2 text-[11px] text-indigo-400 font-medium">
                  <Info className="w-3.5 h-3.5" />
                  <span>Version 2.5.0 • YATISH AI APPS HUB PRO</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
