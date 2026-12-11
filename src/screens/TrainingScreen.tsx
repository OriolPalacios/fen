import React from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Droplets,
  MapPin,
  Wallet,
  Wrench,
} from 'lucide-react';
import { isAgriSector } from '../data/defaults';
import { t } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile } from '../types';

interface TrainingScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  completedMap: Record<string, boolean>;
  irrigationStepsDone: Record<number, boolean>;
  language: Language;
  onToggleCompleted: (id: string) => void;
  onToggleIrrigationStep: (index: number) => void;
}

export const TrainingScreen: React.FC<TrainingScreenProps> = ({
  profile,
  analysis,
  completedMap,
  irrigationStepsDone,
  language,
  onToggleCompleted,
  onToggleIrrigationStep,
}) => {
  const irr = analysis.irrigationPlan;
  const isAgri = isAgriSector(profile.sector);
  const steps = irr?.implementationSteps ?? [];
  const doneSteps = steps.filter((_, idx) => Boolean(irrigationStepsDone[idx])).length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'trainTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {isAgri
            ? t(language, 'trainSub', {
                crop: profile.cropType || 'cultivo',
                soil: profile.soilType,
              })
            : `${profile.sector} · ${profile.cropType || profile.activityType}`}
        </p>
      </div>

      {/* Personalized Technical Irrigation Guide */}
      {irr && (
        <div className="bg-white rounded-3xl p-4 border-2 border-lime-400/60 space-y-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#A3E635] text-[#0A261D] text-[10px] font-bold tracking-wider uppercase">
              {isAgri
                ? t(language, 'trainingIrrigationBadge')
                : 'GUÍA DE AHORRO DE AGUA'}
            </span>
            <span className="text-[11px] font-semibold text-[#12372A]">
              {t(language, 'stepsProgress', { done: doneSteps, total: steps.length })}
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-base font-bold text-gray-900 leading-snug">
              {irr.trainingGuideTitle}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              {irr.trainingGuideIntro}
            </p>
          </div>

          {/* Savings Strip */}
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-sky-50 rounded-xl p-2">
              <Droplets className="w-3.5 h-3.5 text-sky-600 mx-auto" />
              <p className="text-[11px] font-bold text-gray-900 mt-0.5">
                {irr.savings.waterLitersPerWeek.toLocaleString('es-PE')} L/sem
              </p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-2">
              <Clock className="w-3.5 h-3.5 text-emerald-700 mx-auto" />
              <p className="text-[11px] font-bold text-gray-900 mt-0.5">
                {irr.savings.timeHoursPerWeek}
              </p>
            </div>
            <div className="bg-amber-50 rounded-xl p-2">
              <Wallet className="w-3.5 h-3.5 text-amber-600 mx-auto" />
              <p className="text-[11px] font-bold text-gray-900 mt-0.5">
                {irr.savings.moneySolesPerMonth}
              </p>
            </div>
          </div>

          {/* Zone & Soil Note */}
          <div className="bg-[#E4F4EA] rounded-2xl p-3 flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#12372A] shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-[#12372A]">{t(language, 'trainingZoneNote')}</p>
              <p className="text-[#12372A]/90 leading-relaxed">{irr.localZoneNotes}</p>
            </div>
          </div>

          {/* Interactive Step-by-Step Checklist */}
          <div className="space-y-2">
            {steps.map((stepText, idx) => {
              const checked = Boolean(irrigationStepsDone[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleIrrigationStep(idx)}
                  className={`w-full p-3 rounded-2xl border flex items-start gap-2.5 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#E4F4EA]/60 border-emerald-300'
                      : 'bg-[#F6F8F7] border-gray-200/70 hover:bg-gray-100/80'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-4 h-4 text-[#12372A] shrink-0 mt-0.5" />
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-gray-400 text-[10px] font-bold text-gray-600 flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                  )}
                  <span
                    className={`text-xs leading-relaxed ${
                      checked ? 'text-gray-600 line-through' : 'text-gray-800'
                    }`}
                  >
                    {stepText}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Materials & Reference Investment */}
          <div className="bg-[#F6F8F7] rounded-2xl p-3 space-y-2 text-xs">
            <p className="font-bold text-gray-900 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-[#12372A]" />
              {t(language, 'materialsNeeded')}
            </p>
            <ul className="space-y-1 text-gray-700 list-disc pl-4">
              {irr.requiredMaterials.map((mat, i) => (
                <li key={i}>{mat}</li>
              ))}
            </ul>
            <div className="pt-2 border-t border-gray-200/80 flex items-center justify-between text-[11px]">
              <span className="text-gray-500">{t(language, 'refInvestment')}</span>
              <span className="font-semibold text-gray-900">
                {irr.estimatedInvestment}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Micro-courses List */}
      <div className="space-y-3">
        {analysis.trainingHighlights.map((item) => {
          const done = Boolean(completedMap[item.id]);
          return (
            <div
              key={item.id}
              onClick={() => onToggleCompleted(item.id)}
              className="bg-white rounded-2xl p-4 border border-emerald-950/10 shadow-sm space-y-2 cursor-pointer hover:bg-lime-50/40 transition-colors"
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
