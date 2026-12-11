import React, { useState } from 'react';
import { t } from '../i18n/translations';
import type { Language } from '../types';
import type { FinanceData } from '../utils/storage';

interface BusinessScreenProps {
  finance: FinanceData;
  language: Language;
  onUpdateFinance: (data: FinanceData) => void;
}

export const BusinessScreen: React.FC<BusinessScreenProps> = ({
  finance,
  language,
  onUpdateFinance,
}) => {
  const [editing, setEditing] = useState(false);

  const totalCosts = finance.productionCosts + finance.operatingExpenses;
  const netResult = finance.salesIncome - totalCosts;

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            {t(language, 'bizTitle')}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">{t(language, 'bizSub')}</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing((e) => !e)}
          className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-[11px] font-semibold text-gray-700 cursor-pointer"
        >
          {editing ? t(language, 'doneEditing') : t(language, 'editAmounts')}
        </button>
      </div>

      <div className="space-y-2.5">
        <SummaryCard
          label={t(language, 'income')}
          value={`S/ ${finance.salesIncome.toLocaleString('es-PE')}`}
          sub={t(language, 'incomeSub')}
        />
        <SummaryCard
          label={t(language, 'costs')}
          value={`S/ ${totalCosts.toLocaleString('es-PE')}`}
          sub={t(language, 'costsSub')}
        />
        <SummaryCard
          label={t(language, 'result')}
          value={`S/ ${netResult.toLocaleString('es-PE')}`}
          sub={t(language, 'resultSub')}
          highlight={netResult >= 0}
        />
      </div>

      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 space-y-2.5">
        <h2 className="text-sm font-bold text-gray-900">{t(language, 'pnl')}</h2>

        {editing ? (
          <div className="space-y-2.5 text-xs">
            <EditAmountRow
              label={`${t(language, 'salesIncome')} (S/)`}
              value={finance.salesIncome}
              onChange={(v) => onUpdateFinance({ ...finance, salesIncome: v })}
            />
            <EditAmountRow
              label={`${t(language, 'prodCosts')} (S/)`}
              value={finance.productionCosts}
              onChange={(v) => onUpdateFinance({ ...finance, productionCosts: v })}
            />
            <EditAmountRow
              label={`${t(language, 'includesInputs')} (S/)`}
              value={finance.inputsCosts}
              onChange={(v) => onUpdateFinance({ ...finance, inputsCosts: v })}
            />
            <EditAmountRow
              label={`${t(language, 'opExpenses')} (S/)`}
              value={finance.operatingExpenses}
              onChange={(v) => onUpdateFinance({ ...finance, operatingExpenses: v })}
            />
          </div>
        ) : (
          <div className="divide-y divide-gray-100 text-xs">
            <AmountRow label={t(language, 'salesIncome')} amount={finance.salesIncome} />
            <AmountRow label={t(language, 'prodCosts')} amount={finance.productionCosts} />
            <AmountRow
              label={t(language, 'includesInputs')}
              amount={finance.inputsCosts}
              muted
            />
            <AmountRow
              label={t(language, 'opExpenses')}
              amount={finance.operatingExpenses}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const SummaryCard: React.FC<{
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}> = ({ label, value, sub, highlight }) => (
  <div className="bg-white rounded-2xl p-4 border border-gray-200/80 space-y-0.5">
    <p className="text-[11px] text-gray-500">{label}</p>
    <p
      className={`text-2xl font-bold ${
        highlight === undefined
          ? 'text-gray-900'
          : highlight
            ? 'text-[#12372A]'
            : 'text-red-700'
      }`}
    >
      {value}
    </p>
    <p className="text-[11px] text-gray-500">{sub}</p>
  </div>
);

const AmountRow: React.FC<{ label: string; amount: number; muted?: boolean }> = ({
  label,
  amount,
  muted,
}) => (
  <div className="py-2.5 flex items-center justify-between">
    <span className={muted ? 'text-gray-400 pl-2' : 'text-gray-700'}>{label}</span>
    <span className={`font-semibold ${muted ? 'text-gray-500' : 'text-gray-900'}`}>
      S/ {amount.toLocaleString('es-PE')}
    </span>
  </div>
);

const EditAmountRow: React.FC<{
  label: string;
  value: number;
  onChange: (val: number) => void;
}> = ({ label, value, onChange }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-gray-700">{label}</span>
    <input
      type="number"
      min={0}
      value={value}
      onChange={(e) => onChange(Number(e.target.value) || 0)}
      className="w-28 px-2.5 py-1.5 rounded-xl border border-gray-200 bg-gray-50 text-right font-semibold text-gray-900"
    />
  </div>
);
