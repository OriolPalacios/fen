import React from 'react';
import { CloudRain, Droplets, Thermometer, Wind } from 'lucide-react';
import { t, translateWeatherCondition } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile, ScreenId, WeatherData } from '../types';

interface ClimateScreenProps {
  profile: MypeProfile;
  weather: WeatherData;
  analysis: AiAnalysis;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

export const ClimateScreen: React.FC<ClimateScreenProps> = ({
  profile,
  weather,
  analysis,
  language,
  onNavigate,
}) => {
  const maxHourTemp = Math.max(...weather.hourly24.map((h) => h.temp), 25);
  const updatedLabel = new Date(weather.updatedAt).toLocaleString('es-PE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'climateTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {weather.locationLabel} · {t(language, 'updatedLabel')}: {updatedLabel}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('risks')}
        className="w-full py-3.5 px-4 rounded-2xl bg-[#12372A] text-white text-xs font-semibold hover:bg-[#0E2B21] transition-colors cursor-pointer shadow-xs"
      >
        {t(language, 'reviewRisksBtn')} ({analysis.heroAlert.category.toLowerCase()})
      </button>

      {/* 2x2 KPI Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <MetricCard
          icon={<Thermometer className="w-4 h-4 text-[#12372A]" />}
          label={t(language, 'tempLabel')}
          value={`${weather.current.temp} °C`}
          sub={translateWeatherCondition(language, weather.current.conditionLabel)}
        />
        <MetricCard
          icon={<Droplets className="w-4 h-4 text-sky-600" />}
          label={t(language, 'humidityLabel')}
          value={`${weather.current.humidity} %`}
          sub={t(language, 'outsideAir')}
        />
        <MetricCard
          icon={<CloudRain className="w-4 h-4 text-sky-600" />}
          label={t(language, 'precipLabel')}
          value={`${weather.current.precipitation} mm`}
          sub={t(language, 'currentRecord')}
        />
        <MetricCard
          icon={<Wind className="w-4 h-4 text-emerald-700" />}
          label={t(language, 'windLabel')}
          value={`${weather.current.windSpeed} km/h`}
          sub={`${t(language, 'direction')} ${weather.current.windDirection}`}
        />
      </div>

      {/* Próximas 24 horas */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900">{t(language, 'next24h')}</h2>
            <p className="text-[11px] text-gray-500">{t(language, 'estimatedTemp')}</p>
          </div>
          <span className="text-[10px] font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
            {t(language, 'every3h')}
          </span>
        </div>

        <div className="grid grid-cols-8 gap-1.5 items-end h-36 pt-4">
          {weather.hourly24.map((h) => {
            const heightPct = Math.max(22, Math.round((h.temp / maxHourTemp) * 100));
            return (
              <div key={h.hourLabel} className="flex flex-col items-center h-full justify-end">
                <span className="text-[10px] font-semibold text-gray-800 mb-1">
                  {h.temp}°
                </span>
                <div
                  className="w-full rounded-t-md bg-sky-200/90 border-t-2 border-sky-600 transition-all"
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[10px] text-gray-500 mt-1">{h.hourLabel}</span>
                {h.precipProb >= 25 && (
                  <span className="text-[9px] font-semibold text-sky-700">
                    {h.precipProb}%
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Avisos y perspectivas */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-2">
        <h2 className="text-sm font-bold text-gray-900">{t(language, 'advisoriesTitle')}</h2>
        <p className="text-xs text-gray-600 leading-relaxed">
          <span className="font-semibold text-gray-900">{profile.cropType || 'Cultivo'}</span>{' '}
          {profile.cultivatedArea ? `(${profile.cultivatedArea}) ` : ''}
          · {t(language, 'soilPrefix')}{' '}
          <span className="font-semibold text-gray-900">{profile.soilType}</span>:{' '}
          {analysis.heroAlert.description}
        </p>
      </div>
    </div>
  );
};

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ icon, label, value, sub }) => (
  <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1.5">
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-medium text-gray-500">{label}</span>
      <span className="w-7 h-7 rounded-xl bg-[#F6F8F7] flex items-center justify-center">
        {icon}
      </span>
    </div>
    <p className="text-xl font-bold text-gray-900">{value}</p>
    <p className="text-[11px] text-gray-500 truncate">{sub}</p>
  </div>
);
