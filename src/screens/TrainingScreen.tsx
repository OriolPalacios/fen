import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { t } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile } from '../types';

interface TrainingScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  completedMap: Record<string, boolean>;
  language: Language;
  onToggleCompleted: (id: string) => void;
}

export const TrainingScreen: React.FC<TrainingScreenProps> = ({
  profile,
  analysis,
  completedMap,
  language,
  onToggleCompleted,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'trainTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {t(language, 'trainSub', {
            crop: profile.cropType || 'cultivo',
            soil: profile.soilType,
          })}
        </p>
      </div>

      <div className="space-y-3">
        {analysis.trainingHighlights.map((item) => {
          const done = Boolean(completedMap[item.id]);
          return (
            <div
              key={item.id}
              onClick={() => onToggleCompleted(item.id)}
              className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-2 cursor-pointer hover:bg-gray-50/70 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-gray-500">
                  {item.format}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    done
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <Circle className="w-3 h-3" />
                  )}
                  {done ? t(language, 'completed') : t(language, 'pending')}
                </span>
              </div>

              <h2 className="text-base font-bold text-gray-900">{item.title}</h2>
              <p className="text-xs text-gray-500">
                {item.priorityLabel} · {item.reason}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
