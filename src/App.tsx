import React, { useState, useEffect, useMemo } from 'react';
import { 
  getStoredApps, 
  saveStoredApps, 
  getStoredSettings, 
  saveStoredSettings, 
  checkDuplicateUrl 
} from './services/storage';
import { AppItem, Category, Platform, UserSettings } from './types';
import { translations } from './translations';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardStats } from './components/DashboardStats';
import { AppCard } from './components/AppCard';
import { AddEditAppModal } from './components/AddEditAppModal';
import { SettingsModal } from './components/SettingsModal';
import { ExportImportModal } from './components/ExportImportModal';
import { INITIAL_SEED_APPS } from './data/seedApps';
import { Sparkles, ArrowUpDown, Folder, Plus, Search } from 'lucide-react';

export default function App() {
  const [apps, setApps] = useState<AppItem[]>([]);
  const [settings, setSettings] = useState<UserSettings>({
    language: 'gu', // Default Gujarati
    theme: 'dark',
    storageMode: 'local',
    customCategories: []
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'All'>('All');
  const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'recent'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'most' | 'name'>('newest');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<AppItem | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isExportImportOpen, setIsExportImportOpen] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const loadedApps = getStoredApps();
    const loadedSettings = getStoredSettings();
    setApps(loadedApps);
    setSettings(loadedSettings);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleUpdateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    saveStoredSettings(newSettings);
  };

  const handleSaveApp = (appData: Omit<AppItem, 'id' | 'createdAt' | 'openCount' | 'isFavorite'> & { id?: string }) => {
    if (appData.id) {
      // Edit existing
      const updated = apps.map(app => {
        if (app.id === appData.id) {
          return {
            ...app,
            ...appData,
            updatedAt: new Date().toISOString()
          };
        }
        return app;
      });
      setApps(updated);
      saveStoredApps(updated);
      showToast('Application updated successfully!');
    } else {
      // Create new
      const newApp: AppItem = {
        id: `app-${Date.now()}`,
        name: appData.name,
        url: appData.url,
        platform: appData.platform,
        category: appData.category,
        prompt: appData.prompt,
        logo: appData.logo || '🚀',
        isPublic: appData.isPublic,
        isFavorite: false,
        createdAt: new Date().toISOString(),
        tags: appData.tags || [],
        openCount: 0
      };
      const updated = [newApp, ...apps];
      setApps(updated);
      saveStoredApps(updated);
      showToast('Application added successfully!');
    }
  };

  const handleDeleteApp = (id: string) => {
    const updated = apps.filter(app => app.id !== id);
    setApps(updated);
    saveStoredApps(updated);
    showToast('Application deleted successfully.');
  };

  const handleToggleFavorite = (id: string) => {
    const updated = apps.map(app => {
      if (app.id === id) {
        return { ...app, isFavorite: !app.isFavorite };
      }
      return app;
    });
    setApps(updated);
    saveStoredApps(updated);
  };

  const handleOpenApp = (app: AppItem) => {
    // Increment usage count and last opened timestamp
    const updated = apps.map(item => {
      if (item.id === app.id) {
        return {
          ...item,
          openCount: (item.openCount || 0) + 1,
          lastOpenedAt: new Date().toISOString()
        };
      }
      return item;
    });
    setApps(updated);
    saveStoredApps(updated);

    // Open URL in new browser tab
    window.open(app.url, '_blank', 'noopener,noreferrer');
  };

  const handleAddCustomCategory = (catName: string) => {
    if (!settings.customCategories.includes(catName)) {
      const newCustom = [...settings.customCategories, catName];
      const newSettings = { ...settings, customCategories: newCustom };
      handleUpdateSettings(newSettings);
      showToast(`Category "${catName}" added!`);
    }
  };

  const handleResetSeed = () => {
    setApps(INITIAL_SEED_APPS);
    saveStoredApps(INITIAL_SEED_APPS);
    showToast('Loaded default seed applications.');
  };

  const handleImportApps = (imported: AppItem[]) => {
    setApps(imported);
    saveStoredApps(imported);
  };

  // Filter & Sort Logic
  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      // Tab filter
      if (activeTab === 'favorites' && !app.isFavorite) return false;
      if (activeTab === 'recent' && !app.lastOpenedAt) return false;

      // Category filter
      if (selectedCategory !== 'All' && app.category !== selectedCategory) return false;

      // Platform filter
      if (selectedPlatform !== 'All' && app.platform !== selectedPlatform) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = app.name.toLowerCase().includes(q);
        const matchPrompt = app.prompt?.toLowerCase().includes(q);
        const matchPlatform = app.platform.toLowerCase().includes(q);
        const matchCategory = app.category.toLowerCase().includes(q);
        const matchTags = app.tags?.some(tag => tag.toLowerCase().includes(q));
        if (!matchName && !matchPrompt && !matchPlatform && !matchCategory && !matchTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'most') {
        return (b.openCount || 0) - (a.openCount || 0);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }, [apps, activeTab, selectedCategory, selectedPlatform, searchQuery, sortBy]);

  // Statistics
  const totalAppsCount = apps.length;
  const geminiCanvasCount = apps.filter(a => a.platform === 'Gemini Canvas').length;
  const aiStudioCount = apps.filter(a => a.platform === 'Google AI Studio').length;
  const favoritesCount = apps.filter(a => a.isFavorite).length;
  const publicCount = apps.filter(a => a.isPublic).length;
  const privateCount = apps.filter(a => !a.isPublic).length;

  const t = translations[settings.language];
  const isDark = settings.theme === 'dark';

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans transition-colors duration-300 selection:bg-indigo-500 selection:text-white`}>
      
      {/* Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        language={settings.language}
        setLanguage={(lang) => handleUpdateSettings({ ...settings, language: lang })}
        theme={settings.theme}
        setTheme={(theme) => handleUpdateSettings({ ...settings, theme })}
        onOpenAddModal={() => { setEditingApp(null); setIsAddModalOpen(true); }}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenExportImport={() => setIsExportImportOpen(true)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-2xl animate-bounce flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Dashboard Statistics */}
        <DashboardStats
          totalApps={totalAppsCount}
          geminiCanvasCount={geminiCanvasCount}
          aiStudioCount={aiStudioCount}
          favoritesCount={favoritesCount}
          publicCount={publicCount}
          privateCount={privateCount}
          language={settings.language}
          theme={settings.theme}
        />

        {/* Content Layout: Sidebar + App Grid */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Sidebar */}
          <Sidebar
            language={settings.language}
            theme={settings.theme}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedPlatform={selectedPlatform}
            setSelectedPlatform={setSelectedPlatform}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            customCategories={settings.customCategories}
            onAddCustomCategory={handleAddCustomCategory}
            totalAppsCount={totalAppsCount}
            favoritesCount={favoritesCount}
            geminiCanvasCount={geminiCanvasCount}
            aiStudioCount={aiStudioCount}
          />

          {/* Main App Library Section */}
          <main className="flex-1 w-full space-y-4">
            
            {/* Filter Bar & Sort */}
            <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
              isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white/70 border-slate-200'
            } backdrop-blur-xl shadow-lg shadow-indigo-500/5`}>
              
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  {activeTab === 'favorites' ? t.favorites : activeTab === 'recent' ? t.recentlyOpened : selectedCategory !== 'All' ? selectedCategory : selectedPlatform !== 'All' ? selectedPlatform : t.allApps}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  isDark ? 'bg-slate-800 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
                }`}>
                  {filteredApps.length} {filteredApps.length === 1 ? 'App' : 'Apps'}
                </span>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-400 font-medium hidden xs:inline">{t.sortBy}:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium outline-none border cursor-pointer ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="newest">{t.newest}</option>
                  <option value="oldest">{t.oldest}</option>
                  <option value="most">{t.mostOpened}</option>
                  <option value="name">{t.nameAZ}</option>
                </select>
              </div>

            </div>

            {/* Apps Grid */}
            {filteredApps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredApps.map((app) => (
                  <AppCard
                    key={app.id}
                    app={app}
                    language={settings.language}
                    theme={settings.theme}
                    onOpenApp={handleOpenApp}
                    onToggleFavorite={handleToggleFavorite}
                    onEditApp={(appToEdit) => { setEditingApp(appToEdit); setIsAddModalOpen(true); }}
                    onDeleteApp={handleDeleteApp}
                  />
                ))}
              </div>
            ) : (
              <div className={`p-12 text-center rounded-2xl border ${
                isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-slate-200'
              } flex flex-col items-center justify-center gap-4`}>
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-2xl">
                  🔍
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{t.noAppsFound}</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
                    Try adjusting your search query, clearing filters, or adding a new application to your library.
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedPlatform('All'); setActiveTab('all'); }}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition shadow"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            )}

          </main>

        </div>

      </div>

      {/* Footer */}
      <footer className={`mt-16 border-t py-8 px-4 sm:px-6 lg:px-8 text-center ${
        isDark ? 'bg-slate-950/95 border-slate-900 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="font-bold text-sm bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              {t.appName}
            </span>
            <span className="text-xs text-slate-500">v2.5.0</span>
          </div>
          <p className="text-xs font-medium">
            {t.footerText}
          </p>
          <div className="flex items-center gap-4 text-xs">
            <button onClick={() => setIsExportImportOpen(true)} className="hover:text-indigo-400 transition">
              {t.backupRestore}
            </button>
            <button onClick={() => setIsSettingsOpen(true)} className="hover:text-indigo-400 transition">
              {t.settings}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AddEditAppModal
        isOpen={isAddModalOpen}
        onClose={() => { setIsAddModalOpen(false); setEditingApp(null); }}
        onSave={handleSaveApp}
        editingApp={editingApp}
        customCategories={settings.customCategories}
        checkDuplicate={checkDuplicateUrl}
        language={settings.language}
        theme={settings.theme}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onOpenExportImport={() => setIsExportImportOpen(true)}
      />

      <ExportImportModal
        isOpen={isExportImportOpen}
        onClose={() => setIsExportImportOpen(false)}
        apps={apps}
        onImportApps={handleImportApps}
        onResetSeed={handleResetSeed}
        language={settings.language}
        theme={settings.theme}
      />

    </div>
  );
}
