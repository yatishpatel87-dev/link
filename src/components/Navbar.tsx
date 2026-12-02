import React from 'react';
import { Search, Plus, Settings, Globe, Moon, Sun, Sparkles, Database } from 'lucide-react';
import { Language, ThemeMode } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  onOpenAddModal: () => void;
  onOpenSettings: () => void;
  onOpenExportImport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  language,
  setLanguage,
  theme,
  setTheme,
  onOpenAddModal,
  onOpenSettings,
  onOpenExportImport,
}) => {
  const t = translations[language];

  return (
    <header className={`sticky top-0 z-30 backdrop-blur-xl border-b ${
      theme === 'dark' 
        ? 'bg-slate-950/80 border-slate-800/80 text-white' 
        : 'bg-white/80 border-slate-200/80 text-slate-900'
    } transition-colors duration-300 shadow-lg shadow-indigo-500/5`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
            <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center shadow-xl ${
              theme === 'dark' ? 'bg-slate-900 text-indigo-400' : 'bg-white text-indigo-600'
            } border border-indigo-500/30`}>
              <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-wider bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {t.appName}
              </h1>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-indigo-500/20 text-indigo-400 rounded-full border border-indigo-500/30">
                PRO HUB
              </span>
            </div>
            <p className="text-xs text-indigo-300/80 font-medium hidden md:block">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-2 sm:mx-6">
          <div className="relative">
            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all outline-none border ${
                theme === 'dark'
                  ? 'bg-slate-900/90 border-slate-700/80 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
                  : 'bg-slate-100 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
              }`}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs px-1.5 py-0.5 rounded bg-slate-700/50 hover:bg-slate-700 text-slate-300"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Actions & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Language Selector */}
          <div className="relative flex items-center">
            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold ${
              theme === 'dark' ? 'bg-slate-900 border-slate-800 text-indigo-300' : 'bg-slate-100 border-slate-200 text-indigo-700'
            }`}>
              <Globe className="w-3.5 h-3.5" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                aria-label={t.language}
                className="bg-transparent outline-none cursor-pointer font-medium"
              >
                <option value="gu" className={theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>ગુજરાતી</option>
                <option value="hi" className={theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>हिन्दी</option>
                <option value="en" className={theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>English</option>
              </select>
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title={theme === 'dark' ? t.lightMode : t.darkMode}
            className={`p-2.5 rounded-xl border transition-all ${
              theme === 'dark'
                ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'
            }`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Backup / Export Import Button */}
          <button
            onClick={onOpenExportImport}
            title={t.backupRestore}
            className={`hidden sm:flex p-2.5 rounded-xl border transition-all ${
              theme === 'dark'
                ? 'bg-slate-900 border-slate-800 text-emerald-400 hover:bg-slate-800'
                : 'bg-slate-100 border-slate-200 text-emerald-600 hover:bg-slate-200'
            }`}
          >
            <Database className="w-4 h-4" />
          </button>

          {/* Settings Modal Button */}
          <button
            onClick={onOpenSettings}
            title={t.settings}
            className={`p-2.5 rounded-xl border transition-all ${
              theme === 'dark'
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Add App CTA Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden xs:inline">{t.addNewApp}</span>
          </button>

        </div>

      </div>
    </header>
  );
};
