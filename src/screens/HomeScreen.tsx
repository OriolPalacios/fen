import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CloudRain,
  CloudSun,
  Droplets,
  Pencil,
  Sun,
  X,
} from 'lucide-react';
import { isAgriSector } from '../data/defaults';
import {
  t,
  translateActionStatus,
  translateDayShort,
  translateRiskLevel,
  translateWeatherCondition,
} from '../i18n/translations';
import type {
  ActionStatus,
  AiAnalysis,
  Language,
  MypeProfile,
  ScreenId,
  WeatherData,
} from '../types';

interface HomeScreenProps {
  profile: MypeProfile;
  weather: WeatherData;
  analysis: AiAnalysis;
  actionStatuses: Record<string, ActionStatus>;
  aiWarning?: string;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

function DayWeatherIcon({ code, precip }: { code: number; precip: number }) {
  if (precip >= 1 || code >= 51) {
    return <CloudRain className="w-3.5 h-3.5 text-sky-600" />;
  }
  if (code <= 1) {
    return <Sun className="w-3.5 h-3.5 text-amber-500" />;
  }
  return <CloudSun className="w-3.5 h-3.5 text-gray-500" />;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  weather,
  analysis,
  actionStatuses,
  aiWarning,
  language,
  onNavigate,
}) => {
  const [dismissedWarning, setDismissedWarning] = useState(false);
  const topActions = analysis.actions.slice(0, 2);
  const completedCount = analysis.actions.filter(
    (a) => actionStatuses[a.id] === 'Completada'
  ).length;
  const totalActions = analysis.actions.length;
  const totalWaterSaved = analysis.actions.reduce((acc, act) => {
    if (actionStatuses[act.id] !== 'Completada') return acc;
    return acc + (act.estimatedWaterSavedLiters ?? 0);
  }, 0);

  const isAgri = isAgriSector(profile.sector);

  return (
    <div className="space-y-4">
      {/* Greeting + Profile Summary Chips */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              {t(language, 'hello')}, {profile.companyName || 'Productor'}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">{weather.locationLabel}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-gray-200 text-[11px] font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer shrink-0"
          >
            <Pencil className="w-3 h-3" />
            {t(language, 'edit')}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
            {profile.cropType || profile.sector}
          </span>
          {profile.cultivatedArea && (
            <span className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] font-semibold text-sky-800">
              {isAgri ? `${t(language, 'areaPrefix')}: ` : ''}
              {profile.cultivatedArea}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-800">
            {isAgri ? `${t(language, 'soilPrefix')} ${profile.soilType}` : profile.sector}
          </span>
          {profile.additionalNotes.trim() && (
            <span className="px-2.5 py-1 rounded-full bg-[#E4F4EA] border border-emerald-300 text-[11px] font-semibold text-[#12372A]">
              {t(language, 'customHandlingActive')}
            </span>
          )}
        </div>
      </div>

      {aiWarning && !dismissedWarning && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-3.5 py-2.5 text-xs text-amber-900 flex items-start justify-between gap-2">
          <span>{aiWarning}</span>
          <button
            type="button"
            onClick={() => setDismissedWarning(true)}
            aria-label="Cerrar aviso"
            className="p-0.5 rounded-lg text-amber-700 hover:bg-amber-100 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Hero Alert Card */}
      <div className="bg-gradient-to-br from-[#0B2E22] via-[#104734] to-[#166534] text-white rounded-3xl p-4.5 space-y-3.5 shadow-lg ring-1 ring-lime-400/25">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-red-700 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            {t(language, 'riskPrefix')} {translateRiskLevel(language, analysis.heroAlert.riskLevel).toLowerCase()}
          </span>
          <span className="text-[10px] font-bold tracking-wider text-lime-300 uppercase">
            {analysis.heroAlert.category}
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-bold leading-snug">{analysis.heroAlert.title}</h2>
          <p className="text-xs leading-relaxed text-emerald-100/90">
            {analysis.heroAlert.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('plan')}
            className="py-2.5 px-3 rounded-xl bg-[#A3E635] text-[#0A261D] font-bold text-xs hover:bg-[#bef264] transition-colors cursor-pointer shadow-sm"
          >
            {t(language, 'openMyPlan')}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('risks')}
            className="py-2.5 px-3 rounded-xl bg-white/10 text-white font-semibold text-xs border border-white/20 hover:bg-white/15 transition-colors cursor-pointer"
          >
            {t(language, 'viewTrafficLight')}
          </button>
        </div>
      </div>

      {/* Acciones importantes recomendadas hoy */}
      <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-gray-900">
              {t(language, 'keyActionsTitle')}
            </h3>
            <p className="text-[11px] text-gray-500 flex items-center gap-2 flex-wrap">
              <span>
                {t(language, 'completedOfPlan', { done: completedCount, total: totalActions })}
              </span>
              {totalWaterSaved > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#12372A] font-semibold">
                  {t(language, 'waterSavedBadge', {
                    liters: totalWaterSaved.toLocaleString('es-PE'),
                  })}
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('plan')}
            className="text-xs font-semibold text-[#12372A] flex items-center gap-1 cursor-pointer shrink-0"
          >
            {t(language, 'viewAll')} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#15803D] via-[#22C55E] to-[#84CC16] rounded-full transition-all"
            style={{
              width: `${totalActions > 0 ? Math.round((completedCount / totalActions) * 100) : 0}%`,
            }}
          />
        </div>

        <div className="space-y-2">
          {topActions.map((act) => {
            const st = actionStatuses[act.id] || 'Pendiente';
            return (
              <div
                key={act.id}
                onClick={() => onNavigate('plan')}
                className="p-3 rounded-2xl bg-[#F6F8F7] border border-gray-200/60 space-y-1 cursor-pointer hover:bg-[#E4F4EA]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gray-900 leading-snug">
                    {act.title}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700">
                    <CheckCircle2 className="w-3 h-3 text-[#12372A]" />
                    {translateActionStatus(language, st)}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 line-clamp-2">{act.whyPriority}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weather Summary Card */}
      <div className="bg-gradient-to-br from-sky-50 via-white to-lime-50/70 rounded-3xl p-4 border border-sky-200/70 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
            <CloudSun className="w-4 h-4 text-[#12372A]" />
            {t(language, 'weatherIn')} {weather.locationLabel}
          </span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#12372A]">
            {weather.isFallback ? t(language, 'reference') : t(language, 'liveOpenMeteo')}
          </span>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-gray-900">
            {weather.current.temp} °C
          </span>
          <div className="text-xs text-gray-500">
            <p className="font-semibold text-gray-800">
              {translateWeatherCondition(language, weather.current.conditionLabel)}
            </p>
            <p>
              {weather.current.humidity}% {t(language, 'humidity')} · {t(language, 'wind')}{' '}
              {weather.current.windSpeed} km/h
            </p>
          </div>
        </div>

        <div className="pt-2.5 border-t border-gray-100 flex items-start gap-2">
          <Droplets className="w-4 h-4 text-[#12372A] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-semibold text-gray-900">
              {t(language, 'nextTurn')} · {profile.waterSchedule || 'Por confirmar'}
            </p>
            <p className="text-gray-500">
              {profile.waterSource} · {profile.irrigationSystem} · {profile.storage}
            </p>
          </div>
        </div>
      </div>

      {/* 7-day Forecast */}
      <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-gray-900">
            {t(language, 'forecast7Days')}
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('climate')}
            className="text-xs font-semibold text-[#12372A] cursor-pointer"
          >
            {t(language, 'viewDetail')}
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {weather.daily7.map((day) => (
            <div
              key={day.date}
              className="py-2 flex items-center justify-between text-xs"
            >
              <span className="font-semibold text-gray-800 w-12">
                {translateDayShort(language, day.dayShort)}
              </span>
              <span className="flex items-center gap-1.5 text-gray-500 text-[11px]">
                <DayWeatherIcon code={day.weatherCode} precip={day.precipMm} />
                {day.precipMm > 0 ? (
                  <span className="px-1.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-medium">
                    {day.precipMm} mm
                  </span>
                ) : (
                  <span>{t(language, 'noRain')}</span>
                )}
              </span>
              <span className="font-semibold text-gray-900">
                {day.tempMax}° / <span className="text-gray-400">{day.tempMin}°</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
