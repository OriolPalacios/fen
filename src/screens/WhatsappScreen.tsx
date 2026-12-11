import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { t } from '../i18n/translations';
import type { AiAnalysis, Language, MypeProfile, ScreenId, WhatsappPrefs } from '../types';

interface WhatsappScreenProps {
  profile: MypeProfile;
  analysis: AiAnalysis;
  prefs: WhatsappPrefs;
  language: Language;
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
  language,
  onUpdatePrefs,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const toggleAlert = (alert: string) => {
    const exists = prefs.alerts.includes(alert);
    const next = exists
      ? prefs.alerts.filter((a) => a !== alert)
      : [...prefs.alerts, alert];
    onUpdatePrefs({ ...prefs, alerts: next });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(analysis.whatsappPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'waTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {t(language, 'waSub', {
            company: profile.companyName || 'MYPE',
            phone: profile.phone || '—',
          })}
        </p>
      </div>

      {/* Message Preview */}
      <div className="bg-[#E4F4EA] rounded-3xl p-4 space-y-3 border border-emerald-200/70">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              {t(language, 'waPreviewTitle')}
            </h2>
            <p className="text-[11px] text-gray-600">{t(language, 'waPreviewSub')}</p>
          </div>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-emerald-200 text-[11px] font-semibold text-[#12372A] hover:bg-gray-50 cursor-pointer shrink-0"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? t(language, 'copied') : t(language, 'copy')}
          </button>
        </div>

        <div className="bg-[#12372A] text-white rounded-2xl p-4 space-y-2">
          <p className="text-[11px] font-semibold text-emerald-200">
            YakuSmart · WhatsApp
          </p>
          <p className="text-[13px] leading-relaxed text-white/95">
            {analysis.whatsappPreview}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="w-full py-2.5 rounded-xl bg-white text-[#12372A] text-xs font-semibold border border-emerald-200 hover:bg-gray-50 cursor-pointer"
        >
          {t(language, 'openAdaptPlan')}
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">
            {t(language, 'waPrefsTitle')}
          </h2>
          <p className="text-[11px] text-gray-500">{t(language, 'waPrefsSub')}</p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-gray-700">
            {t(language, 'waChosenAlerts')}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ALERT_OPTIONS.map((opt) => {
              const active = prefs.alerts.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleAlert(opt)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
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
          <label className="block text-xs font-medium text-gray-700">
            {t(language, 'waFrequency')}
          </label>
          <select
            value={prefs.frequency}
            onChange={(e) => onUpdatePrefs({ ...prefs, frequency: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm font-medium text-gray-900 focus:outline-none focus:border-[#12372A]"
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
