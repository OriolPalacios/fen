import React from 'react';
import { ArrowRight, CheckCircle2, CloudSun, Droplets } from 'lucide-react';
import type {
  ActionStatus,
  AiAnalysis,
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
  onNavigate: (screen: ScreenId) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  weather,
  analysis,
  actionStatuses,
  aiWarning,
  onNavigate,
}) => {
  const topActions = analysis.actions.slice(0, 2);

  return (
    <div className="space-y-4">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Hola, {profile.companyName || 'Productor'}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {profile.cropType || 'Cultivo'} · Suelo {profile.soilType} ·{' '}
          {profile.infrastructure || 'Parcela'} · {weather.locationLabel}
        </p>
      </div>

      {aiWarning && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-[11px] text-amber-800">
          {aiWarning}
        </div>
      )}

      {/* Hero Alert Card */}
      <div className="bg-[#12372A] text-white rounded-3xl p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-red-700 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            Riesgo {analysis.heroAlert.riskLevel.toLowerCase()}
          </span>
          <span className="text-[10px] font-semibold tracking-wider text-emerald-200 uppercase">
            {analysis.heroAlert.category}
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-bold leading-snug">{analysis.heroAlert.title}</h2>
          <p className="text-xs leading-relaxed text-emerald-100/90">
            {analysis.heroAlert.description}
          </p>
        </div>

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('plan')}
            className="w-full py-2.5 rounded-xl bg-white text-[#12372A] font-semibold text-xs hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Abrir mi plan
          </button>
          <button
            type="button"
            onClick={() => onNavigate('risks')}
            className="w-full py-2.5 rounded-xl bg-white/10 text-white font-semibold text-xs border border-white/20 hover:bg-white/15 transition-colors cursor-pointer"
          >
            Ver alerta en semáforo
          </button>
        </div>
      </div>

      {/* Acciones importantes recomendadas hoy */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">
            Acciones clave para tu {profile.cropType || 'cultivo'}
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('plan')}
            className="text-[11px] font-semibold text-[#12372A] flex items-center gap-1 cursor-pointer"
          >
            Ver todas <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2">
          {topActions.map((act) => {
            const st = actionStatuses[act.id] || 'Pendiente';
            return (
              <div
                key={act.id}
                onClick={() => onNavigate('plan')}
                className="p-3 rounded-xl bg-[#F6F8F7] border border-gray-200/60 space-y-1 cursor-pointer hover:bg-[#E4F4EA]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gray-900 leading-snug">
                    {act.title}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700">
                    <CheckCircle2 className="w-3 h-3 text-[#12372A]" />
                    {st}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 line-clamp-2">{act.whyPriority}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weather Summary Card */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
            <CloudSun className="w-4 h-4 text-[#12372A]" />
            Tiempo en {weather.locationLabel}
          </span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#E4F4EA] text-[#12372A]">
            {weather.isFallback ? '• Referencia' : '• En vivo Open-Meteo'}
          </span>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-gray-900">
            {weather.current.temp} °C
          </span>
          <div className="text-xs text-gray-500">
            <p className="font-medium text-gray-700">{weather.current.conditionLabel}</p>
            <p>
              {weather.current.humidity}% humedad relativa · Viento{' '}
              {weather.current.windSpeed} km/h
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-gray-100 flex items-start gap-2">
          <Droplets className="w-4 h-4 text-[#12372A] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-semibold text-gray-900">
              Próximo turno · {profile.waterSchedule || 'Por confirmar'}
            </p>
            <p className="text-gray-500">
              {profile.waterSource} · {profile.irrigationSystem} · {profile.storage}
            </p>
          </div>
        </div>
      </div>

      {/* 7-day Forecast */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-gray-900">Pronóstico para 7 días</h3>
          <button
            type="button"
            onClick={() => onNavigate('climate')}
            className="text-[11px] font-semibold text-[#12372A] cursor-pointer"
          >
            Ver detalle
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {weather.daily7.map((day) => (
            <div
              key={day.date}
              className="py-2 flex items-center justify-between text-xs"
            >
              <span className="font-medium text-gray-800 w-12">{day.dayShort}</span>
              <span className="text-gray-500 text-[11px]">
                Lluvia: {day.precipMm} mm
              </span>
              <span className="font-semibold text-gray-900">
                {day.tempMax}° / <span className="text-gray-500">{day.tempMin}°</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
