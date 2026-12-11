import React from 'react';
import type { AiAnalysis, MypeProfile, ScreenId, WeatherData } from '../types';

interface ClimateScreenProps {
  profile: MypeProfile;
  weather: WeatherData;
  analysis: AiAnalysis;
  onNavigate: (screen: ScreenId) => void;
}

export const ClimateScreen: React.FC<ClimateScreenProps> = ({
  profile,
  weather,
  analysis,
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
          Inteligencia climática
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {weather.locationLabel} · Actualizado: {updatedLabel}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('risks')}
        className="w-full py-3 px-4 rounded-xl bg-[#12372A] text-white text-xs font-semibold hover:bg-[#0E2B21] transition-colors cursor-pointer"
      >
        Revisar semáforo de riesgos ({analysis.heroAlert.category.toLowerCase()})
      </button>

      {/* 2x2 KPI Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <MetricCard
          label="Temperatura"
          value={`${weather.current.temp} °C`}
          sub={weather.current.conditionLabel}
        />
        <MetricCard
          label="Humedad relativa"
          value={`${weather.current.humidity} %`}
          sub="Aire exterior"
        />
        <MetricCard
          label="Precipitación"
          value={`${weather.current.precipitation} mm`}
          sub="Registro actual"
        />
        <MetricCard
          label="Viento"
          value={`${weather.current.windSpeed} km/h`}
          sub={`Dirección ${weather.current.windDirection}`}
        />
      </div>

      {/* Próximas 24 horas */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Próximas 24 horas</h2>
          <p className="text-[11px] text-gray-500">Temperatura exterior estimada · °C</p>
        </div>

        <div className="grid grid-cols-8 gap-1.5 items-end h-32 pt-4">
          {weather.hourly24.map((h) => {
            const heightPct = Math.max(20, Math.round((h.temp / maxHourTemp) * 100));
            return (
              <div key={h.hourLabel} className="flex flex-col items-center h-full justify-end">
                <span className="text-[10px] font-semibold text-gray-700 mb-1">
                  {h.temp}°
                </span>
                <div
                  className="w-full rounded-t-md bg-sky-200/90 border-t-2 border-sky-600 transition-all"
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[10px] text-gray-500 mt-1">{h.hourLabel}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Avisos y perspectivas */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-2">
        <h2 className="text-sm font-bold text-gray-900">Avisos y perspectivas</h2>
        <p className="text-xs text-gray-600 leading-relaxed">
          Para <span className="font-semibold text-gray-900">{profile.cropType || 'tu cultivo'}</span>{' '}
          en suelo <span className="font-semibold text-gray-900">{profile.soilType}</span>,{' '}
          {analysis.heroAlert.description}
        </p>
      </div>
    </div>
  );
};

interface MetricCardProps {
  label: string;
  value: string;
  sub: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, sub }) => (
  <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1">
    <p className="text-[11px] text-gray-500">{label}</p>
    <p className="text-xl font-bold text-gray-900">{value}</p>
    <p className="text-[11px] text-gray-500">{sub}</p>
  </div>
);
