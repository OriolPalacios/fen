import React from 'react';
import { Layers, Ruler, Scale, Sprout } from 'lucide-react';
import { t } from '../i18n/translations';
import type { Language, MypeProfile } from '../types';

interface ProductionScreenProps {
  profile: MypeProfile;
  language: Language;
}

export const ProductionScreen: React.FC<ProductionScreenProps> = ({
  profile,
  language,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'prodTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {profile.companyName || 'MYPE'} · {profile.cropType || 'Cultivo'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <KpiCard
          icon={<Scale className="w-4 h-4 text-sky-600" />}
          label={t(language, 'prodCurrent')}
          value={profile.currentProductionRange || '60-80 kg'}
          sub={t(language, 'prodCurrentSub')}
        />
        <KpiCard
          icon={<Sprout className="w-4 h-4 text-[#12372A]" />}
          label={t(language, 'prodTypical')}
          value={profile.typicalProduction || 'Aprox. 100 kg'}
          sub={t(language, 'prodTypicalSub')}
        />
        <KpiCard
          icon={<Ruler className="w-4 h-4 text-emerald-700" />}
          label={t(language, 'prodArea')}
          value={profile.cultivatedArea || '480 m²'}
          sub={profile.infrastructure || 'Parcela productiva'}
        />
        <KpiCard
          icon={<Layers className="w-4 h-4 text-amber-700" />}
          label={t(language, 'prodSoil')}
          value={profile.soilType || 'Por confirmar'}
          sub={`${profile.irrigationSystem || 'Goteo'}`}
        />
      </div>

      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">
            {t(language, 'prodCompared')}
          </h2>
          <p className="text-xs text-gray-500">
            {profile.cropType || 'Cultivo'} · kg
          </p>
        </div>

        <div className="space-y-2.5">
          <CompareBar
            label={t(language, 'prodTypical')}
            valueLabel="100 kg"
            pct={100}
            color="bg-[#12372A]"
          />
          <CompareBar
            label={t(language, 'prodLow')}
            valueLabel="60 kg"
            pct={60}
            color="bg-sky-600"
          />
          <CompareBar
            label={t(language, 'prodHigh')}
            valueLabel="80 kg"
            pct={80}
            color="bg-sky-400"
          />
        </div>

        <p className="text-xs text-gray-500 pt-1 leading-relaxed">
          {t(language, 'prodNote', { crop: profile.cropType || 'cultivo' })}
        </p>
      </div>
    </div>
  );
};

const KpiCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}> = ({ icon, label, value, sub }) => (
  <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1.5">
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-medium text-gray-500">{label}</span>
      <span className="w-7 h-7 rounded-xl bg-[#F6F8F7] flex items-center justify-center">
        {icon}
      </span>
    </div>
    <p className="text-base font-bold text-gray-900 leading-snug">{value}</p>
    <p className="text-[11px] text-gray-500 truncate">{sub}</p>
  </div>
);

const CompareBar: React.FC<{
  label: string;
  valueLabel: string;
  pct: number;
  color: string;
}> = ({ label, valueLabel, pct, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-gray-900">{valueLabel}</span>
    </div>
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);
