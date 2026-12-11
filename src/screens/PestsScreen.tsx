import React, { useState } from 'react';
import { Award, Bug, CheckCircle2, FlaskConical, Leaf } from 'lucide-react';
import { t, translateRiskLevel } from '../i18n/translations';
import type {
  AiAnalysis,
  Language,
  MypeProfile,
  PestSolutionCategory,
  PestSolutionStatus,
  RiskLevel,
  WeatherData,
} from '../types';

interface PestsScreenProps {
  profile: MypeProfile;
  weather: WeatherData;
  analysis: AiAnalysis;
  pestStatuses: Record<string, PestSolutionStatus>;
  language: Language;
  onStatusChange: (solutionId: string, status: PestSolutionStatus) => void;
}

const STATUS_OPTIONS: PestSolutionStatus[] = ['Pendiente', 'En curso', 'Aplicada'];

function riskBadgeStyle(level: RiskLevel): { badge: string; dot: string } {
  switch (level) {
    case 'Alto':
      return { badge: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-600' };
    case 'Moderado':
      return { badge: 'bg-amber-50 text-amber-800 border-amber-200', dot: 'bg-amber-500' };
    case 'Bajo':
      return { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-600' };
    default:
      return { badge: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-600' };
  }
}

export const PestsScreen: React.FC<PestsScreenProps> = ({
  profile,
  weather,
  analysis,
  pestStatuses,
  language,
  onStatusChange,
}) => {
  const pests = analysis.pestsGuide ?? [];
  const [selectedPestId, setSelectedPestId] = useState<string>(pests[0]?.id || 'pest-1');
  const [categoryFilter, setCategoryFilter] = useState<'Todas' | PestSolutionCategory>(
    'Todas'
  );

  const selectedPest = pests.find((p) => p.id === selectedPestId) ?? pests[0];

  const appliedCount = pests.reduce(
    (acc, pest) =>
      acc +
      pest.solutions.filter((s) => pestStatuses[s.id] === 'Aplicada').length,
    0
  );

  const sortedSolutions = [...(selectedPest?.solutions ?? [])]
    .sort((a, b) => a.rank - b.rank)
    .filter((s) => categoryFilter === 'Todas' || s.category === categoryFilter);

  const statusLabel = (st: PestSolutionStatus) => {
    if (st === 'Pendiente') return t(language, 'pestStatusPending');
    if (st === 'En curso') return t(language, 'pestStatusInProgress');
    return t(language, 'pestStatusApplied');
  };

  if (!selectedPest) {
    return null;
  }

  const badge = riskBadgeStyle(selectedPest.riskLevel);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            {t(language, 'pestsTitle')}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {t(language, 'pestsSub', {
              crop: profile.cropType || 'Cultivo',
              area: profile.cultivatedArea || 'Parcela',
              location: weather.locationLabel,
            })}
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E4F4EA] text-[#12372A] text-[11px] font-semibold">
          <CheckCircle2 className="w-3 h-3" />
          {t(language, 'pestsAppliedCount', { count: appliedCount })}
        </span>
      </div>

      {/* Pest Selector Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {pests.map((pest) => {
          const isActive = pest.id === selectedPest.id;
          const dotColor = riskBadgeStyle(pest.riskLevel).dot;
          return (
            <button
              key={pest.id}
              type="button"
              onClick={() => setSelectedPestId(pest.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#12372A] text-white border-[#12372A]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${dotColor}`} />
              {pest.name.split('(')[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Selected Pest Summary Card */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badge.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
            {translateRiskLevel(language, selectedPest.riskLevel)}
          </span>
          <Bug className="w-4 h-4 text-gray-400" />
        </div>

        <h2 className="text-lg font-bold text-gray-900 leading-snug">
          {selectedPest.name}
        </h2>

        <div className="grid grid-cols-1 gap-2 text-xs">
          <div className="p-3 rounded-2xl bg-[#F6F8F7] space-y-0.5">
            <p className="text-[11px] font-semibold text-gray-500">
              {t(language, 'symptomsLabel')}
            </p>
            <p className="text-gray-800 leading-relaxed">{selectedPest.symptoms}</p>
          </div>
          <div className="p-3 rounded-2xl bg-[#F6F8F7] space-y-0.5">
            <p className="text-[11px] font-semibold text-gray-500">
              {t(language, 'climateTriggerLabel')}
            </p>
            <p className="text-gray-800 leading-relaxed">{selectedPest.climateTrigger}</p>
          </div>
        </div>
      </div>

      {/* Ranking Header + Category Filter */}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-gray-900 px-0.5">
          {t(language, 'pestsSolutionsTitle')}
        </h3>
        <div className="flex gap-1.5">
          {(
            [
              { value: 'Todas', label: t(language, 'filterAll') },
              { value: 'Natural', label: t(language, 'filterNatural') },
              { value: 'Química', label: t(language, 'filterChemical') },
            ] as const
          ).map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setCategoryFilter(f.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                categoryFilter === f.value
                  ? 'bg-[#12372A] text-white border-[#12372A]'
                  : 'bg-white text-gray-600 border-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Ranked Solutions List */}
      <div className="space-y-3">
        {sortedSolutions.map((sol) => {
          const currentStatus = pestStatuses[sol.id] || 'Pendiente';
          const isNatural = sol.category === 'Natural';

          return (
            <div
              key={sol.id}
              className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#12372A] text-white text-[11px] font-bold">
                  <Award className="w-3 h-3" />#{sol.rank}
                </span>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    isNatural
                      ? 'bg-[#E4F4EA] text-[#12372A]'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {isNatural ? (
                    <Leaf className="w-3 h-3" />
                  ) : (
                    <FlaskConical className="w-3 h-3" />
                  )}
                  {sol.category}
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {sol.name}
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {sol.whyRecommended}
                </p>
              </div>

              <div className="bg-[#F6F8F7] rounded-2xl p-3 space-y-2 text-xs">
                <div>
                  <span className="text-[11px] font-semibold text-gray-500 block">
                    {t(language, 'activeTypeLabel')}
                  </span>
                  <span className="font-medium text-gray-900">
                    {sol.chemicalOrActiveType}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-gray-500 block">
                    {t(language, 'applicationWindowLabel')}
                  </span>
                  <span className="text-gray-800">{sol.applicationNote}</span>
                </div>
                <div className="pt-1 border-t border-gray-200/70 flex items-center justify-between text-[11px]">
                  <span className="text-gray-500">{t(language, 'technicalSource')}</span>
                  <span className="font-semibold text-[#12372A]">
                    {sol.technicalSource}
                  </span>
                </div>
              </div>

              {/* 1-tap Tracking */}
              <div className="grid grid-cols-3 gap-1.5">
                {STATUS_OPTIONS.map((st) => {
                  const active = currentStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onStatusChange(sol.id, st)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#12372A] text-white border-[#12372A]'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {statusLabel(st)}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
