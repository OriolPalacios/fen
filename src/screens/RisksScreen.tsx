import React, { useState } from 'react';
import type { AiAnalysis, MypeProfile, RiskLevel, ScreenId } from '../types';

interface RisksScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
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
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    analysis.risks[0]?.id || 'water-stress'
  );

  const selectedRisk =
    analysis.risks.find((r) => r.id === selectedId) ?? analysis.risks[0];
  const styles = levelStyles(selectedRisk.level);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Semáforo de riesgos
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Evaluación contextual · {profile.cropType || 'Cultivo'} · Suelo {profile.soilType}
        </p>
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
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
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
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3.5">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${styles.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
          {selectedRisk.level}
        </span>

        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-gray-900">{selectedRisk.title}</h2>
          <p className="text-xs text-gray-600 leading-relaxed">{selectedRisk.summary}</p>
        </div>

        <div className="bg-[#E4F4EA] rounded-2xl p-3.5 space-y-1">
          <p className="text-xs font-bold text-[#12372A]">Acción recomendada</p>
          <p className="text-xs text-[#12372A]/90 leading-relaxed">
            {selectedRisk.recommendedAction}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="w-full py-3 rounded-xl bg-[#12372A] text-white text-xs font-semibold hover:bg-[#0E2B21] transition-colors cursor-pointer"
        >
          Abrir plan de adaptación
        </button>

        <div className="divide-y divide-gray-100 pt-1 text-xs">
          <DetailRow label="Variables consideradas" value={selectedRisk.variables} />
          <DetailRow label="Posible impacto" value={selectedRisk.impact} />
          <DetailRow label="Incertidumbre" value={selectedRisk.uncertainty} />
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
