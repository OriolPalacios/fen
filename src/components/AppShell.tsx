import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CloudSun,
  Home,
  Languages,
  MoreHorizontal,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { t, type TranslationKey } from '../i18n/translations';
import type { Language, ScreenId } from '../types';

interface AppShellProps {
  screen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onLoginClick?: () => void;
  aiSource: 'gemini' | 'local';
  isAnalyzing: boolean;
  onRefreshAi: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  children: React.ReactNode;
}

const BACK_TARGET: Partial<Record<ScreenId, { to: ScreenId; labelKey: TranslationKey }>> = {
  risks: { to: 'climate', labelKey: 'backToClimate' },
  profile: { to: 'more', labelKey: 'backToMore' },
  pests: { to: 'more', labelKey: 'backToMore' },
  production: { to: 'more', labelKey: 'backToMore' },
  simulator: { to: 'more', labelKey: 'backToMore' },
  business: { to: 'more', labelKey: 'backToMore' },
  training: { to: 'more', labelKey: 'backToMore' },
  market: { to: 'more', labelKey: 'backToMore' },
  whatsapp: { to: 'more', labelKey: 'backToMore' },
};

const LANGUAGE_OPTIONS: { code: Language; name: string; sub: string }[] = [
  { code: 'es', name: 'Español', sub: 'Perú' },
  { code: 'qu', name: 'Runasimi (Quechua)', sub: 'Cusco · Quechua Sureño' },
];

export const AppShell: React.FC<AppShellProps> = ({
  screen,
  onNavigate,
  onLoginClick,
  aiSource,
  isAnalyzing,
  onRefreshAi,
  language,
  onLanguageChange,
  children,
}) => {
  const mainRef = useRef<HTMLElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const [langOpen, setLangOpen] = useState(false);

  const showBottomNav = screen !== 'landing' && screen !== 'register';
  const backInfo = BACK_TARGET[screen];

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  useEffect(() => {
    if (!langOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [langOpen]);

  const activeTab: 'home' | 'climate' | 'plan' | 'more' =
    screen === 'home'
      ? 'home'
      : screen === 'climate' || screen === 'risks'
        ? 'climate'
        : screen === 'plan'
          ? 'plan'
          : 'more';

  return (
    <div className="h-dvh overflow-hidden bg-gradient-to-br from-[#071F17] via-[#0D3326] to-[#134E3A] flex justify-center sm:items-center sm:p-4">
      <div className="w-full max-w-[430px] h-full sm:h-[min(860px,calc(100dvh-2rem))] bg-[#EEF6F1] sm:rounded-[28px] sm:shadow-2xl sm:border sm:border-lime-400/25 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <header className="bg-white/95 backdrop-blur border-b border-emerald-950/10 px-4 py-3 flex items-center justify-between gap-2 shrink-0 z-30">
          <button
            type="button"
            onClick={() => onNavigate(showBottomNav ? 'home' : 'landing')}
            className="flex items-center gap-2 text-left cursor-pointer shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0F3D2E] via-[#15803D] to-[#84CC16] text-white font-bold text-sm flex items-center justify-center shadow-sm">
              Y
            </span>
            <span className="font-semibold text-[15px] text-gray-900 tracking-tight">
              YakuSmart
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            {screen === 'landing' && (
              <button
                type="button"
                onClick={() => (onLoginClick ? onLoginClick() : onNavigate('home'))}
                className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                {t(language, 'login')}
              </button>
            )}

            {screen === 'register' && (
              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                {t(language, 'backHome')}
              </button>
            )}

            {showBottomNav && (
              <>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                    aiSource === 'gemini'
                      ? 'bg-lime-300/35 text-[#0F3D2E] border-lime-400/70'
                      : 'bg-sky-50 text-sky-700 border-sky-200'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  {isAnalyzing
                    ? t(language, 'analyzing')
                    : aiSource === 'gemini'
                      ? t(language, 'aiGemini')
                      : t(language, 'demoLocal')}
                </span>
                <button
                  type="button"
                  onClick={onRefreshAi}
                  disabled={isAnalyzing}
                  title="Actualizar clima y análisis IA"
                  className="p-1.5 rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
                </button>
              </>
            )}

            {/* Google-style Language Selector Button + 150ms ease-out Dropdown */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-label={t(language, 'chooseLanguage')}
                aria-expanded={langOpen}
                aria-haspopup="menu"
                className={`p-1.5 rounded-full border transition-colors cursor-pointer flex items-center justify-center ${
                  langOpen || language === 'qu'
                    ? 'bg-[#E4F4EA] border-emerald-300 text-[#12372A]'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Languages className="w-4 h-4" />
              </button>

              <div
                role="menu"
                aria-hidden={!langOpen}
                className={`absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-gray-200/90 shadow-xl shadow-black/10 p-1.5 z-50 origin-top-right transition-all duration-150 ease-out ${
                  langOpen
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                }`}
              >
                <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  {t(language, 'chooseLanguage')}
                </p>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => {
                        onLanguageChange(opt.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E4F4EA] text-[#12372A]'
                          : 'text-gray-800 hover:bg-gray-50'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-semibold">{opt.name}</span>
                        <span className="block text-[10px] text-gray-500">{opt.sub}</span>
                      </div>
                      {active && <Check className="w-4 h-4 text-[#12372A] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Live AI / Weather Analyzing Strip */}
        {showBottomNav && isAnalyzing && (
          <div className="bg-[#E4F4EA] border-b border-emerald-200/70 px-4 py-1.5 text-[11px] font-medium text-[#12372A] flex items-center gap-2 shrink-0">
            <RefreshCw className="w-3 h-3 animate-spin shrink-0" />
            <span>{t(language, 'updatingStrip')}</span>
          </div>
        )}

        {/* Scrollable Content */}
        <main
          ref={mainRef}
          className={`flex-1 overflow-y-auto px-4 py-4 space-y-4 ${
            showBottomNav ? 'pb-28' : 'pb-8'
          }`}
        >
          {backInfo && (
            <button
              type="button"
              onClick={() => onNavigate(backInfo.to)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12372A] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t(language, backInfo.labelKey)}
            </button>
          )}
          {children}
        </main>

        {/* Floating Bottom Navigation */}
        {showBottomNav && (
          <nav className="absolute bottom-3 left-3 right-3 bg-[#0C2C21]/95 backdrop-blur-md border border-lime-400/20 shadow-xl shadow-black/25 rounded-2xl px-2 py-1.5 grid grid-cols-4 gap-1 z-30">
            <NavTab
              label={t(language, 'navHome')}
              active={activeTab === 'home'}
              onClick={() => onNavigate('home')}
              icon={<Home className="w-4 h-4" />}
            />
            <NavTab
              label={t(language, 'navClimate')}
              active={activeTab === 'climate'}
              onClick={() => onNavigate('climate')}
              icon={<CloudSun className="w-4 h-4" />}
            />
            <NavTab
              label={t(language, 'navPlan')}
              active={activeTab === 'plan'}
              onClick={() => onNavigate('plan')}
              icon={<CheckCircle2 className="w-4 h-4" />}
            />
            <NavTab
              label={t(language, 'navMore')}
              active={activeTab === 'more'}
              onClick={() => onNavigate('more')}
              icon={<MoreHorizontal className="w-4 h-4" />}
            />
          </nav>
        )}
      </div>
    </div>
  );
};

interface NavTabProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}

const NavTab: React.FC<NavTabProps> = ({ label, active, onClick, icon }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium transition-all cursor-pointer ${
      active
        ? 'bg-[#A3E635] text-[#0A261D] font-bold shadow-sm'
        : 'text-emerald-100/75 hover:text-white hover:bg-white/10'
    }`}
  >
    {icon}
    <span className="mt-0.5">{label}</span>
  </button>
);
