import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export const Denuncias: React.FC = () => {
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portal do Cidadão - Denúncia Ecológica</h1>
        <p className="text-slate-500 text-sm">Registre denúncias ambientais anônimas para fiscalização municipal.</p>
      </div>

      {enviado ? (
        <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-bold text-emerald-900">Denúncia Registrada com Sucesso!</h3>
          <p className="text-xs text-emerald-700 font-mono font-bold">Protocolo: DEN-2026-9941</p>
          <button onClick={() => setEnviado(false)} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl">
            Nova Denúncia
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Tipo de Infração</label>
            <select className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm">
              <option>Descarte Irregular de Resíduos</option>
              <option>Desmatamento não Autorizado</option>
              <option>Poluição Sonora / Atmosférica</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Bairro / Endereço</label>
            <input type="text" placeholder="Local da ocorrência" className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Relato Detalhado</label>
            <textarea rows={4} placeholder="Forneça detalhes para auxiliar os fiscais..." className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
          </div>

          <button
            onClick={() => setEnviado(true)}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Enviar Denúncia Anônima
          </button>
        </div>
      )}
    </div>
  );
};
