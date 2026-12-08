import React from 'react';
import { PerfilUsuario, EstadoLicenca } from '../types';
import { Shield, Clock, LogOut, UserCheck } from 'lucide-react';

interface Props {
  perfilAtual: PerfilUsuario;
  licenca: EstadoLicenca;
  onTrocarPerfil: () => void;
  onAbrirSimulador: () => void;
  paginaAtual: string;
  onNavegar: (pagina: string) => void;
}

export const Navbar: React.FC<Props> = ({
  perfilAtual,
  licenca,
  onTrocarPerfil,
  onAbrirSimulador,
  paginaAtual,
  onNavegar
}) => {
  const modulos = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'licenciamento', label: 'Licenciamento' },
    { id: 'fiscalizacao', label: 'Fiscalização' },
    { id: 'zoneamento', label: 'WebGIS' },
    { id: 'denuncias', label: 'Denúncias' },
    { id: 'usuarios', label: 'Servidores' },
    { id: 'taxas', label: 'Taxas' },
    { id: 'consulta', label: 'Consulta Pública' },
    { id: 'auditoria', label: 'Auditoria' },
  ];

  return (
    <header className="bg-emerald-950 text-white border-b border-emerald-900 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo e Nome */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavegar('dashboard')}>
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-inner">
              S
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white block leading-none">SisMA</span>
              <span className="text-[10px] text-emerald-400 font-medium tracking-wide">SISTEMA DE MEIO AMBIENTE</span>
            </div>
          </div>

          {/* Navegação de Módulos */}
          <nav className="hidden lg:flex items-center space-x-1">
            {modulos.map((m) => (
              <button
                key={m.id}
                onClick={() => onNavegar(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  paginaAtual === m.id
                    ? 'bg-emerald-800 text-white font-bold'
                    : 'text-emerald-200 hover:bg-emerald-900/60 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </nav>

          {/* Info de Usuário e Contador de Licença */}
          <div className="flex items-center gap-3">
            
            {/* Relógio de Contagem Regressiva */}
            <button
              onClick={onAbrirSimulador}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
                licenca.bloqueado
                  ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse'
                  : licenca.diasRestantes <= 5
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-emerald-900/80 text-emerald-300 border-emerald-800 hover:bg-emerald-800'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{licenca.diasRestantes}d válidos</span>
            </button>

            {/* Perfil Atual */}
            <div className="flex items-center gap-2 bg-emerald-900/40 px-3 py-1.5 rounded-lg border border-emerald-800/60">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white uppercase">{perfilAtual}</span>
            </div>

            {/* Botão Sair */}
            <button
              onClick={onTrocarPerfil}
              title="Trocar Perfil / Sair"
              className="p-2 text-emerald-400 hover:text-white hover:bg-emerald-900/80 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
