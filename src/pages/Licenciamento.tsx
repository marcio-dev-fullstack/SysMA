import React, { useState } from 'react';
import { Search, Filter, Plus, FileCheck } from 'lucide-react';

interface Props {
  onNovoProcesso: () => void;
  onVerDetalhe: (id: string) => void;
}

export const Licenciamento: React.FC<Props> = ({ onNovoProcesso, onVerDetalhe }) => {
  const [busca, setBusca] = useState('');

  const processos = [
    { id: 'PROC-2026-001', requerente: 'Loteamento Vale Verde LTDA', atividade: 'Loteamento Urbano', porte: 'Grande', status: 'EM_ANALISE', data: '02/12/2026' },
    { id: 'PROC-2026-002', requerente: 'Posto de Combustível Equador', atividade: 'Posto de Gasolina', porte: 'Médio', status: 'APROVADO', data: '28/11/2026' },
    { id: 'PROC-2026-003', requerente: 'Indústria Metalúrgica Silva', atividade: 'Metalurgia', porte: 'Grande', status: 'INDEFERIDO', data: '15/11/2026' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Processos de Licenciamento</h1>
          <p className="text-slate-500 text-sm">Gerenciamento e emissão de licenças ambientais municipais.</p>
        </div>
        <button
          onClick={onNovoProcesso}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Nova Licença (Wizard)
        </button>
      </div>

      {/* Busca e Filtros */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap gap-4">
        <div className="flex-1 min-w-[240px] relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Buscar por requerente, número ou CNPJ..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Tabela de Processos */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider border-b border-slate-200">
              <th className="p-4">Nº Processo</th>
              <th className="p-4">Requerente</th>
              <th className="p-4">Atividade</th>
              <th className="p-4">Porte</th>
              <th className="p-4">Status</th>
              <th className="p-4">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {processos.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/80 transition">
                <td className="p-4 font-mono font-bold text-slate-900">{p.id}</td>
                <td className="p-4 font-medium">{p.requerente}</td>
                <td className="p-4">{p.atividade}</td>
                <td className="p-4">{p.porte}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                    p.status === 'APROVADO' ? 'bg-emerald-100 text-emerald-800' :
                    p.status === 'EM_ANALISE' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => onVerDetalhe(p.id)}
                    className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 hover:underline flex items-center gap-1"
                  >
                    <FileCheck className="w-3.5 h-3.5" /> Detalhes
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
