import React from 'react';
import {
  Briefcase,
  Compass,
  Scissors,
  ShoppingBag,
  Sprout,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import { SECTOR_DEMO_PROFILES } from '../data/defaults';

interface LoginSectorModalProps {
  open: boolean;
  hasSavedProfile: boolean;
  savedCompanyName: string;
  onClose: () => void;
  onContinueSaved: () => void;
  onSelectSectorDemo: (sector: string) => void;
  onStartRegisterSector: (sector: string) => void;
}

const SECTOR_CARDS = [
  {
    sector: 'Agropecuario',
    label: 'Agropecuario / Café / Fresas',
    sub: 'Cultivos, riego, plagas y clima',
    icon: <Sprout className="w-4 h-4 text-emerald-700" />,
    bg: 'bg-emerald-50',
  },
  {
    sector: 'Gastronomía / Restaurante',
    label: 'Gastronomía / Restaurante',
    sub: 'Cocina, agua, insumos y entregas',
    icon: <Utensils className="w-4 h-4 text-amber-600" />,
    bg: 'bg-amber-50',
  },
  {
    sector: 'Turismo y hospedaje',
    label: 'Turismo y hospedaje',
    sub: 'Alojamiento, tours y clima',
    icon: <Compass className="w-4 h-4 text-sky-600" />,
    bg: 'bg-sky-50',
  },
  {
    sector: 'Textil y artesanía',
    label: 'Textil y artesanía',
    sub: 'Teñido, secado y ferias',
    icon: <Scissors className="w-4 h-4 text-rose-600" />,
    bg: 'bg-rose-50',
  },
  {
    sector: 'Transporte y logística',
    label: 'Transporte y logística',
    sub: 'Rutas, lluvias y mantenimiento',
    icon: <Truck className="w-4 h-4 text-indigo-600" />,
    bg: 'bg-indigo-50',
  },
  {
    sector: 'Comercio / Bodega',
    label: 'Comercio / Bodega',
    sub: 'Perecibles, frío y abastecimiento',
    icon: <ShoppingBag className="w-4 h-4 text-teal-600" />,
    bg: 'bg-teal-50',
  },
];

export const LoginSectorModal: React.FC<LoginSectorModalProps> = ({
  open,
  hasSavedProfile,
  savedCompanyName,
  onClose,
  onContinueSaved,
  onSelectSectorDemo,
  onStartRegisterSector,
}) => {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
      <div className="w-full bg-white rounded-3xl p-4 space-y-3.5 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              ¿Cuál es tu rubro?
            </h2>
            <p className="text-xs text-gray-500">
              Activamos solo las herramientas y recomendaciones para tu negocio.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {hasSavedProfile && (
          <button
            type="button"
            onClick={onContinueSaved}
            className="w-full py-2.5 px-3 rounded-2xl bg-[#A3E635] text-[#0A261D] text-xs font-bold flex items-center justify-between hover:bg-[#bef264] cursor-pointer"
          >
            <span>Continuar con mi perfil ({savedCompanyName})</span>
            <span>→</span>
          </button>
        )}

        <div className="space-y-2">
          {SECTOR_CARDS.map((card) => {
            const hasDemo = Boolean(SECTOR_DEMO_PROFILES[card.sector]);
            return (
              <div
                key={card.sector}
                className="p-3 rounded-2xl border border-gray-200/90 bg-[#F8FAF9] flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center shrink-0`}
                  >
                    {card.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">
                      {card.label}
                    </p>
                    <p className="text-[11px] text-gray-500 truncate">{card.sub}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {hasDemo && (
                    <button
                      type="button"
                      onClick={() => onSelectSectorDemo(card.sector)}
                      className="px-2.5 py-1.5 rounded-xl bg-[#12372A] text-white text-[11px] font-semibold hover:bg-[#0E2B21] cursor-pointer"
                    >
                      Demo
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onStartRegisterSector(card.sector)}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 text-[11px] font-semibold hover:bg-gray-100 cursor-pointer"
                  >
                    Crear
                  </button>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => onStartRegisterSector('Servicios generales')}
            className="w-full p-3 rounded-2xl border border-dashed border-gray-300 bg-white flex items-center justify-center gap-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            <Briefcase className="w-4 h-4 text-[#12372A]" />
            Otro rubro o servicio personalizado
          </button>
        </div>
      </div>
    </div>
  );
};
