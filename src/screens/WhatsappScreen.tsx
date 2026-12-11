import React from 'react';
import type { AiAnalysis, MypeProfile, ScreenId, WhatsappPrefs } from '../types';

interface WhatsappScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  prefs: WhatsappPrefs;
  onUpdatePrefs: (prefs: WhatsappPrefs) => void;
  onNavigate: (screen: ScreenId) => void;
}

const ALERT_OPTIONS = [
  'Estrés hídrico',
  'Turnos de agua',
  'Heladas',
  'Temperaturas elevadas',
  'Plagas · ácaros',
];

const FREQUENCY_OPTIONS = [
  'Solo alertas prioritarias',
  'Resumen diario · 07:00 h',
  'Resumen semanal · antes del turno',
];

export const WhatsappScreen: React.FC<WhatsappScreenProps> = ({
  profile,
  analysis,
  prefs,
  onUpdatePrefs,
  onNavigate,
}) => {
  const toggleAlert = (alert: string) => {
    const exists = prefs.alerts.includes(alert);
    const next = exists
      ? prefs.alerts.filter((a) => a !== alert)
      : [...prefs.alerts, alert];
    onUpdatePrefs({ ...prefs, alerts: next });
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">WhatsApp</h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Notificaciones para {profile.companyName || 'tu MYPE'} ·{' '}
          {profile.phone || 'Sin teléfono'}
        </p>
      </div>

      {/* Message Preview */}
      <div className="bg-[#E4F4EA] rounded-3xl p-4 space-y-3 border border-emerald-200/70">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Vista previa del mensaje</h2>
          <p className="text-[11px] text-gray-600">
            Personalizado con clima real, cultivo y tipo de suelo
          </p>
        </div>

        <div className="bg-[#12372A] text-white rounded-2xl p-4 space-y-2.5">
          <p className="text-[11px] font-semibold text-emerald-200">
            YakuAdapt · WhatsApp
          </p>
          <p className="text-xs leading-relaxed text-white/95">
            {analysis.whatsappPreview}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="w-full py-2.5 rounded-xl bg-white text-[#12372A] text-xs font-semibold border border-emerald-200 hover:bg-gray-50 cursor-pointer"
        >
          Abrir plan de adaptación
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Preferencias de avisos</h2>
          <p className="text-[11px] text-gray-500">
            Elige qué alertas recibir y con qué frecuencia
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-gray-600">Alertas elegidas</p>
          <div className="flex flex-wrap gap-1.5">
            {ALERT_OPTIONS.map((opt) => {
              const active = prefs.alerts.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleAlert(opt)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer ${
                    active
                      ? 'bg-[#E4F4EA] text-[#12372A] border-emerald-300 font-semibold'
                      : 'bg-gray-50 text-gray-600 border-gray-200'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-gray-600">
            Frecuencia
          </label>
          <select
            value={prefs.frequency}
            onChange={(e) => onUpdatePrefs({ ...prefs, frequency: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#12372A]"
          >
            {FREQUENCY_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
