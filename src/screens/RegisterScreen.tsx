import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  ClipboardList,
  Droplets,
  Info,
  MapPin,
  Plus,
  Ruler,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import {
  AREA_PRESETS,
  AREA_UNITS,
  CUSCO_DISTRICTS_BY_PROVINCE,
  CUSCO_PROVINCES,
  DEFAULT_PROFILE,
  EMPTY_PROFILE,
  SECTOR_OPTIONS,
  SOIL_TYPES,
  VULNERABILITY_LABELS,
  formatCultivatedArea,
  isAgriSector,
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

const AGRI_NOTE_SNIPPETS = [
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

const BIZ_NOTE_SNIPPETS = [
  {
    label: 'Horario pico',
    text: 'Mayor atención al público entre 11:00 y 16:00 h (fines de semana pico).',
  },
  {
    label: 'Cadena de frío / insumos',
    text: 'Compramos insumos frescos martes y viernes; usamos congeladoras.',
  },
  {
    label: 'Rutas / traslados',
    text: 'Salidas tempranas desde las 05:30 h hacia Valle Sagrado / Cusco.',
  },
  {
    label: 'Cortes de agua',
    text: 'Cuando baja la presión o hay corte en la tarde se frena el lavado.',
  },
];

const CROP_PRESETS = [
  'Fresa',
  'Café',
  'Papa nativa',
  'Maíz',
  'Hortalizas',
  'Quinua',
  'Cacao',
  'Palta',
];
const IRRIGATION_PRESETS = ['Goteo', 'Gravedad', 'Aspersión', 'Manual'];
const BIZ_WATER_USE_PRESETS = [
  'Cocina, lavado y baños',
  'Duchas, lavandería y limpieza',
  'Teñido y lavado de fibra',
  'Lavado de unidades',
];
const SCHEDULE_PRESETS = ['Semanal · domingo', 'Cada 3 días', 'Diario', 'Continuo'];
const STORAGE_PRESETS = [
  'Sin reservorio propio',
  'Tanque 1 100 L',
  'Tanque 2 500 L',
  'Reservorio propio',
];

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  initialProfile,
  language,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(() => {
    const draft = loadRegisterDraft();
    return draft?.step ?? 1;
  });
  const [form, setForm] = useState<MypeProfile>(() => {
    const draft = loadRegisterDraft();
    return draft?.form ?? initialProfile;
  });
  const [showCommunityHelp, setShowCommunityHelp] = useState(false);

  const isCustomSector =
    form.sector !== '' &&
    !SECTOR_OPTIONS.some((s) => s.toLowerCase() === form.sector.toLowerCase());
  const [customSectorMode, setCustomSectorMode] = useState(isCustomSector);

  const provinceDistricts = CUSCO_DISTRICTS_BY_PROVINCE[form.province] ?? [];
  const isCustomDistrict =
    form.district !== '' &&
    !provinceDistricts.some((d) => d.toLowerCase() === form.district.toLowerCase());
  const [customDistrictMode, setCustomDistrictMode] = useState(isCustomDistrict);

  const topRef = useRef<HTMLDivElement>(null);
  const isAgri = isAgriSector(form.sector);

  const stepLabels = [
    t(language, 'stepCompany'),
    isAgri ? t(language, 'stepCrop') : 'Operación',
    t(language, 'stepWater'),
    t(language, 'stepRisks'),
    t(language, 'stepExtra'),
  ];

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

  const selectedSoilHint =
    SOIL_TYPES.find((s) => s.value === form.soilType)?.hint ??
    'Se ajustará el plan de riego según este tipo de suelo';

  const selectedVulnCount = Object.values(form.vulnerabilities).filter(Boolean).length;
  const areaSqm = form.cultivatedAreaValue ? parseAreaToSquareMeters(form) : 0;
  const snippets = isAgri ? AGRI_NOTE_SNIPPETS : BIZ_NOTE_SNIPPETS;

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
              onClick={() => {
                setForm(DEFAULT_PROFILE);
                setCustomSectorMode(false);
                setCustomDistrictMode(false);
              }}
              className="text-[11px] font-medium underline text-lime-200 hover:text-white cursor-pointer"
            >
              {t(language, 'loadDemo')}
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(EMPTY_PROFILE);
                setCustomSectorMode(false);
                setCustomDistrictMode(false);
              }}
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
        <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-4">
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
            label="Nombre de tu MYPE o negocio"
            value={form.companyName}
            placeholder="Ej. Delifressiorganic / Café Valle Sur / Picantería Cusco"
            onChange={(v) => updateField('companyName', v)}
          />

          {/* Sector / Rubro con lista amplia + Otro */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700">
              Sector o rubro
            </label>
            <select
              value={customSectorMode ? '__OTHER__' : form.sector}
              onChange={(e) => {
                const val = e.target.value;
                if (val === '__OTHER__') {
                  setCustomSectorMode(true);
                  updateField('sector', '');
                } else {
                  setCustomSectorMode(false);
                  updateField('sector', val);
                }
              }}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
            >
              {SECTOR_OPTIONS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
              <option value="__OTHER__">Otro (especificar)</option>
            </select>
            {customSectorMode && (
              <input
                type="text"
                value={form.sector}
                placeholder="Escribe tu sector o rubro (ej. Carpintería, Panadería)"
                onChange={(e) => updateField('sector', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
              />
            )}
          </div>

          {/* Provincia + Distrito (con lista por provincia + Otro) */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Provincia (Cusco)
              </label>
              <select
                value={form.province}
                onChange={(e) => {
                  const nextProv = e.target.value;
                  const nextList = CUSCO_DISTRICTS_BY_PROVINCE[nextProv] ?? [];
                  setForm((prev) => ({
                    ...prev,
                    province: nextProv,
                    district: nextList[0] ?? '',
                  }));
                  setCustomDistrictMode(false);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
              >
                {CUSCO_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Distrito
              </label>
              <select
                value={customDistrictMode ? '__OTHER__' : form.district}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '__OTHER__') {
                    setCustomDistrictMode(true);
                    updateField('district', '');
                  } else {
                    setCustomDistrictMode(false);
                    updateField('district', val);
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
              >
                {!form.district && <option value="">Selecciona...</option>}
                {provinceDistricts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
                <option value="__OTHER__">Otro (especificar)</option>
              </select>
            </div>
          </div>

          {customDistrictMode && (
            <input
              type="text"
              value={form.district}
              placeholder="Escribe el nombre de tu distrito o localidad"
              onChange={(e) => updateField('district', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
            />
          )}

          {/* Comunidad / Barrio / Zona con botón ⓘ */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">
                Comunidad, barrio o sector (opcional)
              </label>
              <button
                type="button"
                onClick={() => setShowCommunityHelp((v) => !v)}
                aria-label="¿Qué es comunidad o sector?"
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  showCommunityHelp
                    ? 'bg-[#12372A] text-white'
                    : 'bg-[#E4F4EA] text-[#12372A]'
                }`}
              >
                <Info className="w-3 h-3" />
                ¿Qué pongo aquí?
              </button>
            </div>

            {showCommunityHelp && (
              <p className="text-xs text-[#0F3D2E] bg-lime-50 border border-lime-200 rounded-xl p-2.5 leading-relaxed">
                Indica el nombre de la <strong>comunidad campesina, anexo, valle o barrio/urbanización</strong> donde está tu chacra o local (ej. <em>Pillao Matao, Larapa, San Blas, Valle Sagrado</em>). Sirve para afinar las alertas locales.
              </p>
            )}

            <input
              type="text"
              value={form.community}
              placeholder="Ej. Pillao Matao, Larapa, San Blas o dejar vacío"
              onChange={(e) => updateField('community', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
            />
          </div>

          <InputField
            label="Actividad principal (describe qué haces)"
            value={form.activityType}
            placeholder={
              isAgri
                ? 'Ej. Producción de café de altura, fresas y derivados'
                : 'Ej. Restaurante de comida típica / Alojamiento y tours / Bodega'
            }
            onChange={(v) => updateField('activityType', v)}
          />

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

      {/* Step 2: Tu producción (Agro) OR Tu operación (No-Agro) */}
      {step === 2 && isAgri && (
        <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-4">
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

          {/* Cultivo principal + chips rápidos (incluye Café) */}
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
              placeholder="O escribe otro cultivo (ej. Flores, Tomate, Aguaymanto)"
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

      {step === 2 && !isAgri && (
        <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Tu operación y oferta
              </h1>
              <p className="text-xs text-gray-500">
                Personalizamos las recomendaciones para tu rubro ({form.sector}).
              </p>
            </div>
          </div>

          <InputField
            label="Producto o servicio principal que ofreces"
            value={form.cropType}
            placeholder="Ej. Menú criollo, habitaciones, prendas de alpaca, traslados..."
            onChange={(v) => updateField('cropType', v)}
          />

          <InputField
            label="Tamaño o capacidad del local / flota"
            value={form.cultivatedArea}
            placeholder="Ej. 80 m² · 12 mesas / 10 habitaciones / 4 unidades"
            onChange={(v) => {
              const num = eOrMatch(v);
              setForm((prev) => ({
                ...prev,
                cultivatedArea: v,
                cultivatedAreaValue: num,
                cultivatedAreaUnit: 'm²',
              }));
            }}
          />

          <InputField
            label="Volumen habitual de atención o producción"
            value={form.typicalProduction}
            placeholder="Ej. 70 platos/día · 40 prendas/sem · 18 viajes/sem"
            onChange={(v) => updateField('typicalProduction', v)}
          />

          <InputField
            label="Infraestructura y equipos clave"
            value={form.infrastructure}
            placeholder="Ej. Cocina y congeladoras / Telares y secadero / Local comercial"
            onChange={(v) => updateField('infrastructure', v)}
          />

          <InputField
            label="Temporada o días de mayor demanda"
            value={form.season}
            placeholder="Ej. Fines de semana / Abril a noviembre"
            onChange={(v) => updateField('season', v)}
          />
        </div>
      )}

      {/* Step 3: Agua */}
      {step === 3 && (
        <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#E4F4EA] text-[#12372A] flex items-center justify-center shrink-0">
              <Droplets className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {isAgri ? t(language, 'regStep3Title') : 'Agua y continuidad operativa'}
              </h1>
              <p className="text-xs text-gray-500">
                {isAgri
                  ? t(language, 'regStep3Sub')
                  : 'Cuéntanos cómo abasteces tu negocio para prevenir cortes o alzas.'}
              </p>
            </div>
          </div>

          <InputField
            label="Fuente de agua"
            value={form.waterSource}
            placeholder={
              isAgri
                ? 'Ej. Red comunitaria, manantial, río'
                : 'Ej. Red pública SEDACUSCO, cisterna, junta local'
            }
            onChange={(v) => updateField('waterSource', v)}
          />

          <ChipInputGroup
            label={isAgri ? 'Sistema de riego' : 'Uso principal del agua en tu negocio'}
            presets={isAgri ? IRRIGATION_PRESETS : BIZ_WATER_USE_PRESETS}
            value={form.irrigationSystem}
            placeholder={
              isAgri
                ? 'Ej. Goteo, gravedad, aspersión'
                : 'Ej. Cocina, lavado, baños, teñido...'
            }
            onChange={(v) => updateField('irrigationSystem', v)}
          />

          <ChipInputGroup
            label={isAgri ? 'Frecuencia y turno de agua' : 'Continuidad u horario de corte'}
            presets={SCHEDULE_PRESETS}
            value={form.waterSchedule}
            placeholder="Ej. Semanal · domingo / Continuo"
            onChange={(v) => updateField('waterSchedule', v)}
          />

          <ChipInputGroup
            label="Almacenamiento"
            presets={STORAGE_PRESETS}
            value={form.storage}
            placeholder="Ej. Sin reservorio propio / Tanque 1 100 L"
            onChange={(v) => updateField('storage', v)}
          />

          <InputField
            label="Disponibilidad o presión (opcional)"
            value={form.waterAvailability}
            placeholder="Ej. Intermitente · baja presión en la tarde"
            onChange={(v) => updateField('waterAvailability', v)}
          />
        </div>
      )}

      {/* Step 4: Tus vulnerabilidades */}
      {step === 4 && (
        <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-3.5">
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
            {VULNERABILITY_LABELS.filter(({ key }) => isAgri || key !== 'pests').map(
              ({ key, label }) => {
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
              }
            )}
          </div>
        </div>
      )}

      {/* Step 5: Información adicional */}
      {step === 5 && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-4 border border-emerald-950/10 shadow-sm space-y-3.5">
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
                {snippets.map((s) => (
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
                {isAgri
                  ? 'Detalles de manejo, insumos y clientes (opcional)'
                  : 'Describe tus funciones diarias, horarios, proveedores y clientes'}
              </label>
              <textarea
                rows={5}
                value={form.additionalNotes}
                placeholder={
                  isAgri
                    ? 'Ej. Fumigamos cada viernes con extracto de neem; cosechamos martes y entregamos a hoteles en Cusco...'
                    : 'Ej. Atendemos de 11:30 a 16:00 h; compramos verduras martes y sábado; dependemos de agua para cocina y lavado...'
                }
                onChange={(e) => updateField('additionalNotes', e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl border border-gray-200 bg-gray-50 text-sm text-gray-900 leading-relaxed focus:outline-none focus:border-[#12372A] focus:bg-white resize-none"
              />
            </div>
          </div>

          {/* Resumen rápido antes de guardar */}
          <div className="bg-lime-50 border border-lime-200/90 rounded-3xl p-4 space-y-2">
            <p className="text-xs font-bold text-[#0F3D2E]">
              Resumen listo para personalizar tu plan
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              <div>
                <span className="text-[11px] text-gray-500 block">Empresa y rubro</span>
                <span className="font-semibold text-gray-900">
                  {form.companyName || 'Sin nombre'} · {form.sector}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-gray-500 block">
                  {isAgri ? 'Cultivo y área' : 'Oferta y capacidad'}
                </span>
                <span className="font-semibold text-gray-900">
                  {form.cropType || 'Por definir'} · {form.cultivatedArea || '—'}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-gray-500 block">Ubicación</span>
                <span className="font-semibold text-gray-900">
                  {form.district || '—'}, {form.province}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-gray-500 block">
                  {isAgri ? 'Riego y turno' : 'Uso de agua y reserva'}
                </span>
                <span className="font-semibold text-gray-900">
                  {form.irrigationSystem || '—'} · {form.storage || '—'}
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

function eOrMatch(val: string): string {
  const m = val.match(/[\d.,]+/);
  return m ? m[0] : '50';
}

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
