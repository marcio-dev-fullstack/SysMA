import React from 'react';

export const EnquadramentoAtividades: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tabela de Taxas e Enquadramento Ambiental</h1>
        <p className="text-slate-500 text-sm">Matriz de cálculo por Potencial Poluidor Degradador (PMP) e Porte.</p>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-slate-200 text-sm text-slate-600">
        Tabela oficial de enquadramento parametrizada de acordo com a Legislação Ambiental Municipal.
      </div>
    </div>
  );
};
