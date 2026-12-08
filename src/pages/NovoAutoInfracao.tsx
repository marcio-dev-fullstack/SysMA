import React from 'react';
import { AlertTriangle, Camera } from 'lucide-react';

export const NovoAutoInfracao: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Lavratura de Auto de Infração</h1>
        <p className="text-slate-500 text-sm">Registro de autuação ambiental com foto georreferenciada.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Infrator (Pessoa / Empresa)</label>
          <input type="text" placeholder="Nome do autuado" className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Descrição da Infração</label>
          <textarea rows={3} placeholder="Descreva a irregularidade constatada..." className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Valor Estimado da Multa (R$)</label>
            <input type="number" placeholder="5000.00" className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Anexo Georreferenciado</label>
            <button className="w-full p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2">
              <Camera className="w-4 h-4" /> Capturar Foto GPS
            </button>
          </div>
        </div>

        <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl transition shadow">
          Emitir e Registrar Auto de Infração
        </button>
      </div>
    </div>
  );
};
