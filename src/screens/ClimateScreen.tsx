import React, { useState } from 'react';
import { CloudRain, Droplets, Info, Thermometer, Wind, X } from 'lucide-react';
import { t, translateWeatherCondition } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile, ScreenId, WeatherData } from '../types';

interface ClimateScreenProps {
  profile: MypeProfile;
  weather: WeatherData;
  analysis: AiAnalysis;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

type MetricKey = 'temp' | 'humidity' | 'precip' | 'wind';

export const ClimateScreen: React.FC<ClimateScreenProps> = ({
  profile,
  weather,
  analysis,
  language,
  onNavigate,
}) => {
  const [selectedInfo, setSelectedInfo] = useState<MetricKey | null>(null);

  const maxHourTemp = Math.max(...weather.hourly24.map((h) => h.temp), 25);
  const updatedLabel = new Date(weather.updatedAt).toLocaleString('es-PE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  const infoDetails: Record<MetricKey, { title: string; value: string; body: string }> = {
    temp: {
      title: t(language, 'tempLabel'),
      value: `${weather.current.temp} °C`,
      body: t(language, 'helpTemp'),
    },
    humidity: {
      title: t(language, 'humidityLabel'),
      value: `${weather.current.humidity} %`,
      body: t(language, 'helpHumidity'),
    },
    precip: {
      title: t(language, 'precipLabel'),
      value: `${weather.current.precipitation} mm`,
      body: t(language, 'helpPrecip'),
    },
    wind: {
      title: t(language, 'windLabel'),
      value: `${weather.current.windSpeed} km/h`,
      body: t(language, 'helpWind'),
    },
  };

  const toggleInfo = (key: MetricKey) => {
    setSelectedInfo((prev) => (prev === key ? null : key));
  };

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
        className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#0F3D2E] to-[#15803D] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer shadow-sm"
      >
        {t(language, 'reviewRisksBtn')} ({analysis.heroAlert.category.toLowerCase()})
      </button>

      {/* 2x2 KPI Grid */}
      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2.5">
          <MetricCard
            icon={<Thermometer className="w-4 h-4 text-amber-600" />}
            iconBg="bg-amber-50"
            label={t(language, 'tempLabel')}
            value={`${weather.current.temp} °C`}
            sub={translateWeatherCondition(language, weather.current.conditionLabel)}
            active={selectedInfo === 'temp'}
            onInfoClick={() => toggleInfo('temp')}
          />
          <MetricCard
            icon={<Droplets className="w-4 h-4 text-sky-600" />}
            iconBg="bg-sky-50"
            label={t(language, 'humidityLabel')}
            value={`${weather.current.humidity} %`}
            sub={t(language, 'outsideAir')}
            active={selectedInfo === 'humidity'}
            onInfoClick={() => toggleInfo('humidity')}
          />
          <MetricCard
            icon={<CloudRain className="w-4 h-4 text-blue-600" />}
            iconBg="bg-blue-50"
            label={t(language, 'precipLabel')}
            value={`${weather.current.precipitation} mm`}
            sub={t(language, 'currentRecord')}
            active={selectedInfo === 'precip'}
            onInfoClick={() => toggleInfo('precip')}
          />
          <MetricCard
            icon={<Wind className="w-4 h-4 text-teal-600" />}
            iconBg="bg-teal-50"
            label={t(language, 'windLabel')}
            value={`${weather.current.windSpeed} km/h`}
            sub={`${t(language, 'direction')} ${weather.current.windDirection}`}
            active={selectedInfo === 'wind'}
            onInfoClick={() => toggleInfo('wind')}
          />
        </div>

        {selectedInfo ? (
          <div className="bg-[#E4F4EA] border border-emerald-200 rounded-2xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#12372A]">
                {infoDetails[selectedInfo].title} ({infoDetails[selectedInfo].value}) ·{' '}
                {t(language, 'whatItMeans')}
              </p>
              <button
                type="button"
                onClick={() => setSelectedInfo(null)}
                aria-label="Cerrar explicación"
                className="p-1 rounded-lg text-[#12372A]/70 hover:text-[#12372A] hover:bg-white/60 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-[#12372A]/95 leading-relaxed">
              {infoDetails[selectedInfo].body}
            </p>
          </div>
        ) : (
          <p className="text-[11px] text-gray-500 text-center">
            {t(language, 'tapInfoHint')}
          </p>
        )}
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
            const isPeak = h.temp >= maxHourTemp - 1;
            return (
              <div key={h.hourLabel} className="flex flex-col items-center h-full justify-end">
                <span className="text-[10px] font-semibold text-gray-800 mb-1">
                  {h.temp}°
                </span>
                <div
                  className={`w-full rounded-t-md border-t-2 transition-all ${
                    isPeak
                      ? 'bg-gradient-to-t from-lime-400 to-lime-200 border-lime-600'
                      : 'bg-gradient-to-t from-sky-400 to-cyan-200 border-sky-600'
                  }`}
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
  iconBg: string;
  label: string;
  value: string;
  sub: string;
  active: boolean;
  onInfoClick: () => void;
}

const MetricCard: React.FC<MetricCardProps> = ({
  icon,
  iconBg,
  label,
  value,
  sub,
  active,
  onInfoClick,
}) => (
  <div
    className={`bg-white rounded-2xl p-3.5 border shadow-sm space-y-1.5 transition-colors ${
      active ? 'border-[#15803D] ring-2 ring-lime-400/50' : 'border-emerald-950/10'
    }`}
  >
    <div className="flex items-center justify-between gap-1">
      <span className="text-[11px] font-medium text-gray-500 truncate">{label}</span>
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onInfoClick}
          aria-label={`Qué significa ${label}`}
          className={`p-1 rounded-lg transition-colors cursor-pointer ${
            active
              ? 'bg-[#12372A] text-white'
              : 'text-gray-400 hover:text-[#12372A] hover:bg-[#E4F4EA]'
          }`}
        >
          <Info className="w-3.5 h-3.5" />
        </button>
        <span className={`w-7 h-7 rounded-xl ${iconBg} flex items-center justify-center`}>
          {icon}
        </span>
      </div>
    </div>
    <p className="text-xl font-bold text-gray-900">{value}</p>
    <p className="text-[11px] text-gray-500 truncate">{sub}</p>
  </div>
);
