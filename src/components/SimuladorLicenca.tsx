import React from 'react';
import { EstadoLicenca } from '../types';
import { simularDiasLicenca, renovarLicenca } from '../services/licencaService';
import { ShieldAlert, RefreshCw, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  licenca: EstadoLicenca;
  onUpdateLicenca: (nova: EstadoLicenca) => void;
}

export const SimuladorLicenca: React.FC<Props> = ({ isOpen, onClose, licenca, onUpdateLicenca }) => {
  if (!isOpen) return null;

  const handleSimular = (dias: number) => {
    const nova = simularDiasLicenca(dias);
    onUpdateLicenca(nova);
  };

  const handleRenovar = () => {
    const nova = renovarLicenca();
    onUpdateLicenca(nova);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <ShieldAlert className="w-6 h-6" />
            <h3 className="text-lg font-bold">Simulador Interativo de Licença SisMA</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600 mb-4">
          Altere os dias restantes para testar os comportamentos de aviso prévio (<= 5 dias), notificações de WhatsApp e regra de bloqueio de acesso (0 dias).
        </p>

        <div className="bg-slate-50 p-4 rounded-xl mb-6 border border-slate-200 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Status Atual:</span>
            <span className="font-bold text-slate-800">{licenca.status}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Dias Restantes:</span>
            <span className={`font-extrabold text-base ${licenca.diasRestantes <= 5 ? 'text-red-600' : 'text-emerald-600'}`}>
              {licenca.diasRestantes} Dias
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Bloqueio Ativo:</span>
            <span className="font-semibold text-slate-700">{licenca.bloqueado ? 'SIM (Apenas ADM)' : 'NÃO (Acesso Normal)'}</span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Cenários de Teste Instantâneo:</span>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => handleSimular(90)} className="py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium border border-emerald-200">
              90 Dias (Normal)
            </button>
            <button onClick={() => handleSimular(15)} className="py-2 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium border border-blue-200">
              15 Dias
            </button>
            <button onClick={() => handleSimular(5)} className="py-2 px-3 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-xs font-medium border border-amber-200">
              5 Dias (Alerta)
            </button>
            <button onClick={() => handleSimular(1)} className="py-2 px-3 bg-orange-50 hover:bg-orange-100 text-orange-800 rounded-lg text-xs font-medium border border-orange-200">
              1 Dia
            </button>
            <button onClick={() => handleSimular(0)} className="py-2 px-3 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-xs font-medium border border-red-200 col-span-2">
              0 Dias (Bloqueado)
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
          <button
            onClick={handleRenovar}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-sm transition"
          >
            <RefreshCw className="w-4 h-4" />
            Renovar por +90 Dias
          </button>
          <button onClick={onClose} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium">
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
