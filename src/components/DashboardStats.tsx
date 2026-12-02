import React from 'react';
import { Layers, Sparkles, Cpu, Heart, Globe, Lock } from 'lucide-react';
import { Language, ThemeMode } from '../types';
import { translations } from '../translations';

interface DashboardStatsProps {
  totalApps: number;
  geminiCanvasCount: number;
  aiStudioCount: number;
  favoritesCount: number;
  publicCount: number;
  privateCount: number;
  language: Language;
  theme: ThemeMode;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  totalApps,
  geminiCanvasCount,
  aiStudioCount,
  favoritesCount,
  publicCount,
  privateCount,
  language,
  theme,
}) => {
  const t = translations[language];
  const isDark = theme === 'dark';

  const stats = [
    {
      title: t.totalApps,
      count: totalApps,
      icon: Layers,
      gradient: 'from-indigo-500 to-blue-500',
      textColor: 'text-indigo-400',
    },
    {
      title: t.geminiCanvasApps,
      count: geminiCanvasCount,
      icon: Sparkles,
      gradient: 'from-purple-500 to-indigo-500',
      textColor: 'text-purple-400',
    },
    {
      title: t.aiStudioApps,
      count: aiStudioCount,
      icon: Cpu,
      gradient: 'from-pink-500 to-purple-500',
      textColor: 'text-pink-400',
    },
    {
      title: t.favoriteApps,
      count: favoritesCount,
      icon: Heart,
      gradient: 'from-rose-500 to-pink-500',
      textColor: 'text-rose-400',
    },
    {
      title: t.publicApps,
      count: publicCount,
      icon: Globe,
      gradient: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-400',
    },
    {
      title: t.privateApps,
      count: privateCount,
      icon: Lock,
      gradient: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className={`relative overflow-hidden p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
              isDark
                ? 'bg-slate-900/70 border-slate-800 text-white shadow-indigo-500/5'
                : 'bg-white/80 border-slate-200 text-slate-900 shadow-slate-200'
            } backdrop-blur-xl group`}
          >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity`}></div>
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-xl bg-slate-800/50 ${stat.textColor} border border-current/20`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-2xl font-black tracking-tight">
                {stat.count}
              </span>
            </div>
            <h3 className={`text-xs font-medium truncate ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {stat.title}
            </h3>
          </div>
        );
      })}
    </div>
  );
};
