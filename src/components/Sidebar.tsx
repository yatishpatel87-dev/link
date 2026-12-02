import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Folder, 
  Cpu, 
  Heart, 
  Clock, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Globe, 
  Layers, 
  Sparkles,
  Bookmark
} from 'lucide-react';
import { Language, Platform, Category, ThemeMode } from '../types';
import { translations } from '../translations';
import { DEFAULT_CATEGORIES } from '../data/seedApps';

interface SidebarProps {
  language: Language;
  theme: ThemeMode;
  selectedCategory: Category | 'All';
  setSelectedCategory: (cat: Category | 'All') => void;
  selectedPlatform: Platform | 'All';
  setSelectedPlatform: (plat: Platform | 'All') => void;
  activeTab: 'all' | 'favorites' | 'recent';
  setActiveTab: (tab: 'all' | 'favorites' | 'recent') => void;
  customCategories: string[];
  onAddCustomCategory: (catName: string) => void;
  totalAppsCount: number;
  favoritesCount: number;
  geminiCanvasCount: number;
  aiStudioCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  language,
  theme,
  selectedCategory,
  setSelectedCategory,
  selectedPlatform,
  setSelectedPlatform,
  activeTab,
  setActiveTab,
  customCategories,
  onAddCustomCategory,
  totalAppsCount,
  favoritesCount,
  geminiCanvasCount,
  aiStudioCount,
}) => {
  const t = translations[language];
  const [showCatInput, setShowCatInput] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [platformsOpen, setPlatformsOpen] = useState(true);

  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];

  const platforms: Platform[] = [
    'Gemini Canvas',
    'Google AI Studio',
    'Other AI Platform',
    'HTML App',
    'PWA',
    'Web Link'
  ];

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCatName.trim()) {
      onAddCustomCategory(newCatName.trim());
      setNewCatName('');
      setShowCatInput(false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <aside className={`w-full lg:w-72 shrink-0 p-4 lg:p-6 rounded-2xl border ${
      isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white/70 border-slate-200 text-slate-700'
    } backdrop-blur-xl shadow-xl shadow-indigo-500/5 flex flex-col gap-6`}>
      
      {/* Quick Navigation Tabs */}
      <div className="space-y-1.5">
        <button
          onClick={() => { setActiveTab('all'); setSelectedCategory('All'); setSelectedPlatform('All'); }}
          className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium text-sm transition-all ${
            activeTab === 'all' && selectedCategory === 'All' && selectedPlatform === 'All'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
              : isDark ? 'hover:bg-slate-800/80 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-4 h-4" />
            <span>{t.allApps}</span>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
            activeTab === 'all' && selectedCategory === 'All' && selectedPlatform === 'All'
              ? 'bg-white/20 text-white'
              : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-600'
          }`}>
            {totalAppsCount}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('favorites'); }}
          className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium text-sm transition-all ${
            activeTab === 'favorites'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
              : isDark ? 'hover:bg-slate-800/80 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-3">
            <Heart className="w-4 h-4 text-pink-400 fill-pink-400/20" />
            <span>{t.favorites}</span>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
            activeTab === 'favorites'
              ? 'bg-white/20 text-white'
              : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-600'
          }`}>
            {favoritesCount}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('recent'); }}
          className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium text-sm transition-all ${
            activeTab === 'recent'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
              : isDark ? 'hover:bg-slate-800/80 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>{t.recentlyOpened}</span>
          </div>
        </button>
      </div>

      <hr className={isDark ? 'border-slate-800' : 'border-slate-200'} />

      {/* Categories Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <button 
            onClick={() => setCategoriesOpen(!categoriesOpen)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 hover:text-indigo-300"
          >
            <Folder className="w-3.5 h-3.5" />
            <span>{t.categories}</span>
            {categoriesOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
          <button
            onClick={() => setShowCatInput(!showCatInput)}
            title={t.addCategory}
            className="p-1 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {showCatInput && (
          <form onSubmit={handleCreateCategory} className="space-y-2 pt-1">
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="Category name..."
              className={`w-full px-3 py-1.5 rounded-lg text-xs outline-none border ${
                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
              }`}
              autoFocus
            />
            <div className="flex gap-1">
              <button type="submit" className="flex-1 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs rounded font-medium">Save</button>
              <button type="button" onClick={() => setShowCatInput(false)} className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs rounded">Cancel</button>
            </div>
          </form>
        )}

        {categoriesOpen && (
          <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
            <button
              onClick={() => { setSelectedCategory('All'); setActiveTab('all'); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
                selectedCategory === 'All' && activeTab === 'all'
                  ? 'bg-indigo-500/20 text-indigo-400 font-bold border-l-2 border-indigo-500'
                  : isDark ? 'hover:bg-slate-800/50 text-slate-400' : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              All Categories
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setActiveTab('all'); }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                  selectedCategory === cat && activeTab === 'all'
                    ? 'bg-indigo-500/20 text-indigo-400 font-bold border-l-2 border-indigo-500'
                    : isDark ? 'hover:bg-slate-800/50 text-slate-400' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <span className="truncate">{cat}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <hr className={isDark ? 'border-slate-800' : 'border-slate-200'} />

      {/* Platform Filter Section */}
      <div className="space-y-2">
        <button 
          onClick={() => setPlatformsOpen(!platformsOpen)}
          className="w-full flex items-center justify-between px-1 text-xs font-bold uppercase tracking-wider text-purple-400 hover:text-purple-300"
        >
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.platforms}</span>
          </div>
          {platformsOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>

        {platformsOpen && (
          <div className="space-y-1">
            <button
              onClick={() => { setSelectedPlatform('All'); setActiveTab('all'); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
                selectedPlatform === 'All' && activeTab === 'all'
                  ? 'bg-purple-500/20 text-purple-400 font-bold border-l-2 border-purple-500'
                  : isDark ? 'hover:bg-slate-800/50 text-slate-400' : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              All Platforms
            </button>
            {platforms.map((plat) => (
              <button
                key={plat}
                onClick={() => { setSelectedPlatform(plat); setActiveTab('all'); }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                  selectedPlatform === plat && activeTab === 'all'
                    ? 'bg-purple-500/20 text-purple-400 font-bold border-l-2 border-purple-500'
                    : isDark ? 'hover:bg-slate-800/50 text-slate-400' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <span className="truncate">{plat}</span>
                {plat === 'Gemini Canvas' && (
                  <span className="text-[10px] px-1.5 py-0.2 bg-indigo-500/20 text-indigo-300 rounded">
                    {geminiCanvasCount}
                  </span>
                )}
                {plat === 'Google AI Studio' && (
                  <span className="text-[10px] px-1.5 py-0.2 bg-purple-500/20 text-purple-300 rounded">
                    {aiStudioCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

    </aside>
  );
};
