import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ClipboardList,
  Droplets,
  MapPin,
  Plus,
  Ruler,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import {
  AREA_PRESETS,
  AREA_UNITS,
  CUSCO_PROVINCES,
  DEFAULT_PROFILE,
  EMPTY_PROFILE,
  SOIL_TYPES,
  VULNERABILITY_LABELS,
  formatCultivatedArea,
  parseAreaToSquareMeters,
} from '../data/defaults';
import { t } from '../i18n/translations';
import type { CropAreaUnit, Language, MypeProfile, VulnerabilityKey } from '../types';
import { loadRegisterDraft, saveRegisterDraft } from '../utils/storage';

interface RegisterScreenProps {
  initialProfile: MypeProfile;
  language: Language;
  onComplete: (profile: MypeProfile) => void;
}

const STEP_META = [
  { num: 1 as const, label: 'Empresa' },
  { num: 2 as const, label: 'Cultivo' },
  { num: 3 as const, label: 'Agua' },
  { num: 4 as const, label: 'Riesgos' },
  { num: 5 as const, label: 'Extra' },
];

const NOTE_SNIPPETS = [
  {
    label: 'Fumigación semanal',
    text: 'Se fumigan las plantas cada semana con insecticida/preventivo.',
  },
  {
    label: 'Manejo orgánico',
    text: 'Producción 100% orgánica (sin químicos sintéticos).',
  },
  {
    label: 'Fertirriego / abono',
    text: 'Aplicación semanal de abono foliar o fertirriego.',
  },
  {
    label: 'Días de cosecha y entrega',
    text: 'Cosecha y entrega a clientes locales martes y viernes.',
  },
];

const CROP_PRESETS = ['Fresa', 'Papa nativa', 'Maíz', 'Hortalizas', 'Quinua'];
const IRRIGATION_PRESETS = ['Goteo', 'Aspersión', 'Gravedad', 'Manual'];
const SCHEDULE_PRESETS = ['Semanal · domingo', 'Cada 3 días', 'Diario', 'Quincenal'];
const STORAGE_PRESETS = [
  'Sin reservorio propio',
  'Tanque 2 500 L',
  'Reservorio propio',
];

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  initialProfile,
  language,
  onComplete,
}) => {
  const stepLabels = [
    t(language, 'stepCompany'),
    t(language, 'stepCrop'),
    t(language, 'stepWater'),
    t(language, 'stepRisks'),
    t(language, 'stepExtra'),
  ];
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(() => {
    const draft = loadRegisterDraft();
    return draft?.step ?? 1;
  });
  const [form, setForm] = useState<MypeProfile>(() => {
    const draft = loadRegisterDraft();
    return draft?.form ?? initialProfile;
  });
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveRegisterDraft({ step, form });
  }, [step, form]);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  const updateField = <K extends keyof MypeProfile>(key: K, value: MypeProfile[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateArea = (value: string, unit: CropAreaUnit) => {
    setForm((prev) => ({
      ...prev,
      cultivatedAreaValue: value,
      cultivatedAreaUnit: unit,
      cultivatedArea: formatCultivatedArea(value, unit),
    }));
  };

  const toggleVuln = (key: VulnerabilityKey) => {
    setForm((prev) => ({
      ...prev,
      vulnerabilities: {
        ...prev.vulnerabilities,
        [key]: !prev.vulnerabilities[key],
      },
    }));
  };

  const selectedSoilHint =
    SOIL_TYPES.find((s) => s.value === form.soilType)?.hint ??
    'Se ajustará el plan de riego según este tipo de suelo';

  const selectedVulnCount = Object.values(form.vulnerabilities).filter(Boolean).length;
  const areaSqm = form.cultivatedAreaValue ? parseAreaToSquareMeters(form) : 0;

  const appendNoteSnippet = (text: string) => {
    setForm((prev) => {
      const current = prev.additionalNotes.trim();
      if (current.toLowerCase().includes(text.toLowerCase())) return prev;
      return {
        ...prev,
        additionalNotes: current ? `${current}\n${text}` : text,
      };
    });
  };

  return (
    <div ref={topRef} className="space-y-4">
      {/* Interactive Stepper Header */}
      <div className="bg-gradient-to-br from-[#0B2E22] via-[#104734] to-[#166534] text-white rounded-3xl p-4 space-y-3 shadow-md ring-1 ring-lime-400/20">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-emerald-100">
            {t(language, 'stepOf5', { step })} · {stepLabels[step - 1]}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setForm(DEFAULT_PROFILE)}
              className="text-[11px] font-medium underline text-emerald-200 hover:text-white cursor-pointer"
            >
              {t(language, 'loadDemo')}
            </button>
            <button
              type="button"
              onClick={() => setForm(EMPTY_PROFILE)}
              className="text-[11px] font-medium underline text-emerald-200/80 hover:text-white cursor-pointer"
            >
              {t(language, 'clearForm')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {STEP_META.map((item, idx) => {
            const active = item.num === step;
            const completed = item.num < step;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setStep(item.num)}
                className="text-left space-y-1.5 cursor-pointer group"
              >
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    active
                      ? 'bg-[#A3E635]'
                      : completed
                        ? 'bg-emerald-300'
                        : 'bg-white/20 group-hover:bg-white/35'
                  }`}
                />
                <span
                  className={`block text-[10px] font-medium truncate ${
                    active ? 'text-white font-semibold' : 'text-emerald-200/80'
                  }`}
                >
                  {item.num}. {stepLabels[idx]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 1: Tu empresa */}
      {step === 1 && (
        <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {t(language, 'regStep1Title')}
              </h1>
              <p className="text-xs text-gray-500">{t(language, 'regStep1Sub')}</p>
            </div>
          </div>

          <InputField
            label="Nombre de tu MYPE o finca"
            value={form.companyName}
            placeholder="Ej. Delifressiorganic"
            onChange={(v) => updateField('companyName', v)}
          />

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Provincia (Cusco)
              </label>
              <select
                value={form.province}
                onChange={(e) => updateField('province', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
              >
                {CUSCO_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <InputField
              label="Distrito"
              value={form.district}
              placeholder="Ej. San Jerónimo"
              onChange={(v) => updateField('district', v)}
            />
          </div>

          <InputField
            label="Actividad principal"
            value={form.activityType}
            placeholder="Ej. Producción de fresas y derivados"
            onChange={(v) => updateField('activityType', v)}
          />

          <div className="grid grid-cols-2 gap-2.5">
            <InputField
              label="Sector"
              value={form.sector}
              placeholder="Ej. Agropecuario"
              onChange={(v) => updateField('sector', v)}
            />
            <InputField
              label="Comunidad (opcional)"
              value={form.community}
              placeholder="Ej. Pillao Matao"
              onChange={(v) => updateField('community', v)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <InputField
              label="Trabajadores (opcional)"
              value={form.workers}
              placeholder="Ej. 4"
              onChange={(v) => updateField('workers', v)}
            />
            <InputField
              label="Teléfono WhatsApp"
              value={form.phone}
              placeholder="+51 984 ..."
              onChange={(v) => updateField('phone', v)}
            />
          </div>
        </div>
      )}

      {/* Step 2: Tu producción */}
      {step === 2 && (
        <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
              <Sprout className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {t(language, 'regStep2Title')}
              </h1>
              <p className="text-xs text-gray-500">{t(language, 'regStep2Sub')}</p>
            </div>
          </div>

          {/* Cultivo principal + chips rápidos */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-700">
              Cultivo principal
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CROP_PRESETS.map((crop) => {
                const active = form.cropType.toLowerCase() === crop.toLowerCase();
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => updateField('cropType', crop)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#12372A] text-white border-[#12372A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {crop}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={form.cropType}
              placeholder="O escribe otro cultivo (ej. Palta, Tomate, Flores)"
              onChange={(e) => updateField('cropType', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
            />
          </div>

          {/* Área de cultivo destacada */}
          <div className="rounded-2xl bg-[#F6F8F7] border border-gray-200/90 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-[#12372A]" />
                Área de cultivo
              </label>
              {areaSqm > 0 && (
                <span className="text-[11px] font-semibold text-[#12372A] bg-[#E4F4EA] px-2 py-0.5 rounded-full">
                  ≈ {areaSqm.toLocaleString('es-PE')} m²
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                inputMode="decimal"
                value={form.cultivatedAreaValue}
                placeholder="Ej. 480"
                onChange={(e) => updateArea(e.target.value, form.cultivatedAreaUnit)}
                className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-base font-semibold text-gray-900 focus:outline-none focus:border-[#12372A]"
              />
              <div className="grid grid-cols-3 bg-white border border-gray-200 rounded-xl p-1 gap-0.5 shrink-0">
                {AREA_UNITS.map((u) => (
                  <button
                    key={u.value}
                    type="button"
                    onClick={() => updateArea(form.cultivatedAreaValue, u.value)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      form.cultivatedAreaUnit === u.value
                        ? 'bg-[#12372A] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {AREA_PRESETS.map((preset) => {
                const isSelected =
                  form.cultivatedAreaValue === preset.value &&
                  form.cultivatedAreaUnit === preset.unit;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => updateArea(preset.value, preset.unit)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer ${
                      isSelected
                        ? 'bg-[#E4F4EA] text-[#12372A] border-emerald-400 font-semibold'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-gray-500">
              1 topo cusqueño equivale aprox. a 3 300 m². Usamos tu área para estimar
              demanda de agua y escala de acciones.
            </p>
          </div>

          {/* Tipo de suelo */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-700">
              Tipo de suelo
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {SOIL_TYPES.map((s) => {
                const active = form.soilType === s.value;
                return (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => updateField('soilType', s.value)}
                    className={`px-3 py-2 rounded-xl text-left text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#12372A] text-white border-[#12372A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {s.value}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#12372A] bg-[#E4F4EA] px-3 py-2 rounded-xl leading-relaxed">
              {selectedSoilHint}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <InputField
              label="N° de plantas (opcional)"
              value={form.plantCount}
              placeholder="Ej. Aprox. 4 000"
              onChange={(v) => updateField('plantCount', v)}
            />
            <InputField
              label="Producción habitual"
              value={form.typicalProduction}
              placeholder="Ej. 100 kg/sem"
              onChange={(v) => updateField('typicalProduction', v)}
            />
          </div>

          <InputField
            label="Infraestructura"
            value={form.infrastructure}
            placeholder="Ej. 2 fitotoldos (240 m² c/u) o campo abierto"
            onChange={(v) => updateField('infrastructure', v)}
          />

          <InputField
            label="Temporada productiva (opcional)"
            value={form.season}
            placeholder="Ej. Todo el año / Campaña grande"
            onChange={(v) => updateField('season', v)}
          />
        </div>
      )}

      {/* Step 3: Cómo accedes al agua */}
      {step === 3 && (
        <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
              <Droplets className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {t(language, 'regStep3Title')}
              </h1>
              <p className="text-xs text-gray-500">{t(language, 'regStep3Sub')}</p>
            </div>
          </div>

          <InputField
            label="Fuente de agua"
            value={form.waterSource}
            placeholder="Ej. Red comunitaria, manantial, río"
            onChange={(v) => updateField('waterSource', v)}
          />

          <ChipInputGroup
            label="Sistema de riego"
            presets={IRRIGATION_PRESETS}
            value={form.irrigationSystem}
            placeholder="Ej. Goteo, aspersión, gravedad"
            onChange={(v) => updateField('irrigationSystem', v)}
          />

          <ChipInputGroup
            label="Frecuencia y turno de agua"
            presets={SCHEDULE_PRESETS}
            value={form.waterSchedule}
            placeholder="Ej. Semanal · domingo"
            onChange={(v) => updateField('waterSchedule', v)}
          />

          <ChipInputGroup
            label="Almacenamiento"
            presets={STORAGE_PRESETS}
            value={form.storage}
            placeholder="Ej. Sin reservorio propio"
            onChange={(v) => updateField('storage', v)}
          />

          <InputField
            label="Disponibilidad / caudal (opcional)"
            value={form.waterAvailability}
            placeholder="Ej. Intermitente · volumen por confirmar"
            onChange={(v) => updateField('waterAvailability', v)}
          />

          <InputField
            label="Sensores o medición (opcional)"
            value={form.sensors}
            placeholder="Ej. Sin sensor de humedad"
            onChange={(v) => updateField('sensors', v)}
          />
        </div>
      )}

      {/* Step 4: Tus vulnerabilidades */}
      {step === 4 && (
        <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </span>
              <div>
                <h1 className="text-lg font-bold text-gray-900">
                  {t(language, 'regStep4Title')}
                </h1>
                <p className="text-xs text-gray-500">{t(language, 'regStep4Sub')}</p>
              </div>
            </div>
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#E4F4EA] text-[#12372A] text-[11px] font-semibold">
              {selectedVulnCount} activas
            </span>
          </div>

          <div className="space-y-2">
            {VULNERABILITY_LABELS.map(({ key, label }) => {
              const active = form.vulnerabilities[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleVuln(key)}
                  className={`w-full p-3.5 rounded-2xl border flex items-center justify-between text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E4F4EA]/70 border-emerald-300'
                      : 'bg-gray-50/70 border-gray-200 hover:bg-gray-100/70'
                  }`}
                >
                  <span className="text-sm font-semibold text-gray-900">{label}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      active
                        ? 'bg-[#12372A] text-white'
                        : 'bg-white text-gray-500 border border-gray-200'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" />}
                    {active ? 'Reportado' : 'Sin dato'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 5: Información adicional */}
      {step === 5 && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3.5">
            <div className="flex items-start gap-2.5">
              <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
                <ClipboardList className="w-4 h-4" />
              </span>
              <div>
                <h1 className="text-lg font-bold text-gray-900">
                  {t(language, 'regStep5Title')}
                </h1>
                <p className="text-xs text-gray-500">{t(language, 'regStep5Sub')}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-medium text-gray-600">
                Toca para agregar ejemplos rápidos:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {NOTE_SNIPPETS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => appendNoteSnippet(s.text)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F6F8F7] border border-gray-200 text-[11px] font-medium text-gray-700 hover:bg-[#E4F4EA] hover:border-emerald-300 hover:text-[#12372A] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Detalles de manejo, insumos y clientes (opcional)
              </label>
              <textarea
                rows={5}
                value={form.additionalNotes}
                placeholder="Ej. Fumigamos cada viernes con extracto de neem o insecticida X; cosechamos martes y entregamos a hoteles en Cusco..."
                onChange={(e) => updateField('additionalNotes', e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl border border-gray-200 bg-gray-50 text-sm text-gray-900 leading-relaxed focus:outline-none focus:border-[#12372A] focus:bg-white resize-none"
              />
            </div>
          </div>

          {/* Resumen rápido antes de guardar */}
          <div className="bg-[#E4F4EA]/70 border border-emerald-200/80 rounded-3xl p-4 space-y-2">
            <p className="text-xs font-bold text-[#12372A]">
              Resumen listo para personalizar tu plan
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              <div>
                <span className="text-[11px] text-gray-500 block">Empresa</span>
                <span className="font-semibold text-gray-900">
                  {form.companyName || 'Sin nombre'}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-gray-500 block">Cultivo y área</span>
                <span className="font-semibold text-gray-900">
                  {form.cropType || 'Por definir'} · {form.cultivatedArea || '—'}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-gray-500 block">Suelo</span>
                <span className="font-semibold text-gray-900">{form.soilType}</span>
              </div>
              <div>
                <span className="text-[11px] text-gray-500 block">Riego y turno</span>
                <span className="font-semibold text-gray-900">
                  {form.irrigationSystem || '—'} · {form.waterSchedule || '—'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-2.5 pt-1">
        {step > 1 && (
          <button
            type="button"
            onClick={() =>
              setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4 | 5) : s))
            }
            className="flex-1 py-3.5 rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            {t(language, 'regBack')}
          </button>
        )}
        {step < 5 ? (
          <button
            type="button"
            onClick={() =>
              setStep((s) => (s < 5 ? ((s + 1) as 1 | 2 | 3 | 4 | 5) : s))
            }
            className="flex-1 py-3.5 rounded-2xl bg-[#12372A] text-white text-sm font-semibold hover:bg-[#0E2B21] cursor-pointer shadow-xs"
          >
            {t(language, 'regContinue')}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onComplete(form)}
            className="flex-1 py-3.5 rounded-2xl bg-[#A3E635] text-[#0A261D] text-sm font-bold hover:bg-[#bef264] cursor-pointer shadow-sm"
          >
            {t(language, 'regSave')}
          </button>
        )}
      </div>
    </div>
  );
};

interface InputFieldProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  placeholder,
  onChange,
}) => (
  <div className="space-y-1">
    <label className="block text-xs font-medium text-gray-700">{label}</label>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
    />
  </div>
);

interface ChipInputGroupProps {
  label: string;
  presets: string[];
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

const ChipInputGroup: React.FC<ChipInputGroupProps> = ({
  label,
  presets,
  value,
  placeholder,
  onChange,
}) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-medium text-gray-700">{label}</label>
    <div className="flex flex-wrap gap-1.5">
      {presets.map((p) => {
        const active = value.toLowerCase() === p.toLowerCase();
        return (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer ${
              active
                ? 'bg-[#12372A] text-white border-[#12372A]'
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {p}
          </button>
        );
      })}
    </div>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
    />
  </div>
);
