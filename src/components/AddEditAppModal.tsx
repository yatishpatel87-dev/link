import React, { useState, useEffect } from 'react';
import { X, Sparkles, Globe, Lock, AlertCircle, Check } from 'lucide-react';
import { AppItem, Platform, Category, Language, ThemeMode } from '../types';
import { translations } from '../translations';
import { DEFAULT_CATEGORIES } from '../data/seedApps';

interface AddEditAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (appData: Omit<AppItem, 'id' | 'createdAt' | 'openCount' | 'isFavorite'> & { id?: string }) => void;
  editingApp?: AppItem | null;
  customCategories: string[];
  checkDuplicate: (url: string, excludeId?: string) => boolean;
  language: Language;
  theme: ThemeMode;
}

const EMOJI_PRESETS = ['🚀', '🤖', '💡', '🎨', '🧠', '📚', '⚡', '🎮', '💻', '📊', '🎬', '✨', '🌐', '🔮', '📐', '🎯'];

export const AddEditAppModal: React.FC<AddEditAppModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingApp,
  customCategories,
  checkDuplicate,
  language,
  theme,
}) => {
  const t = translations[language];
  const isDark = theme === 'dark';

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [platform, setPlatform] = useState<Platform>('Gemini Canvas');
  const [category, setCategory] = useState<Category>('AI Tools');
  const [prompt, setPrompt] = useState('');
  const [logo, setLogo] = useState('🚀');
  const [isPublic, setIsPublic] = useState(true);
  const [tagsInput, setTagsInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [warningMsg, setWarningMsg] = useState('');

  useEffect(() => {
    if (editingApp) {
      setName(editingApp.name);
      setUrl(editingApp.url);
      setPlatform(editingApp.platform);
      setCategory(editingApp.category);
      setPrompt(editingApp.prompt);
      setLogo(editingApp.logo || '🚀');
      setIsPublic(editingApp.isPublic);
      setTagsInput(editingApp.tags ? editingApp.tags.join(', ') : '');
    } else {
      setName('');
      setUrl('');
      setPlatform('Gemini Canvas');
      setCategory('AI Tools');
      setPrompt('');
      setLogo('🚀');
      setIsPublic(true);
      setTagsInput('');
    }
    setErrorMsg('');
    setWarningMsg('');
  }, [editingApp, isOpen]);

  if (!isOpen) return null;

  const handleUrlChange = (newUrl: string) => {
    setUrl(newUrl);
    if (newUrl.trim()) {
      const isDup = checkDuplicate(newUrl.trim(), editingApp?.id);
      if (isDup) {
        setWarningMsg('⚠️ Warning: An application with this exact URL already exists in your library.');
      } else {
        setWarningMsg('');
      }
    } else {
      setWarningMsg('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter application name.');
      return;
    }
    if (!url.trim()) {
      setErrorMsg('Please enter application URL.');
      return;
    }

    const tags = tagsInput
      ? tagsInput.split(',').map(tag => tag.trim()).filter(Boolean)
      : [];

    onSave({
      ...(editingApp ? { id: editingApp.id } : {}),
      name: name.trim(),
      url: url.trim(),
      platform,
      category,
      prompt: prompt.trim(),
      logo,
      isPublic,
      tags,
      updatedAt: new Date().toISOString(),
    });
    onClose();
  };

  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className={`w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto ${
        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black">
                {editingApp ? t.update : t.addNewApp}
              </h2>
              <p className="text-xs text-slate-400">Save and organize your AI application link</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {warningMsg && (
          <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{warningMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name & URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
                {t.appNameLabel} *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Gemini Code Assistant"
                className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition ${
                  isDark 
                    ? 'bg-slate-800/80 border-slate-700 text-white focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'
                }`}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
                {t.appUrlLabel} *
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://..."
                className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition ${
                  isDark 
                    ? 'bg-slate-800/80 border-slate-700 text-white focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'
                }`}
                required
              />
            </div>
          </div>

          {/* Platform & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
                {t.platformLabel}
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition ${
                  isDark 
                    ? 'bg-slate-800/80 border-slate-700 text-white focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'
                }`}
              >
                <option value="Gemini Canvas">Gemini Canvas</option>
                <option value="Google AI Studio">Google AI Studio</option>
                <option value="Other AI Platform">Other AI Platform</option>
                <option value="HTML App">HTML App</option>
                <option value="PWA">PWA</option>
                <option value="Web Link">Web Link</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
                {t.categoryLabel}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition ${
                  isDark 
                    ? 'bg-slate-800/80 border-slate-700 text-white focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'
                }`}
              >
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Logo / Emoji Picker */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
              {t.logoLabel}
            </label>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-2xl">
                {logo}
              </div>
              <input
                type="text"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                maxLength={4}
                placeholder="Emoji or 🚀"
                className={`w-32 px-4 py-2.5 rounded-xl text-sm border outline-none text-center ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {EMOJI_PRESETS.map((em) => (
                <button
                  type="button"
                  key={em}
                  onClick={() => setLogo(em)}
                  className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition ${
                    logo === em 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
              {t.promptLabel}
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="Enter AI prompt or instructions used for this app..."
              className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition ${
                isDark 
                  ? 'bg-slate-800/80 border-slate-700 text-white focus:border-indigo-500' 
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'
              }`}
            ></textarea>
          </div>

          {/* Tags & Public/Private */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
                {t.tagsLabel}
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="ai, gemini, productivity"
                className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition ${
                  isDark 
                    ? 'bg-slate-800/80 border-slate-700 text-white focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-indigo-400">
                Status
              </label>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPublic(true)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition ${
                    isPublic 
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' 
                      : isDark ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span>{t.publicStatus}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPublic(false)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition ${
                    !isPublic 
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-400' 
                      : isDark ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}
                >
                  <Lock className="w-4 h-4" />
                  <span>{t.privateStatus}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/40">
            <button
              type="button"
              onClick={onClose}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-lg shadow-indigo-500/30 transition transform hover:-translate-y-0.5"
            >
              {editingApp ? t.update : t.save}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
