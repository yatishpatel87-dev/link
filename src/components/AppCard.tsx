import React, { useState } from 'react';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  Heart, 
  Edit3, 
  Trash2, 
  Globe, 
  Lock, 
  Tag as TagIcon, 
  Eye 
} from 'lucide-react';
import { AppItem, Language, ThemeMode } from '../types';
import { translations } from '../translations';

interface AppCardProps {
  app: AppItem;
  language: Language;
  theme: ThemeMode;
  onOpenApp: (app: AppItem) => void;
  onToggleFavorite: (id: string) => void;
  onEditApp: (app: AppItem) => void;
  onDeleteApp: (id: string) => void;
}

export const AppCard: React.FC<AppCardProps> = ({
  app,
  language,
  theme,
  onOpenApp,
  onToggleFavorite,
  onEditApp,
  onDeleteApp,
}) => {
  const t = translations[language];
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(app.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPlatformBadgeColor = (platform: string) => {
    switch (platform) {
      case 'Gemini Canvas': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30';
      case 'Google AI Studio': return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Other AI Platform': return 'bg-pink-500/10 text-pink-400 border-pink-500/30';
      case 'HTML App': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'PWA': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className={`group relative rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between ${
      isDark
        ? 'bg-slate-900/80 border-slate-800 text-white shadow-indigo-500/5 hover:border-indigo-500/50'
        : 'bg-white/90 border-slate-200 text-slate-900 shadow-slate-200 hover:border-indigo-400'
    } backdrop-blur-xl`}>
      
      {/* Top Section: Logo, Title, Actions */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner border ${
              isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-100 border-slate-200'
            }`}>
              {app.logo || '🚀'}
            </div>
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border mb-1 ${getPlatformBadgeColor(app.platform)}`}>
                {app.platform}
              </span>
              <h3 className="font-bold text-base sm:text-lg leading-snug line-clamp-1 group-hover:text-indigo-400 transition-colors">
                {app.name}
              </h3>
            </div>
          </div>

          {/* Favorite Button */}
          <button
            onClick={() => onToggleFavorite(app.id)}
            title="Favorite"
            className={`p-2 rounded-xl transition-all ${
              app.isFavorite 
                ? 'bg-rose-500/20 text-rose-500 border border-rose-500/30' 
                : isDark ? 'bg-slate-800/50 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:text-slate-900'
            }`}
          >
            <Heart className={`w-4 h-4 ${app.isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Category & Public/Private Badge */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className={`text-xs px-2.5 py-1 rounded-lg font-medium border ${
            isDark ? 'bg-slate-800/60 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}>
            📁 {app.category}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-lg flex items-center gap-1 font-medium ${
            app.isPublic 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}>
            {app.isPublic ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
            {app.isPublic ? t.publicStatus : t.privateStatus}
          </span>
          <span className={`text-[11px] px-2 py-0.5 rounded-lg font-medium ml-auto ${
            isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
          }`}>
            👁️ {app.openCount} {t.usageCount}
          </span>
        </div>

        {/* AI Prompt */}
        <div className={`p-3 rounded-xl mb-3 border ${
          isDark ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">💡 AI Prompt</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(app.prompt);
                alert('Prompt copied to clipboard!');
              }}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold underline"
            >
              Copy Prompt
            </button>
          </div>
          <p className={`text-xs sm:text-sm line-clamp-3 font-mono ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {app.prompt || 'No prompt specified.'}
          </p>
        </div>

        {/* Tags */}
        {app.tags && app.tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap mb-4">
            <TagIcon className="w-3 h-3 text-indigo-400" />
            {app.tags.map((tag, idx) => (
              <span key={idx} className={`text-[10px] px-2 py-0.5 rounded-md ${
                isDark ? 'bg-indigo-500/10 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
              }`}>
                #{tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {/* Copy Link */}
          <button
            onClick={handleCopyLink}
            title={t.copyLink}
            className={`p-2 rounded-xl text-xs font-medium border flex items-center gap-1 transition ${
              copied 
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                : isDark ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="text-[11px] hidden xs:inline">{copied ? t.linkCopied : t.copyLink}</span>
          </button>

          {/* Edit */}
          <button
            onClick={() => onEditApp(app)}
            title={t.edit}
            className={`p-2 rounded-xl border transition ${
              isDark ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDeleteApp(app.id)}
            title={t.delete}
            className={`p-2 rounded-xl border transition text-rose-400 ${
              isDark ? 'bg-slate-800/80 border-slate-700 hover:bg-rose-500/20' : 'bg-slate-100 border-slate-200 hover:bg-rose-50'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Open App CTA */}
        <button
          onClick={() => onOpenApp(app)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md shadow-indigo-500/20 transition transform hover:scale-105"
        >
          <span>{t.openApp}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
