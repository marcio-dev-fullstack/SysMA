import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const Auditoria: React.FC = () => {
  const registros = [
    { data: '08/12/2026 15:30', usuario: 'Márcio ADM', acao: 'RENOVACAO_LICENCA', modulo: 'Licença Sistema', ip: '192.168.1.10' },
    { data: '08/12/2026 14:15', usuario: 'Samara Fiscal', acao: 'EMISSAO_AUTO_INFRACAO', modulo: 'Fiscalização', ip: '192.168.1.15' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Trilha Imutável de Auditoria</h1>
        <p className="text-slate-500 text-sm">Registros de segurança e auditoria de ações no SisMA.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase">
              <th className="p-4">Data/Hora</th>
              <th className="p-4">Usuário</th>
              <th className="p-4">Ação</th>
              <th className="p-4">Módulo</th>
              <th className="p-4">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-xs">
            {registros.map((r, i) => (
              <tr key={i}>
                <td className="p-4 text-slate-500">{r.data}</td>
                <td className="p-4 font-bold text-slate-800">{r.usuario}</td>
                <td className="p-4 text-emerald-700">{r.acao}</td>
                <td className="p-4 text-slate-600">{r.modulo}</td>
                <td className="p-4 text-slate-400">{r.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
