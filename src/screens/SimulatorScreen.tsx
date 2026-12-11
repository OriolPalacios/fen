import React, { useState } from 'react';
import { parseAreaToSquareMeters } from '../data/defaults';
import { t } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile } from '../types';

interface SimulatorScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  language: Language;
}

type ScenarioKey = 'base' | 'minus20' | 'minus40';

export const SimulatorScreen: React.FC<SimulatorScreenProps> = ({
  profile,
  analysis,
  language,
}) => {
  const areaSqm = parseAreaToSquareMeters(profile);
  const suggestedDemand = Math.max(400, Math.round(areaSqm * 2.1));

  const [scenario, setScenario] = useState<ScenarioKey>('base');
  const [demand, setDemand] = useState<number>(suggestedDemand);

  const safeDemand = Math.max(100, demand || suggestedDemand);
  const factor = scenario === 'base' ? 1 : scenario === 'minus20' ? 0.8 : 0.6;
  const available = Math.round(safeDemand * factor);
  const deficit = Math.max(0, safeDemand - available);
  const coverage = Math.round((available / safeDemand) * 100);

  const scenarioTitle =
    scenario === 'base'
      ? t(language, 'baseScenario')
      : scenario === 'minus20'
        ? t(language, 'cut20Scenario')
        : t(language, 'cut40Scenario');

  const advice =
    scenario === 'base'
      ? analysis.simulatorAdvice.base
      : scenario === 'minus20'
        ? analysis.simulatorAdvice.minus20
        : analysis.simulatorAdvice.minus40;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'simTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {profile.cropType || 'Cultivo'} · {profile.cultivatedArea || `${areaSqm} m²`} ·{' '}
          {t(language, 'soilPrefix')} {profile.soilType}
        </p>
      </div>

      {/* Info Banner + Slider */}
      <div className="bg-blue-50 border border-blue-100 rounded-3xl p-4 space-y-3">
        <div>
          <p className="text-xs font-bold text-blue-900">
            {t(language, 'simBannerTitle')}
          </p>
          <p className="text-xs text-blue-800 leading-relaxed mt-0.5">
            {t(language, 'simBannerSub', {
              area: profile.cultivatedArea || `${areaSqm} m²`,
              schedule: profile.waterSchedule || 'semanal',
            })}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold text-blue-900">
              {t(language, 'weeklyDemand')}
            </label>
            <input
              type="number"
              min={100}
              step={100}
              value={demand}
              onChange={(e) => setDemand(Number(e.target.value))}
              className="w-28 px-2.5 py-1.5 rounded-xl bg-white border border-blue-200 text-sm font-bold text-gray-900 text-right"
            />
          </div>
          <input
            type="range"
            min={200}
            max={10000}
            step={100}
            value={Math.min(10000, Math.max(200, demand))}
            onChange={(e) => setDemand(Number(e.target.value))}
            className="w-full accent-[#12372A] cursor-pointer"
          />
        </div>
      </div>

      {/* Segmented Selector */}
      <div className="bg-white rounded-2xl p-3 border border-gray-200/80 space-y-2">
        <p className="text-[11px] font-medium text-gray-500">
          {t(language, 'hypotheticalCut')}
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { key: 'base', label: t(language, 'base') },
              { key: 'minus20', label: '-20 %' },
              { key: 'minus40', label: '-40 %' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setScenario(item.key)}
              className={`py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                scenario === item.key
                  ? 'bg-[#12372A] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3.5">
        <div>
          <h2 className="text-base font-bold text-gray-900">{scenarioTitle}</h2>
          <p className="text-xs text-gray-500">
            {t(language, 'refDemand', { demand: safeDemand.toLocaleString('es-PE') })}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#E4F4EA] rounded-2xl p-3 text-center">
            <p className="text-[11px] text-gray-600">{t(language, 'available')}</p>
            <p className="text-lg font-bold text-gray-900 mt-0.5">
              {available.toLocaleString('es-PE')} L
            </p>
          </div>
          <div
            className={`rounded-2xl p-3 text-center ${
              deficit > 0 ? 'bg-red-50' : 'bg-gray-100'
            }`}
          >
            <p className="text-[11px] text-gray-600">{t(language, 'deficit')}</p>
            <p
              className={`text-lg font-bold mt-0.5 ${
                deficit > 0 ? 'text-red-700' : 'text-gray-900'
              }`}
            >
              {deficit.toLocaleString('es-PE')} L
            </p>
          </div>
          <div className="bg-sky-50 rounded-2xl p-3 text-center">
            <p className="text-[11px] text-gray-600">{t(language, 'coverage')}</p>
            <p className="text-lg font-bold text-sky-900 mt-0.5">{coverage} %</p>
          </div>
        </div>

        {/* Comparison Bars */}
        <div className="space-y-2 pt-1">
          <BarRow
            label={t(language, 'base')}
            value={safeDemand}
            max={safeDemand}
            color="bg-[#12372A]"
          />
          <BarRow
            label={t(language, 'cut20Label')}
            value={Math.round(safeDemand * 0.8)}
            max={safeDemand}
            color="bg-sky-600"
          />
          <BarRow
            label={t(language, 'cut40Label')}
            value={Math.round(safeDemand * 0.6)}
            max={safeDemand}
            color="bg-sky-400"
          />
        </div>

        {/* Personalized Advice */}
        <div className="bg-[#E4F4EA] rounded-2xl p-3.5 space-y-1">
          <p className="text-xs font-bold text-[#12372A]">
            {t(language, 'adaptAlternative')}
          </p>
          <p className="text-xs text-[#12372A]/95 leading-relaxed">{advice}</p>
        </div>
      </div>
    </div>
  );
};

const BarRow: React.FC<{
  label: string;
  value: number;
  max: number;
  color: string;
}> = ({ label, value, max, color }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-gray-600">{label}</span>
        <span className="font-semibold text-gray-900">
          {value.toLocaleString('es-PE')} L
        </span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};
