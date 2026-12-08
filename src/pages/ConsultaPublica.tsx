import React from 'react';
import { Search } from 'lucide-react';

export const ConsultaPublica: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Portal de Transparência e Consulta Pública</h1>
        <p className="text-slate-500 text-sm">Valide a autenticidade de licenças ambientais emitidas pelo município.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Digite o CNPJ ou Número do Processo..."
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
          />
        </div>
        <button className="w-full py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">
          Validar Licença
        </button>
      </div>
    </div>
  );
};
