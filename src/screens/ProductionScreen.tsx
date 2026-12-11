import React from 'react';
import type { MypeProfile } from '../types';

interface ProductionScreenProps {
  profile: MypeProfile;
}

export const ProductionScreen: React.FC<ProductionScreenProps> = ({ profile }) => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Mi producción</h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Seguimiento de cosechas, suelo e infraestructura · {profile.companyName || 'MYPE'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <KpiCard
          label="Actual"
          value={profile.currentProductionRange || '60-80 kg'}
          sub="Por semana · rango reportado"
        />
        <KpiCard
          label="Habitual"
          value={profile.typicalProduction || 'Aprox. 100 kg'}
          sub="Referencia semanal"
        />
        <KpiCard
          label="Superficie"
          value={profile.cultivatedArea || '480 m²'}
          sub={profile.infrastructure || 'Parcela productiva'}
        />
        <KpiCard
          label="Tipo de suelo"
          value={profile.soilType || 'Por confirmar'}
          sub={`Riego: ${profile.irrigationSystem || 'Goteo'}`}
        />
      </div>

      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">
            Producción semanal comparada
          </h2>
          <p className="text-[11px] text-gray-500">
            Registros aproximados de {profile.cropType || 'cultivo'} · kg
          </p>
        </div>

        <div className="space-y-2.5">
          <CompareBar label="Habitual" valueLabel="100 kg" pct={100} color="bg-[#12372A]" />
          <CompareBar label="Actual · extremo bajo" valueLabel="60 kg" pct={60} color="bg-sky-600" />
          <CompareBar label="Actual · extremo alto" valueLabel="80 kg" pct={80} color="bg-sky-400" />
        </div>

        <p className="text-[11px] text-gray-500 pt-1 leading-relaxed">
          La variación observada puede responder a estrés hídrico, contraste térmico o
          incidencia de plagas en tu {profile.cropType || 'cultivo'}.
        </p>
      </div>
    </div>
  );
};

const KpiCard: React.FC<{ label: string; value: string; sub: string }> = ({
  label,
  value,
  sub,
}) => (
  <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 space-y-1">
    <p className="text-[11px] text-gray-500">{label}</p>
    <p className="text-base font-bold text-gray-900 leading-snug">{value}</p>
    <p className="text-[10px] text-gray-500">{sub}</p>
  </div>
);

const CompareBar: React.FC<{
  label: string;
  valueLabel: string;
  pct: number;
  color: string;
}> = ({ label, valueLabel, pct, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[11px]">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-gray-900">{valueLabel}</span>
    </div>
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);
