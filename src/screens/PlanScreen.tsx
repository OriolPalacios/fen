import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { ActionStatus, AiAnalysis, MypeProfile } from '../types';

interface PlanScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  actionStatuses: Record<string, ActionStatus>;
  isAnalyzing: boolean;
  onStatusChange: (actionId: string, status: ActionStatus) => void;
  onRegenerate: () => void;
}

const ALL_STATUSES: ActionStatus[] = [
  'Pendiente',
  'En ejecución',
  'Completada',
  'No puedo realizarla',
];

function statusStyle(status: ActionStatus): string {
  switch (status) {
    case 'Pendiente':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'En ejecución':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'Completada':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'No puedo realizarla':
      return 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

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
  onStatusChange,
  onRegenerate,
}) => {
  const [filter, setFilter] = useState<'Todas' | ActionStatus>('Todas');

  const filteredActions = analysis.actions.filter((act) => {
    if (filter === 'Todas') return true;
    const current = actionStatuses[act.id] || 'Pendiente';
    return current === filter;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Plan de adaptación
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {profile.companyName || 'MYPE'} · {profile.cropType || 'Cultivo'} · Suelo{' '}
            {profile.soilType}
          </p>
        </div>
        <button
          type="button"
          onClick={onRegenerate}
          disabled={isAnalyzing}
          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#E4F4EA] text-[#12372A] text-[11px] font-semibold hover:bg-[#D9F2E3] disabled:opacity-50 cursor-pointer"
        >
          <Sparkles className="w-3 h-3" />
          {isAnalyzing ? 'Generando...' : 'Regenerar'}
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(['Todas', ...ALL_STATUSES] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium border cursor-pointer ${
              filter === item
                ? 'bg-[#12372A] text-white border-[#12372A]'
                : 'bg-white text-gray-600 border-gray-200'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredActions.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center border border-gray-200/80 text-xs text-gray-500">
          No hay acciones en estado "{filter}".
        </div>
      ) : (
        <div className="space-y-4">
          {filteredActions.map((act) => {
            const currentStatus = actionStatuses[act.id] || 'Pendiente';
            return (
              <div
                key={act.id}
                className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${priorityStyle(
                      act.priority
                    )}`}
                  >
                    • Prioridad {act.priority.toLowerCase()}
                  </span>

                  <select
                    aria-label="Estado de la acción"
                    value={currentStatus}
                    onChange={(e) =>
                      onStatusChange(act.id, e.target.value as ActionStatus)
                    }
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border focus:outline-none cursor-pointer ${statusStyle(
                      currentStatus
                    )}`}
                  >
                    {ALL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-gray-900 leading-snug">
                    {act.title}
                  </h2>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {act.description}
                  </p>
                </div>

                <div className="bg-[#E4F4EA] rounded-2xl p-3.5 space-y-1">
                  <p className="text-xs font-bold text-[#12372A]">Por qué es prioritario</p>
                  <p className="text-xs text-[#12372A]/90 leading-relaxed">
                    {act.whyPriority}
                  </p>
                </div>

                <div className="divide-y divide-gray-100 text-xs">
                  <KeyValueRow label="Cuándo" value={act.when} />
                  <KeyValueRow label="Recursos" value={act.resources} />
                  <KeyValueRow label="Costo" value={act.cost} />
                  <KeyValueRow label="Factibilidad" value={act.feasibility} />
                  <KeyValueRow label="Fuente técnica" value={act.technicalSource} />
                </div>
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
