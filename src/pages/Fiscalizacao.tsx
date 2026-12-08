import React from 'react';
import { Shield, MapPin, Calendar } from 'lucide-react';

export const Fiscalizacao: React.FC = () => {
  const vistorias = [
    { id: 'OS-2026-88', local: 'Distrito Industrial Quadra 4', motivo: 'Denúncia de Esgoto Clandestino', data: '10/12/2026', fiscal: 'Fiscal Samara Oliveira' },
    { id: 'OS-2026-89', local: 'Rio Meia Ponte - Trecho Sul', motivo: 'Monitoramento de Descarte', data: '12/12/2026', fiscal: 'Fiscal Márcio Rodrigues' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Fiscalização de Campo</h1>
        <p className="text-slate-500 text-sm">Ordens de serviço e acompanhamento de vistorias técnicas.</p>
      </div>

      <div className="grid gap-4">
        {vistorias.map((v) => (
          <div key={v.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
            <div className="space-y-1">
              <span className="font-mono text-xs font-bold text-emerald-600">{v.id}</span>
              <h3 className="font-bold text-slate-800 text-base">{v.motivo}</h3>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {v.local}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {v.data}</span>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
              {v.fiscal}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
