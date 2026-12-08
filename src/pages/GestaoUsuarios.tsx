import React from 'react';
import { Users, Phone } from 'lucide-react';

export const GestaoUsuarios: React.FC = () => {
  const usuarios = [
    { nome: 'Márcio Rodrigues de Oliveira', perfil: 'ADM', email: 'marcio@sisma.gov.br', whatsapp: '(62) 99646-6033' },
    { nome: 'Samara Oliveira', perfil: 'FISCAL', email: 'samara@sisma.gov.br', whatsapp: '(62) 98888-7777' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Gestão de Servidores & Permissões RBAC</h1>
        <p className="text-slate-500 text-sm">Cadastro de servidores e telefones para alertas de WhatsApp.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase">
              <th className="p-4">Nome</th>
              <th className="p-4">Perfil</th>
              <th className="p-4">E-mail</th>
              <th className="p-4">WhatsApp Alerta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {usuarios.map((u, i) => (
              <tr key={i}>
                <td className="p-4 font-bold text-slate-800">{u.nome}</td>
                <td className="p-4"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded">{u.perfil}</span></td>
                <td className="p-4 text-slate-600">{u.email}</td>
                <td className="p-4 font-mono text-xs text-slate-600">{u.whatsapp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
