import React from 'react';
import { CloudSun, CheckCircle2, Home, MoreHorizontal, Sparkles, RefreshCw } from 'lucide-react';
import type { ScreenId } from '../types';

interface AppShellProps {
  screen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  aiSource: 'gemini' | 'local';
  isAnalyzing: boolean;
  onRefreshAi: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  screen,
  onNavigate,
  aiSource,
  isAnalyzing,
  onRefreshAi,
  children,
}) => {
  const showBottomNav = screen !== 'landing' && screen !== 'register';

  const activeTab: 'home' | 'climate' | 'plan' | 'more' =
    screen === 'home'
      ? 'home'
      : screen === 'climate' || screen === 'risks'
        ? 'climate'
        : screen === 'plan'
          ? 'plan'
          : 'more';

  return (
    <div className="min-h-screen bg-[#EAECE9] flex justify-center sm:py-4">
      <div className="w-full max-w-[430px] min-h-screen sm:min-h-[820px] sm:max-h-[900px] bg-[#F6F8F7] sm:rounded-[28px] sm:shadow-xl sm:border sm:border-black/5 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <header className="bg-white/95 backdrop-blur border-b border-gray-100 px-4 py-3 flex items-center justify-between shrink-0 z-20">
          <button
            type="button"
            onClick={() => onNavigate(showBottomNav ? 'home' : 'landing')}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-[#12372A] text-white font-bold text-sm flex items-center justify-center shadow-xs">
              Y
            </span>
            <span className="font-semibold text-[15px] text-gray-900 tracking-tight">
              YakuAdapt
            </span>
          </button>

          {screen === 'landing' && (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 hover:bg-gray-50 cursor-pointer"
            >
              Iniciar sesión
            </button>
          )}

          {screen === 'register' && (
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              Volver al inicio
            </button>
          )}

          {showBottomNav && (
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                  aiSource === 'gemini'
                    ? 'bg-[#E4F4EA] text-[#12372A]'
                    : 'bg-blue-50 text-blue-700'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                {isAnalyzing
                  ? 'Analizando...'
                  : aiSource === 'gemini'
                    ? 'IA Gemini'
                    : 'Demo local'}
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
            </div>
          )}
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-4 py-4 pb-24 space-y-4">
          {children}
        </main>

        {/* Bottom Navigation */}
        {showBottomNav && (
          <nav className="bg-white border-t border-gray-200 px-3 py-2 grid grid-cols-4 gap-1 shrink-0 z-20">
            <NavTab
              label="Inicio"
              active={activeTab === 'home'}
              onClick={() => onNavigate('home')}
              icon={<Home className="w-4 h-4" />}
            />
            <NavTab
              label="Clima"
              active={activeTab === 'climate'}
              onClick={() => onNavigate('climate')}
              icon={<CloudSun className="w-4 h-4" />}
            />
            <NavTab
              label="Plan"
              active={activeTab === 'plan'}
              onClick={() => onNavigate('plan')}
              icon={<CheckCircle2 className="w-4 h-4" />}
            />
            <NavTab
              label="Más"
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
    className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium transition-colors cursor-pointer ${
      active
        ? 'bg-[#E4F4EA] text-[#12372A] font-semibold'
        : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
    }`}
  >
    {icon}
    <span className="mt-0.5">{label}</span>
  </button>
);
