import React from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Droplets,
  MessageSquare,
  Sprout,
  TrendingUp,
  UserCog,
} from 'lucide-react';
import type { MypeProfile, ScreenId } from '../types';

interface MoreScreenProps {
  profile: MypeProfile;
  onNavigate: (screen: ScreenId) => void;
}

const MENU_ITEMS: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
  { id: 'production', label: 'Mi producción', icon: <Sprout className="w-4 h-4 text-[#12372A]" /> },
  { id: 'simulator', label: 'Simulador hídrico', icon: <Droplets className="w-4 h-4 text-[#12372A]" /> },
  { id: 'business', label: 'Gestión empresarial', icon: <BarChart3 className="w-4 h-4 text-[#12372A]" /> },
  { id: 'training', label: 'Capacitaciones', icon: <BookOpen className="w-4 h-4 text-[#12372A]" /> },
  { id: 'market', label: 'Inteligencia de mercado', icon: <TrendingUp className="w-4 h-4 text-[#12372A]" /> },
  { id: 'whatsapp', label: 'Configuración y WhatsApp', icon: <MessageSquare className="w-4 h-4 text-[#12372A]" /> },
];

export const MoreScreen: React.FC<MoreScreenProps> = ({ profile, onNavigate }) => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Más</h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Accesos adicionales de tu espacio MYPE · {profile.companyName || 'Productor'}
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
              {item.label}
            </span>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onNavigate('register')}
        className="w-full py-3 px-4 rounded-2xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer"
      >
        <UserCog className="w-4 h-4" />
        Editar perfil de mi empresa, cultivo o suelo
      </button>
    </div>
  );
};
