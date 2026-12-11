import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { AiAnalysis, MypeProfile, ScreenId } from '../types';

interface LandingScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  onNavigate: (screen: ScreenId) => void;
}

const WEEK_DAYS = ['Vie', 'Sáb', 'Dom', 'Lun', 'Mar', 'Mié', 'Jue'];

export const LandingScreen: React.FC<LandingScreenProps> = ({
  profile,
  analysis,
  onNavigate,
}) => {
  const scheduleLower = (profile.waterSchedule || 'domingo').toLowerCase();

  return (
    <div className="space-y-4">
      {/* Hero Card */}
      <div className="bg-[#12372A] text-white rounded-3xl p-5 space-y-4 shadow-sm">
        <p className="text-[10px] font-semibold tracking-widest uppercase text-emerald-200/90">
          RESILIENCIA CLIMÁTICA PARA MYPE · CUSCO
        </p>

        <div className="space-y-2">
          <h1 className="text-[26px] leading-tight font-bold tracking-tight">
            Anticípate al clima. Protege tu producción.
          </h1>
          <p className="text-xs leading-relaxed text-emerald-100/90">
            Transformamos información climática real en decisiones personalizadas según tu
            cultivo, tipo de suelo y acceso al agua.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('register')}
          className="w-full py-3 px-4 rounded-xl bg-[#D9F2E3] text-[#12372A] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#c8ebd6] transition-colors cursor-pointer"
        >
          Registrar mi empresa
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Inner Preview Card */}
        <div
          onClick={() => onNavigate('home')}
          className="bg-white text-gray-900 rounded-2xl p-3.5 space-y-2.5 cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-900">
              {profile.companyName || 'Delifressiorganic'}
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
              • MYPE
            </span>
          </div>

          <div className="bg-red-50 border border-red-100 rounded-xl p-2.5 space-y-1">
            <p className="text-[10px] font-bold tracking-wide text-red-700 uppercase">
              RIESGO {analysis.heroAlert.riskLevel.toUpperCase()} · {analysis.heroAlert.category}
            </p>
            <p className="text-sm font-bold text-gray-900 leading-snug">
              {analysis.heroAlert.title}
            </p>
          </div>

          <p className="text-[11px] text-gray-500">
            {profile.cropType || 'Fresa'} · Suelo {profile.soilType} · {profile.waterSource}
          </p>

          <div className="grid grid-cols-7 gap-1 pt-1">
            {WEEK_DAYS.map((day) => {
              const isTurn = scheduleLower.includes(day.toLowerCase().slice(0, 3));
              return (
                <div
                  key={day}
                  className={`text-center py-1 rounded-lg text-[10px] font-medium ${
                    isTurn
                      ? 'bg-[#12372A] text-white font-semibold'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Steps */}
      <div className="space-y-2.5 pt-1">
        <h2 className="text-sm font-bold text-gray-900 px-1">
          Decide qué hacer antes del próximo turno
        </h2>

        <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1">
          <span className="text-[11px] font-bold text-[#12372A]">01</span>
          <h3 className="text-sm font-semibold text-gray-900">Registra tu actividad</h3>
          <p className="text-xs text-gray-500">
            Indica qué produces, tu tipo de suelo, dónde estás y cómo accedes al agua.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1">
          <span className="text-[11px] font-bold text-[#12372A]">02</span>
          <h3 className="text-sm font-semibold text-gray-900">Cruza clima real con IA</h3>
          <p className="text-xs text-gray-500">
            Evaluamos el pronóstico de Cusco frente a tus vulnerabilidades y suelo.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1">
          <span className="text-[11px] font-bold text-[#12372A]">03</span>
          <h3 className="text-sm font-semibold text-gray-900">Ejecuta tu plan de acción</h3>
          <p className="text-xs text-gray-500">
            Sigue acciones concretas, simula déficits hídricos y recibe alertas por WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
};
