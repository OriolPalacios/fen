import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  ListChecks,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { isAgriSector } from '../data/defaults';
import {
  t,
  translateActionStatus,
  translateActionStatusShort,
  translatePriority,
} from '../i18n/translations';
import type { ActionStatus, AiAnalysis, Language, MypeProfile, ScreenId } from '../types';

interface PlanScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  actionStatuses: Record<string, ActionStatus>;
  isAnalyzing: boolean;
  language: Language;
  onStatusChange: (actionId: string, status: ActionStatus) => void;
  onRegenerate: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const ALL_STATUSES: ActionStatus[] = [
  'Pendiente',
  'En ejecución',
  'Completada',
  'No puedo realizarla',
];

function priorityStyle(priority: 'Alta' | 'Media' | 'Baja'): string {
  switch (priority) {
    case 'Alta':
      return 'bg-red-50 text-red-700';
    case 'Media':
      return 'bg-amber-50 text-amber-700';
    case 'Baja':
      return 'bg-gray-100 text-gray-700';
  }
}

export const PlanScreen: React.FC<PlanScreenProps> = ({
  profile,
  analysis,
  actionStatuses,
  isAnalyzing,
  language,
  onStatusChange,
  onRegenerate,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'Todas' | ActionStatus>('Todas');
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
  const [showIrrigationSteps, setShowIrrigationSteps] = useState(false);

  const irr = analysis.irrigationPlan;
  const isAgri = isAgriSector(profile.sector);

  const completedCount = analysis.actions.filter(
    (a) => actionStatuses[a.id] === 'Completada'
  ).length;
  const totalActions = analysis.actions.length;

  const totalWaterSaved = analysis.actions.reduce((acc, act) => {
    if (actionStatuses[act.id] !== 'Completada') return acc;
    return acc + (act.estimatedWaterSavedLiters ?? 0);
  }, 0);

  const filteredActions = analysis.actions.filter((act) => {
    if (filter === 'Todas') return true;
    const current = actionStatuses[act.id] || 'Pendiente';
    return current === filter;
  });

  const toggleDetails = (id: string) => {
    setExpandedDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            {t(language, 'planTitle')}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {profile.companyName || 'MYPE'} · {profile.cropType || 'Cultivo'} ·{' '}
            {profile.cultivatedArea || 'Parcela'}
          </p>
        </div>
        <button
          type="button"
          onClick={onRegenerate}
          disabled={isAnalyzing}
          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E4F4EA] text-[#12372A] text-xs font-semibold hover:bg-[#D9F2E3] disabled:opacity-50 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {isAnalyzing ? t(language, 'generating') : t(language, 'regenerate')}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-3.5 border border-emerald-950/10 shadow-sm space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-gray-800">{t(language, 'planProgress')}</span>
          <span className="font-bold text-[#12372A]">
            {t(language, 'completedCount', { done: completedCount, total: totalActions })}
          </span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#15803D] via-[#22C55E] to-[#84CC16] rounded-full transition-all"
            style={{
              width: `${totalActions > 0 ? Math.round((completedCount / totalActions) * 100) : 0}%`,
            }}
          />
        </div>
        <p className="text-[10px] text-gray-500">
          {language === 'qu'
            ? 'Yachay pukyukuna: FAO · INIA · SENASA · SENAMHI · MIDAGRI · GORE Cusco'
            : 'Base técnica verificada: FAO · INIA · SENASA · SENAMHI · MIDAGRI · GORE Cusco'}
        </p>
      </div>

      {/* Accumulated Water Saved Impact Banner */}
      {totalWaterSaved > 0 && (
        <div className="bg-[#E4F4EA] border border-emerald-300 rounded-2xl p-3.5 flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#12372A] text-white flex items-center justify-center shrink-0">
            <Droplets className="w-4 h-4" />
          </span>
          <p className="text-xs font-semibold text-[#12372A] leading-relaxed">
            {t(language, 'waterSavedBanner', {
              liters: totalWaterSaved.toLocaleString('es-PE'),
            })}
          </p>
        </div>
      )}

      {/* Optimal Irrigation Card */}
      {irr && (
        <div className="bg-gradient-to-br from-sky-50 via-white to-lime-50/80 rounded-3xl p-4 border-2 border-lime-400/60 space-y-3 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#A3E635] text-[#0A261D]">
              {isAgri
                ? t(language, 'optimalIrrigationTag')
                : 'EFICIENCIA HÍDRICA OPERATIVA'}
            </span>
            <span className="text-[10px] font-semibold text-sky-800">
              {irr.technicalSource}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-medium text-sky-800">
              {t(language, 'currentVsOptimal', {
                current: irr.currentMethod,
                optimal: irr.recommendedMethod,
              })}
            </p>
            <h2 className="text-base font-bold text-gray-900 leading-snug">
              {irr.headline}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">{irr.whyOptimal}</p>
          </div>

          {/* 3 Savings KPIs: Water, Time, Money */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-2xl p-2.5 border border-sky-100 text-center space-y-0.5">
              <Droplets className="w-3.5 h-3.5 text-sky-600 mx-auto" />
              <p className="text-[10px] text-gray-500">{t(language, 'savingsWater')}</p>
              <p className="text-xs font-bold text-gray-900">
                {irr.savings.waterLitersPerWeek.toLocaleString('es-PE')} L/sem
              </p>
              <p className="text-[10px] font-semibold text-sky-700">
                {irr.savings.waterPercentLabel}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-2.5 border border-emerald-100 text-center space-y-0.5">
              <Clock className="w-3.5 h-3.5 text-emerald-700 mx-auto" />
              <p className="text-[10px] text-gray-500">{t(language, 'savingsTime')}</p>
              <p className="text-xs font-bold text-gray-900">
                {irr.savings.timeHoursPerWeek}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-2.5 border border-amber-100 text-center space-y-0.5">
              <Wallet className="w-3.5 h-3.5 text-amber-600 mx-auto" />
              <p className="text-[10px] text-gray-500">{t(language, 'savingsMoney')}</p>
              <p className="text-xs font-bold text-gray-900">
                {irr.savings.moneySolesPerMonth}
              </p>
            </div>
          </div>

          {/* Collapsible How-To Steps */}
          <button
            type="button"
            onClick={() => setShowIrrigationSteps((s) => !s)}
            className="w-full py-2 px-3 rounded-xl bg-white/90 border border-gray-200 flex items-center justify-between text-xs font-semibold text-gray-800 hover:bg-white cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <ListChecks className="w-3.5 h-3.5 text-[#12372A]" />
              {showIrrigationSteps
                ? t(language, 'hideHowToApply')
                : t(language, 'showHowToApply')}
            </span>
            {showIrrigationSteps ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {showIrrigationSteps && (
            <div className="bg-white rounded-2xl p-3 border border-gray-200/80 space-y-2.5 text-xs">
              <ol className="space-y-1.5">
                {irr.implementationSteps.map((stepText, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#E4F4EA] text-[#12372A] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                <span className="text-gray-500">{t(language, 'refInvestment')}</span>
                <span className="font-semibold text-gray-900">
                  {irr.estimatedInvestment}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigate('training')}
            className="w-full py-2.5 px-3 rounded-xl bg-[#12372A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#0E2B21] transition-colors cursor-pointer"
          >
            {t(language, 'openTrainingGuide')}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(['Todas', ...ALL_STATUSES] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
              filter === item
                ? 'bg-[#12372A] text-white border-[#12372A]'
                : 'bg-white text-gray-600 border-gray-200'
            }`}
          >
            {item === 'Todas'
              ? t(language, 'allFilter')
              : translateActionStatus(language, item)}
          </button>
        ))}
      </div>

      {filteredActions.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center border border-gray-200/80 text-xs text-gray-500">
          {t(language, 'noActionsInStatus', {
            filter:
              filter === 'Todas'
                ? t(language, 'allFilter')
                : translateActionStatus(language, filter),
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredActions.map((act) => {
            const currentStatus = actionStatuses[act.id] || 'Pendiente';
            const isOpen = Boolean(expandedDetails[act.id]);
            return (
              <div
                key={act.id}
                className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${priorityStyle(
                      act.priority
                    )}`}
                  >
                    • {t(language, 'priorityLabel')} {translatePriority(language, act.priority)}
                  </span>
                  <span className="text-[11px] font-medium text-gray-500">{act.when}</span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-gray-900 leading-snug">
                    {act.title}
                  </h2>
                  <p className="text-[13px] text-gray-600 leading-relaxed">
                    {act.description}
                  </p>
                </div>

                <div className="bg-lime-50 border border-lime-200/90 rounded-2xl p-3.5 space-y-1">
                  <p className="text-xs font-bold text-[#0F3D2E]">
                    {t(language, 'whyPriority')}
                  </p>
                  <p className="text-xs text-[#0F3D2E]/90 leading-relaxed">
                    {act.whyPriority}
                  </p>
                </div>

                {/* Cómo aplicarlo paso a paso */}
                {Array.isArray(act.howToApplySteps) && act.howToApplySteps.length > 0 && (
                  <div className="bg-[#F6F8F7] rounded-2xl p-3.5 border border-gray-200/70 space-y-2">
                    <p className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                      <ListChecks className="w-3.5 h-3.5 text-[#12372A]" />
                      {t(language, 'howToApplyTitle')}
                    </p>
                    <ol className="space-y-1.5">
                      {act.howToApplySteps.map((stepText, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed"
                        >
                          <span className="w-4 h-4 rounded-full bg-white border border-gray-200 text-[#12372A] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{stepText}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Water / Impact Feedback */}
                {currentStatus === 'Completada' ? (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      {(act.estimatedWaterSavedLiters ?? 0) > 0
                        ? t(language, 'actionCompletedImpact', {
                            liters: (act.estimatedWaterSavedLiters ?? 0).toLocaleString('es-PE'),
                          })
                        : t(language, 'actionCompletedImpactGeneric')}
                    </span>
                  </div>
                ) : (act.estimatedWaterSavedLiters ?? 0) > 0 ? (
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-sky-700 bg-sky-50 px-3 py-1.5 rounded-xl">
                    <Droplets className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {t(language, 'actionEstimatedWater', {
                        liters: (act.estimatedWaterSavedLiters ?? 0).toLocaleString('es-PE'),
                      })}
                    </span>
                  </div>
                ) : null}

                {/* 1-tap Status Selector */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-gray-500">
                    {t(language, 'executionStatus')}
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {ALL_STATUSES.map((st) => {
                      const active = currentStatus === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => onStatusChange(act.id, st)}
                          className={`py-2 px-1 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#104734] text-lime-200 border-[#104734]'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {translateActionStatusShort(language, st)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleDetails(act.id)}
                  className="w-full pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  <span>
                    {isOpen
                      ? t(language, 'hideTechSheet')
                      : t(language, 'showTechSheet')}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {isOpen && (
                  <div className="divide-y divide-gray-100 text-xs pt-1">
                    <KeyValueRow label={t(language, 'resources')} value={act.resources} />
                    <KeyValueRow label={t(language, 'cost')} value={act.cost} />
                    <KeyValueRow
                      label={t(language, 'feasibility')}
                      value={act.feasibility}
                    />
                    <KeyValueRow
                      label={t(language, 'technicalSource')}
                      value={act.technicalSource}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const KeyValueRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="py-2 flex items-start justify-between gap-4">
    <span className="text-[11px] text-gray-500 shrink-0">{label}</span>
    <span className="text-xs font-semibold text-gray-900 text-right">{value}</span>
  </div>
);
