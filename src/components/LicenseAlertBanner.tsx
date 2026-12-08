import React from 'react';
import { EstadoLicenca } from '../types';
import { AlertTriangle, Clock } from 'lucide-react';

interface Props {
  licenca: EstadoLicenca;
  onAbrirSimulador: () => void;
}

export const LicenseAlertBanner: React.FC<Props> = ({ licenca, onAbrirSimulador }) => {
  if (!licenca.alertaExibir && !licenca.bloqueado) return null;

  return (
    <div className={`px-4 py-2.5 text-sm font-medium text-white flex flex-wrap items-center justify-between gap-2 shadow-sm ${
      licenca.bloqueado ? 'bg-red-600' : 'bg-amber-600'
    }`}>
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 shrink-0 animate-bounce" />
        <span>
          {licenca.bloqueado ? (
            <strong>SISTEMA BLOQUEADO: A licença de uso expirou (0 dias restantes). Apenas Administradores podem renovar.</strong>
          ) : (
            <span>
              <strong>Atenção:</strong> A chave de licença de uso do SisMA vence em <strong>{licenca.diasRestantes} dia(s)</strong>.
            </span>
          )}
        </span>
      </div>
      <button
        onClick={onAbrirSimulador}
        className="px-3 py-1 bg-white/20 hover:bg-white/30 text-white rounded text-xs transition font-semibold flex items-center gap-1"
      >
        <Clock className="w-3.5 h-3.5" />
        Simular / Renovar Licença
      </button>
    </div>
  );
};
