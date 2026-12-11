import React, { useState } from 'react';
import type { AiAnalysis, MypeProfile } from '../types';

interface SimulatorScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
}

type ScenarioKey = 'base' | 'minus20' | 'minus40';

export const SimulatorScreen: React.FC<SimulatorScreenProps> = ({
  profile,
  analysis,
}) => {
  const [scenario, setScenario] = useState<ScenarioKey>('base');
  const [demand, setDemand] = useState<number>(1000);

  const safeDemand = Math.max(100, demand || 1000);
  const factor = scenario === 'base' ? 1 : scenario === 'minus20' ? 0.8 : 0.6;
  const available = Math.round(safeDemand * factor);
  const deficit = Math.max(0, safeDemand - available);
  const coverage = Math.round((available / safeDemand) * 100);

  const scenarioTitle =
    scenario === 'base'
      ? 'Escenario base'
      : scenario === 'minus20'
        ? 'Con una reducción del 20 %'
        : 'Con una reducción del 40 %';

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
          Simulador hídrico
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Escenarios hipotéticos · {profile.cropType || 'Cultivo'} · Suelo{' '}
          {profile.soilType}
        </p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3.5 space-y-2">
        <p className="text-xs font-bold text-blue-900">Escenario ilustrativo</p>
        <p className="text-[11px] text-blue-800 leading-relaxed">
          Ajusta la demanda semanal referencial para simular cómo responde tu{' '}
          {profile.cropType || 'cultivo'} en suelo {profile.soilType} ante recortes en el
          turno ({profile.waterSchedule || 'semanal'}).
        </p>
        <div className="flex items-center gap-2 pt-1">
          <label className="text-[11px] font-medium text-blue-900">
            Demanda semanal (L):
          </label>
          <input
            type="number"
            min={100}
            step={100}
            value={demand}
            onChange={(e) => setDemand(Number(e.target.value))}
            className="w-24 px-2 py-1 rounded-lg bg-white border border-blue-200 text-xs font-semibold text-gray-900"
          />
        </div>
      </div>

      {/* Segmented Selector */}
      <div className="bg-white rounded-2xl p-3 border border-gray-200/80 space-y-2">
        <p className="text-[11px] text-gray-500">Reducción hipotética del suministro</p>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { key: 'base', label: 'Base' },
              { key: 'minus20', label: '-20 %' },
              { key: 'minus40', label: '-40 %' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setScenario(item.key)}
              className={`py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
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
          <p className="text-[11px] text-gray-500">
            Demanda hipotética referencial: {safeDemand} L por semana
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#E4F4EA] rounded-2xl p-3 text-center">
            <p className="text-[10px] text-gray-600">Disponible</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5">{available} L</p>
          </div>
          <div
            className={`rounded-2xl p-3 text-center ${
              deficit > 0 ? 'bg-red-50' : 'bg-gray-100'
            }`}
          >
            <p className="text-[10px] text-gray-600">Déficit</p>
            <p
              className={`text-xl font-bold mt-0.5 ${
                deficit > 0 ? 'text-red-700' : 'text-gray-900'
              }`}
            >
              {deficit} L
            </p>
          </div>
          <div className="bg-sky-50 rounded-2xl p-3 text-center">
            <p className="text-[10px] text-gray-600">Cobertura</p>
            <p className="text-xl font-bold text-sky-900 mt-0.5">{coverage} %</p>
          </div>
        </div>

        {/* Comparison Bars */}
        <div className="space-y-2 pt-1">
          <BarRow label="Base" value={safeDemand} max={safeDemand} color="bg-[#12372A]" />
          <BarRow
            label="Reducción del 20 %"
            value={Math.round(safeDemand * 0.8)}
            max={safeDemand}
            color="bg-sky-600"
          />
          <BarRow
            label="Reducción del 40 %"
            value={Math.round(safeDemand * 0.6)}
            max={safeDemand}
            color="bg-sky-400"
          />
        </div>

        {/* Personalized Advice */}
        <div className="bg-[#E4F4EA] rounded-2xl p-3.5 space-y-1">
          <p className="text-xs font-bold text-[#12372A]">Alternativa de adaptación</p>
          <p className="text-xs text-[#12372A]/90 leading-relaxed">{advice}</p>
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
      <div className="flex justify-between text-[11px]">
        <span className="text-gray-600">{label}</span>
        <span className="font-semibold text-gray-900">{value} L</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};
