import React, { useState } from 'react';
import { t, translateRiskLevel } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile, RiskLevel, ScreenId } from '../types';

interface RisksScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

function levelStyles(level: RiskLevel): { badge: string; dot: string } {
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

export const RisksScreen: React.FC<RisksScreenProps> = ({
  profile,
  analysis,
  language,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    analysis.risks[0]?.id || 'water-stress'
  );

  const selectedRisk =
    analysis.risks.find((r) => r.id === selectedId) ?? analysis.risks[0];
  const styles = levelStyles(selectedRisk.level);

  const highCount = analysis.risks.filter((r) => r.level === 'Alto').length;
  const modCount = analysis.risks.filter((r) => r.level === 'Moderado').length;
  const lowCount = analysis.risks.filter((r) => r.level === 'Bajo').length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'risksTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {profile.cropType || 'Cultivo'} · {profile.cultivatedArea || 'Parcela'} ·{' '}
          {t(language, 'soilPrefix')} {profile.soilType}
        </p>
      </div>

      {/* Summary Counts */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-2.5 text-center">
          <p className="text-base font-bold text-red-700">{highCount}</p>
          <p className="text-[10px] font-medium text-red-700">{t(language, 'riskHigh')}</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-2.5 text-center">
          <p className="text-base font-bold text-amber-800">{modCount}</p>
          <p className="text-[10px] font-medium text-amber-800">
            {t(language, 'riskModerate')}
          </p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-2.5 text-center">
          <p className="text-base font-bold text-emerald-700">{lowCount}</p>
          <p className="text-[10px] font-medium text-emerald-700">
            {t(language, 'riskLow')}
          </p>
        </div>
      </div>

      {/* Horizontal Risk Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {analysis.risks.map((risk) => {
          const isActive = risk.id === selectedRisk.id;
          const dotColor = levelStyles(risk.level).dot;
          return (
            <button
              key={risk.id}
              type="button"
              onClick={() => setSelectedId(risk.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#12372A] text-white border-[#12372A]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${dotColor}`} />
              {risk.title}
            </button>
          );
        })}
      </div>

      {/* Detailed Risk Card */}
      <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-3.5">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${styles.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
          {translateRiskLevel(language, selectedRisk.level)}
        </span>

        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-gray-900">{selectedRisk.title}</h2>
          <p className="text-[13px] text-gray-600 leading-relaxed">
            {selectedRisk.summary}
          </p>
        </div>

        <div className="bg-lime-50 border border-lime-200/90 rounded-2xl p-3.5 space-y-1">
          <p className="text-xs font-bold text-[#0F3D2E]">
            {t(language, 'recommendedAction')}
          </p>
          <p className="text-[13px] text-[#0F3D2E]/90 leading-relaxed">
            {selectedRisk.recommendedAction}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="w-full py-3 rounded-2xl bg-[#12372A] text-white text-xs font-semibold hover:bg-[#0E2B21] transition-colors cursor-pointer"
        >
          {t(language, 'openAdaptPlan')}
        </button>

        <div className="divide-y divide-gray-100 pt-1 text-xs">
          <DetailRow
            label={t(language, 'variablesConsidered')}
            value={selectedRisk.variables}
          />
          <DetailRow
            label={t(language, 'possibleImpact')}
            value={selectedRisk.impact}
          />
          <DetailRow
            label={t(language, 'uncertainty')}
            value={selectedRisk.uncertainty}
          />
        </div>
      </div>
    </div>
  );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="py-2.5 space-y-0.5">
    <p className="text-[11px] font-medium text-gray-500">{label}</p>
    <p className="text-xs text-gray-800 leading-relaxed">{value}</p>
  </div>
);
