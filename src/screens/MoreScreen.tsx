import React from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bug,
  Building2,
  Droplets,
  LogOut,
  MessageSquare,
  Sprout,
  TrendingUp,
} from 'lucide-react';
import { isAgriSector } from '../data/defaults';
import { t, type TranslationKey } from '../i18n/translations';
import type { Language, MypeProfile, ScreenId } from '../types';

interface MoreScreenProps {
  profile: MypeProfile;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

const MENU_ITEMS: {
  id: ScreenId;
  labelKey: TranslationKey;
  icon: React.ReactNode;
  badgeBg: string;
}[] = [
  {
    id: 'profile',
    labelKey: 'menuProfile',
    icon: <Building2 className="w-4 h-4 text-emerald-700" />,
    badgeBg: 'bg-emerald-50',
  },
  {
    id: 'pests',
    labelKey: 'menuPests',
    icon: <Bug className="w-4 h-4 text-rose-600" />,
    badgeBg: 'bg-rose-50',
  },
  {
    id: 'production',
    labelKey: 'menuProduction',
    icon: <Sprout className="w-4 h-4 text-lime-700" />,
    badgeBg: 'bg-lime-50',
  },
  {
    id: 'simulator',
    labelKey: 'menuSimulator',
    icon: <Droplets className="w-4 h-4 text-sky-600" />,
    badgeBg: 'bg-sky-50',
  },
  {
    id: 'business',
    labelKey: 'menuBusiness',
    icon: <BarChart3 className="w-4 h-4 text-indigo-600" />,
    badgeBg: 'bg-indigo-50',
  },
  {
    id: 'training',
    labelKey: 'menuTraining',
    icon: <BookOpen className="w-4 h-4 text-amber-600" />,
    badgeBg: 'bg-amber-50',
  },
  {
    id: 'market',
    labelKey: 'menuMarket',
    icon: <TrendingUp className="w-4 h-4 text-teal-600" />,
    badgeBg: 'bg-teal-50',
  },
  {
    id: 'whatsapp',
    labelKey: 'menuWhatsapp',
    icon: <MessageSquare className="w-4 h-4 text-green-600" />,
    badgeBg: 'bg-green-50',
  },
];

export const MoreScreen: React.FC<MoreScreenProps> = ({
  profile,
  language,
  onNavigate,
}) => {
  const isAgri = isAgriSector(profile.sector);
  const visibleItems = MENU_ITEMS.filter(
    (item) => isAgri || (item.id !== 'pests' && item.id !== 'production')
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {t(language, 'moreTitle')}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {t(language, 'moreSub')} · {profile.companyName || 'Productor'}
        </p>
      </div>

      <div className="space-y-2.5">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="w-full bg-white rounded-2xl p-3.5 border border-gray-200/80 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3 text-sm font-semibold text-gray-900">
              <span
                className={`w-8 h-8 rounded-xl ${item.badgeBg} flex items-center justify-center shrink-0`}
              >
                {item.icon}
              </span>
              {t(language, item.labelKey)}
            </span>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onNavigate('landing')}
        className="w-full py-3 px-4 rounded-2xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer"
      >
        <LogOut className="w-4 h-4 text-gray-500" />
        {language === 'qu'
          ? 'Qallariyman kutiy / Rubro tikray'
          : 'Volver a inicio de sesión / Cambiar rubro'}
      </button>
    </div>
  );
};
