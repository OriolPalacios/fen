import React from 'react';
import { ArrowRight } from 'lucide-react';
import { t, translateDayShort, translateRiskLevel } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile, ScreenId } from '../types';

interface LandingScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onLoginClick?: () => void;
}

const WEEK_DAYS = ['Vie', 'Sáb', 'Dom', 'Lun', 'Mar', 'Mié', 'Jue'];

export const LandingScreen: React.FC<LandingScreenProps> = ({
  profile,
  analysis,
  language,
  onNavigate,
  onLoginClick,
}) => {
  const scheduleLower = (profile.waterSchedule || 'domingo').toLowerCase();

  return (
    <div className="space-y-4">
      {/* Hero Card */}
      <div className="bg-gradient-to-br from-[#0B2E22] via-[#104734] to-[#166534] text-white rounded-3xl p-5 space-y-4 shadow-lg ring-1 ring-lime-400/25">
        <p className="text-[10px] font-bold tracking-widest uppercase text-lime-300">
          {t(language, 'landingTag')}
        </p>

        <div className="space-y-2">
          <h1 className="text-[26px] leading-tight font-bold tracking-tight">
            {t(language, 'landingTitle')}
          </h1>
          <p className="text-xs leading-relaxed text-emerald-100/90">
            {t(language, 'landingSub')}
          </p>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="w-full py-3 px-4 rounded-xl bg-[#A3E635] text-[#0A261D] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#bef264] transition-colors cursor-pointer shadow-sm"
          >
            {t(language, 'landingCta')}
            <ArrowRight className="w-4 h-4" />
          </button>
          {onLoginClick && (
            <button
              type="button"
              onClick={onLoginClick}
              className="w-full py-2.5 px-4 rounded-xl bg-white/12 text-white border border-white/25 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-white/20 transition-colors cursor-pointer"
            >
              {t(language, 'login')}
            </button>
          )}
        </div>

        {/* Inner Preview Card */}
        <div
          onClick={() => onNavigate('home')}
          className="bg-white text-gray-900 rounded-2xl p-3.5 space-y-2.5 cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-900">
              {profile.companyName || 'Delifressiorganic'}
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
              • MYPE
            </span>
          </div>

          <div className="bg-red-50 border border-red-100 rounded-xl p-2.5 space-y-1">
            <p className="text-[10px] font-bold tracking-wide text-red-700 uppercase">
              {t(language, 'riskPrefix')} {translateRiskLevel(language, analysis.heroAlert.riskLevel)} · {analysis.heroAlert.category}
            </p>
            <p className="text-sm font-bold text-gray-900 leading-snug">
              {analysis.heroAlert.title}
            </p>
          </div>

          <p className="text-[11px] text-gray-500">
            {profile.cropType || 'Fresa'} · {t(language, 'soilPrefix')} {profile.soilType} · {profile.waterSource}
          </p>

          <div className="grid grid-cols-7 gap-1 pt-1">
            {WEEK_DAYS.map((day) => {
              const isTurn = scheduleLower.includes(day.toLowerCase().slice(0, 3));
              return (
                <div
                  key={day}
                  className={`text-center py-1 rounded-lg text-[10px] font-medium ${
                    isTurn
                      ? 'bg-[#12372A] text-white font-semibold'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {translateDayShort(language, day)}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Steps */}
      <div className="space-y-2.5 pt-1">
        <h2 className="text-sm font-bold text-gray-900 px-1">
          {t(language, 'landingSectionTitle')}
        </h2>

        <div className="bg-white rounded-2xl p-3.5 border border-emerald-950/10 shadow-sm space-y-1">
          <span className="inline-block px-2 py-0.5 rounded-full bg-lime-100 text-[11px] font-bold text-[#0F3D2E]">
            01
          </span>
          <h3 className="text-sm font-semibold text-gray-900">
            {t(language, 'landingStep1Title')}
          </h3>
          <p className="text-xs text-gray-500">{t(language, 'landingStep1Sub')}</p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-emerald-950/10 shadow-sm space-y-1">
          <span className="inline-block px-2 py-0.5 rounded-full bg-lime-100 text-[11px] font-bold text-[#0F3D2E]">
            02
          </span>
          <h3 className="text-sm font-semibold text-gray-900">
            {t(language, 'landingStep2Title')}
          </h3>
          <p className="text-xs text-gray-500">{t(language, 'landingStep2Sub')}</p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-emerald-950/10 shadow-sm space-y-1">
          <span className="inline-block px-2 py-0.5 rounded-full bg-lime-100 text-[11px] font-bold text-[#0F3D2E]">
            03
          </span>
          <h3 className="text-sm font-semibold text-gray-900">
            {t(language, 'landingStep3Title')}
          </h3>
          <p className="text-xs text-gray-500">{t(language, 'landingStep3Sub')}</p>
        </div>
      </div>
    </div>
  );
};
