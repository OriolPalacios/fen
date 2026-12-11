import React from 'react';
import {
  Building2,
  ClipboardList,
  Droplets,
  Pencil,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { VULNERABILITY_LABELS, isAgriSector } from '../data/defaults';
import { t } from '../i18n/translations';
import type { Language, MypeProfile, ScreenId } from '../types';

interface ProfileScreenProps {
  profile: MypeProfile;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  language,
  onNavigate,
}) => {
  const activeVulns = VULNERABILITY_LABELS.filter(
    ({ key }) => profile.vulnerabilities[key]
  );
  const isAgri = isAgriSector(profile.sector);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            {t(language, 'profileTitle')}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">{t(language, 'profileSub')}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('register')}
        className="w-full py-3.5 px-4 rounded-2xl bg-[#12372A] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#0E2B21] transition-colors cursor-pointer shadow-xs"
      >
        <Pencil className="w-3.5 h-3.5" />
        {t(language, 'editAllProfile')}
      </button>

      {/* 1. Empresa y ubicación */}
      <SectionCard
        icon={<Building2 className="w-4 h-4 text-[#12372A]" />}
        title={t(language, 'secCompany')}
      >
        <InfoRow label="Empresa" value={profile.companyName} />
        <InfoRow label="Sector" value={profile.sector} />
        <InfoRow
          label="Ubicación"
          value={[profile.district, profile.province, 'Cusco']
            .filter((v) => v && v !== 'Sin dato')
            .join(', ')}
        />
        <InfoRow label="Comunidad" value={profile.community} />
        <InfoRow label="Actividad" value={profile.activityType} />
        <InfoRow label="Trabajadores" value={profile.workers} />
        <InfoRow label="WhatsApp" value={profile.phone} />
      </SectionCard>

      {/* 2. Producción y suelo / Operación */}
      <SectionCard
        icon={<Sprout className="w-4 h-4 text-[#12372A]" />}
        title={isAgri ? t(language, 'secProduction') : 'Operación y oferta'}
      >
        <InfoRow
          label={isAgri ? 'Cultivo principal' : 'Producto / servicio'}
          value={profile.cropType}
        />
        <InfoRow
          label={isAgri ? 'Área de cultivo' : 'Capacidad / local'}
          value={profile.cultivatedArea}
        />
        {isAgri && <InfoRow label="Tipo de suelo" value={profile.soilType} />}
        {isAgri && <InfoRow label="N° de plantas" value={profile.plantCount} />}
        <InfoRow
          label={isAgri ? 'Producción habitual' : 'Volumen habitual'}
          value={profile.typicalProduction}
        />
        <InfoRow label="Infraestructura" value={profile.infrastructure} />
        <InfoRow label="Temporada" value={profile.season} />
      </SectionCard>

      {/* 3. Acceso al agua */}
      <SectionCard
        icon={<Droplets className="w-4 h-4 text-sky-600" />}
        title={t(language, 'secWater')}
      >
        <InfoRow label="Fuente" value={profile.waterSource} />
        <InfoRow
          label={isAgri ? 'Sistema de riego' : 'Uso principal'}
          value={profile.irrigationSystem}
        />
        <InfoRow
          label={isAgri ? 'Frecuencia / turno' : 'Continuidad'}
          value={profile.waterSchedule}
        />
        <InfoRow label="Almacenamiento" value={profile.storage} />
        <InfoRow label="Disponibilidad" value={profile.waterAvailability} />
        <InfoRow label="Sensores" value={profile.sensors} />
      </SectionCard>

      {/* 4. Vulnerabilidades */}
      <SectionCard
        icon={<ShieldAlert className="w-4 h-4 text-amber-700" />}
        title={t(language, 'secVulnerabilities')}
      >
        {activeVulns.length === 0 ? (
          <p className="text-xs text-gray-500 py-1">{t(language, 'noVulnsYet')}</p>
        ) : (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeVulns.map(({ key, label }) => (
              <span
                key={key}
                className="px-2.5 py-1 rounded-full bg-[#E4F4EA] text-[#12372A] text-xs font-semibold"
              >
                {label}
              </span>
            ))}
          </div>
        )}
      </SectionCard>

      {/* 5. Información adicional */}
      <SectionCard
        icon={<ClipboardList className="w-4 h-4 text-[#12372A]" />}
        title={t(language, 'secAdditional')}
      >
        <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line pt-1">
          {profile.additionalNotes.trim() || t(language, 'noNotesYet')}
        </p>
      </SectionCard>
    </div>
  );
};

const SectionCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}> = ({ icon, title, children }) => (
  <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-2">
    <div className="flex items-center gap-2 pb-1 border-b border-gray-100">
      <span className="w-7 h-7 rounded-xl bg-[#F6F8F7] flex items-center justify-center shrink-0">
        {icon}
      </span>
      <h2 className="text-sm font-bold text-gray-900">{title}</h2>
    </div>
    <div className="divide-y divide-gray-100">{children}</div>
  </div>
);

const InfoRow: React.FC<{ label: string; value?: string }> = ({ label, value }) => {
  const clean = value?.trim();
  return (
    <div className="py-2 flex items-start justify-between gap-4 text-xs">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className="font-semibold text-gray-900 text-right">
        {clean || '—'}
      </span>
    </div>
  );
};
