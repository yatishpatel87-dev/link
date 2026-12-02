import React, { useState } from 'react';
import { X, Download, Upload, Copy, Check, Database, RefreshCw, AlertTriangle } from 'lucide-react';
import { AppItem, Language, ThemeMode } from '../types';
import { translations } from '../translations';
import { INITIAL_SEED_APPS } from '../data/seedApps';

interface ExportImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppItem[];
  onImportApps: (importedApps: AppItem[]) => void;
  onResetSeed: () => void;
  language: Language;
  theme: ThemeMode;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  isOpen,
  onClose,
  apps,
  onImportApps,
  onResetSeed,
  language,
  theme,
}) => {
  const t = translations[language];
  const isDark = theme === 'dark';
  const [linksCopied, setLinksCopied] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');

  if (!isOpen) return null;

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(apps, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `yatish_ai_apps_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed)) {
            onImportApps(parsed);
            setImportSuccess(`Successfully imported ${parsed.length} applications!`);
            setImportError('');
            setTimeout(() => {
              setImportSuccess('');
              onClose();
            }, 1500);
          } else {
            setImportError('Invalid JSON format: Expected an array of applications.');
          }
        } catch (err) {
          setImportError('Failed to parse JSON file.');
        }
      };
    }
  };

  const handleCopyAllLinks = () => {
    const allUrls = apps.map(app => `${app.name}: ${app.url}`).join('\n');
    navigator.clipboard.writeText(allUrls);
    setLinksCopied(true);
    setTimeout(() => setLinksCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className={`w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl ${
        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black">{t.backupRestore}</h2>
              <p className="text-xs text-slate-400">Export, restore, or copy all application data</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {importError && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
            {importError}
          </div>
        )}

        {importSuccess && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
            {importSuccess}
          </div>
        )}

        <div className="space-y-6">
          
          {/* Export JSON */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <h3 className="font-bold text-sm mb-1">Export Library Backup (JSON)</h3>
            <p className="text-xs text-slate-400 mb-3">Download a complete JSON backup file of all your saved applications, categories, and favorites.</p>
            <button
              onClick={handleExportJson}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/20 transition"
            >
              <Download className="w-4 h-4" />
              <span>{t.exportJson} ({apps.length} Apps)</span>
            </button>
          </div>

          {/* Import JSON */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <h3 className="font-bold text-sm mb-1">Restore Backup (JSON)</h3>
            <p className="text-xs text-slate-400 mb-3">Upload a previously exported JSON backup file to restore your applications library.</p>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md shadow-indigo-500/20 transition cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>{t.importJson}</span>
              <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {/* Copy All Links */}
          <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
            <h3 className="font-bold text-sm mb-1">{t.copyAllLinks}</h3>
            <p className="text-xs text-slate-400 mb-3">Copy all application titles and URLs to your clipboard as a formatted text list.</p>
            <button
              onClick={handleCopyAllLinks}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs border transition ${
                linksCopied
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                  : isDark ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {linksCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{linksCopied ? t.allLinksCopied : t.copyAllLinks}</span>
            </button>
          </div>

          {/* Reset Defaults */}
          <div className={`p-4 rounded-2xl border border-amber-500/20 ${isDark ? 'bg-amber-500/5' : 'bg-amber-50/50'}`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-amber-400 mb-1">Reset Seed Applications</h3>
                <p className="text-xs text-slate-400 mb-3">Load pre-configured sample applications (Gemini Canvas & AI Studio templates).</p>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to load default seed apps? This will reset your library.")) {
                      onResetSeed();
                      onClose();
                    }
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Load Seed Apps</span>
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
