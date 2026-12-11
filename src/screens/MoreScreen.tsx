import React from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  Droplets,
  MessageSquare,
  Sprout,
  TrendingUp,
} from 'lucide-react';
import { t, type TranslationKey } from '../i18n/translations';
import type { Language, MypeProfile, ScreenId } from '../types';

interface MoreScreenProps {
  profile: MypeProfile;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

const MENU_ITEMS: { id: ScreenId; labelKey: TranslationKey; icon: React.ReactNode }[] = [
  { id: 'profile', labelKey: 'menuProfile', icon: <Building2 className="w-4 h-4 text-[#12372A]" /> },
  { id: 'production', labelKey: 'menuProduction', icon: <Sprout className="w-4 h-4 text-[#12372A]" /> },
  { id: 'simulator', labelKey: 'menuSimulator', icon: <Droplets className="w-4 h-4 text-[#12372A]" /> },
  { id: 'business', labelKey: 'menuBusiness', icon: <BarChart3 className="w-4 h-4 text-[#12372A]" /> },
  { id: 'training', labelKey: 'menuTraining', icon: <BookOpen className="w-4 h-4 text-[#12372A]" /> },
  { id: 'market', labelKey: 'menuMarket', icon: <TrendingUp className="w-4 h-4 text-[#12372A]" /> },
  { id: 'whatsapp', labelKey: 'menuWhatsapp', icon: <MessageSquare className="w-4 h-4 text-[#12372A]" /> },
];

export const MoreScreen: React.FC<MoreScreenProps> = ({
  profile,
  language,
  onNavigate,
}) => {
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
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="w-full bg-white rounded-2xl p-4 border border-gray-200/80 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3 text-sm font-semibold text-gray-900">
              {item.icon}
              {t(language, item.labelKey)}
            </span>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
};
