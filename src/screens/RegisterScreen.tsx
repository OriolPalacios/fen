import React, { useState } from 'react';
import {
  CUSCO_PROVINCES,
  DEFAULT_PROFILE,
  EMPTY_PROFILE,
  SOIL_TYPES,
  VULNERABILITY_LABELS,
} from '../data/defaults';
import type { MypeProfile, VulnerabilityKey } from '../types';

interface RegisterScreenProps {
  initialProfile: MypeProfile;
  onComplete: (profile: MypeProfile) => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  initialProfile,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<MypeProfile>(initialProfile);

  const updateField = <K extends keyof MypeProfile>(key: K, value: MypeProfile[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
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

  return (
    <div className="space-y-4">
      {/* Progress Header */}
      <div className="bg-[#12372A] text-white rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-medium">
          <span>Registro · {step} de 4</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setForm(DEFAULT_PROFILE)}
              className="text-[11px] underline text-emerald-200 hover:text-white cursor-pointer"
            >
              Cargar demo
            </button>
            <button
              type="button"
              onClick={() => setForm(EMPTY_PROFILE)}
              className="text-[11px] underline text-emerald-200/80 hover:text-white cursor-pointer"
            >
              Limpiar
            </button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-colors ${
                idx <= step ? 'bg-[#D9F2E3]' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Tu empresa */}
      {step === 1 && (
        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3.5">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Tu empresa</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Empecemos por ubicar tu actividad y cómo prefieres recibir avisos.
            </p>
          </div>

          <InputField
            label="Nombre de la empresa"
            value={form.companyName}
            placeholder="Ej. Delifressiorganic"
            onChange={(v) => updateField('companyName', v)}
          />

          <InputField
            label="Sector económico"
            value={form.sector}
            placeholder="Ej. Agropecuario"
            onChange={(v) => updateField('sector', v)}
          />

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-[11px] font-medium text-gray-600">
                Provincia (Cusco)
              </label>
              <select
                value={form.province}
                onChange={(e) => updateField('province', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:border-[#12372A]"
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
            label="Comunidad o sector"
            value={form.community}
            placeholder="Sin dato o nombre de comunidad"
            onChange={(v) => updateField('community', v)}
          />

          <InputField
            label="Tipo de actividad"
            value={form.activityType}
            placeholder="Ej. Producción de fresas y derivados"
            onChange={(v) => updateField('activityType', v)}
          />

          <div className="grid grid-cols-2 gap-2.5">
            <InputField
              label="Número de trabajadores"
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
        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3.5">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Tu producción</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Estos datos permiten personalizar el plan a tu cultivo, tipo de suelo e
              infraestructura.
            </p>
          </div>

          <InputField
            label="Tipo de cultivo o producto principal"
            value={form.cropType}
            placeholder="Ej. Fresa, Papa nativa, Maíz, Hortalizas"
            onChange={(v) => updateField('cropType', v)}
          />

          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-gray-600">
              Tipo de suelo
            </label>
            <select
              value={form.soilType}
              onChange={(e) => updateField('soilType', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:border-[#12372A]"
            >
              {SOIL_TYPES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.value}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-emerald-800 bg-[#E4F4EA] px-2.5 py-1.5 rounded-lg">
              {selectedSoilHint}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <InputField
              label="Superficie cultivada"
              value={form.cultivatedArea}
              placeholder="Ej. 480 m²"
              onChange={(v) => updateField('cultivatedArea', v)}
            />
            <InputField
              label="Número de plantas"
              value={form.plantCount}
              placeholder="Ej. Aprox. 4 000"
              onChange={(v) => updateField('plantCount', v)}
            />
          </div>

          <InputField
            label="Producción habitual"
            value={form.typicalProduction}
            placeholder="Ej. Aprox. 100 kg por semana"
            onChange={(v) => updateField('typicalProduction', v)}
          />

          <InputField
            label="Temporada productiva"
            value={form.season}
            placeholder="Ej. Todo el año / Campaña grande"
            onChange={(v) => updateField('season', v)}
          />

          <InputField
            label="Infraestructura"
            value={form.infrastructure}
            placeholder="Ej. 2 fitotoldos (240 m² cada uno) o campo abierto"
            onChange={(v) => updateField('infrastructure', v)}
          />
        </div>
      )}

      {/* Step 3: Cómo accedes al agua */}
      {step === 3 && (
        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3.5">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Cómo accedes al agua</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Agrega el turno y el sistema que usas para ajustar las alertas hídricas.
            </p>
          </div>

          <InputField
            label="Fuente de agua"
            value={form.waterSource}
            placeholder="Ej. Red comunitaria, manantial, río"
            onChange={(v) => updateField('waterSource', v)}
          />

          <InputField
            label="Sistema de riego"
            value={form.irrigationSystem}
            placeholder="Ej. Goteo, aspersión, gravedad"
            onChange={(v) => updateField('irrigationSystem', v)}
          />

          <InputField
            label="Disponibilidad"
            value={form.waterAvailability}
            placeholder="Ej. Intermitente · volumen por confirmar"
            onChange={(v) => updateField('waterAvailability', v)}
          />

          <InputField
            label="Frecuencia y turno"
            value={form.waterSchedule}
            placeholder="Ej. Semanal · domingo"
            onChange={(v) => updateField('waterSchedule', v)}
          />

          <InputField
            label="Almacenamiento"
            value={form.storage}
            placeholder="Ej. Sin reservorio propio / Tanque 2500 L"
            onChange={(v) => updateField('storage', v)}
          />

          <InputField
            label="Sensores o medición"
            value={form.sensors}
            placeholder="Ej. Sin sensor de humedad"
            onChange={(v) => updateField('sensors', v)}
          />
        </div>
      )}

      {/* Step 4: Tus vulnerabilidades */}
      {step === 4 && (
        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Tus vulnerabilidades</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Toca cada condición para marcarla como reportada. Esto alimenta directamente a la IA.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {VULNERABILITY_LABELS.map(({ key, label }) => {
              const active = form.vulnerabilities[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleVuln(key)}
                  className="w-full py-3 flex items-center justify-between text-left cursor-pointer hover:bg-gray-50/60 px-1 rounded-lg"
                >
                  <span className="text-sm font-medium text-gray-800">{label}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      active
                        ? 'bg-[#E4F4EA] text-[#12372A]'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        active ? 'bg-emerald-600' : 'bg-gray-400'
                      }`}
                    />
                    {active ? 'Reportado' : 'Sin dato'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-2.5 pt-1">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s))}
            className="flex-1 py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Atrás
          </button>
        )}
        {step < 4 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s < 4 ? ((s + 1) as 1 | 2 | 3 | 4) : s))}
            className="flex-1 py-3 rounded-xl bg-[#12372A] text-white text-sm font-semibold hover:bg-[#0E2B21] cursor-pointer"
          >
            Continuar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onComplete(form)}
            className="flex-1 py-3 rounded-xl bg-[#12372A] text-white text-sm font-semibold hover:bg-[#0E2B21] cursor-pointer"
          >
            Ir a mi dashboard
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
    <label className="block text-[11px] font-medium text-gray-600">{label}</label>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:border-[#12372A] focus:bg-white"
    />
  </div>
);
