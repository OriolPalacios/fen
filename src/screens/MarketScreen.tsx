import React, { useState } from 'react';
import { t } from '../i18n/translations';
import type { Language, MypeProfile } from '../types';

interface MarketScreenProps {
  profile: MypeProfile;
  language: Language;
}

const MARKET_REFERENCES: Record<string, { grade: string; price: string }[]> = {
  Fresa: [
    { grade: 'Fresa de primera', price: 'S/ 15/kg' },
    { grade: 'Fresa de segunda', price: 'S/ 13/kg' },
    { grade: 'Fresa pequeña', price: 'S/ 8/kg' },
  ],
  Papa: [
    { grade: 'Papa nativa seleccionada', price: 'S/ 4.50/kg' },
    { grade: 'Papa comercial primera', price: 'S/ 3.20/kg' },
    { grade: 'Papa segunda', price: 'S/ 2.10/kg' },
  ],
  Hortalizas: [
    { grade: 'Lechuga orgánica (atado)', price: 'S/ 3.50/und' },
    { grade: 'Espinaca fresca', price: 'S/ 5.00/kg' },
    { grade: 'Acelga de primera', price: 'S/ 4.00/kg' },
  ],
};

export const MarketScreen: React.FC<MarketScreenProps> = ({ profile, language }) => {
  const defaultProduct =
    Object.keys(MARKET_REFERENCES).find((k) =>
      profile.cropType.toLowerCase().includes(k.toLowerCase())
    ) || 'Fresa';

  const [product, setProduct] = useState(defaultProduct);
  const [market, setMarket] = useState('Cusco · Mercado mayorista');
  const [period, setPeriod] = useState('Últimos 30 días');

  const rows = MARKET_REFERENCES[product] ?? MARKET_REFERENCES.Fresa;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'mktTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">{t(language, 'mktSub')}</p>
      </div>

      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-3">
        <SelectField
          label={t(language, 'product')}
          value={product}
          options={Object.keys(MARKET_REFERENCES)}
          onChange={setProduct}
        />
        <SelectField
          label={t(language, 'market')}
          value={market}
          options={[
            'Cusco · Mercado mayorista',
            'San Jerónimo · Feria local',
            'Urubamba · Valle Sagrado',
          ]}
          onChange={setMarket}
        />
        <SelectField
          label={t(language, 'period')}
          value={period}
          options={['Últimos 30 días', 'Últimos 7 días', 'Campaña actual']}
          onChange={setPeriod}
        />
      </div>

      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-2.5">
        <div>
          <h2 className="text-sm font-bold text-gray-900">
            {t(language, 'availableRef')}
          </h2>
          <p className="text-[11px] text-gray-500">
            {market} · {period}
          </p>
        </div>

        <div className="divide-y divide-gray-100 text-xs">
          {rows.map((r) => (
            <div key={r.grade} className="py-2.5 flex items-center justify-between">
              <span className="text-gray-700">{r.grade}</span>
              <span className="font-bold text-gray-900">{r.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-1.5 text-xs">
        <h3 className="font-bold text-gray-900">{t(language, 'dataCoverage')}</h3>
        <div className="flex justify-between text-gray-600 pt-1">
          <span>{t(language, 'dataUpdate')}</span>
          <span className="font-semibold text-gray-900">
            {t(language, 'weeklyCuscoRef')}
          </span>
        </div>
      </div>
    </div>
  );
};

const SelectField: React.FC<{
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}> = ({ label, value, options, onChange }) => (
  <div className="space-y-1">
    <label className="block text-[11px] font-medium text-gray-500">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#12372A]"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);
