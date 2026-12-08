import React from 'react';
import { PerfilUsuario, EstadoLicenca } from '../types';
import { Shield, Lock, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

interface Props {
  onLogin: (perfil: PerfilUsuario) => void;
  licenca: EstadoLicenca;
  onAbrirSimulador: () => void;
}

export const Login: React.FC<Props> = ({ onLogin, licenca, onAbrirSimulador }) => {
  const perfis: { id: PerfilUsuario; titulo: string; desc: string; icone: string }[] = [
    { id: 'ADM', titulo: 'Administrador (ADM)', desc: 'Acesso irrestrito a configurações, renovação de licença e auditoria.', icone: '🛡️' },
    { id: 'ANALISTA', titulo: 'Analista Ambiental', desc: 'Análise técnica de processos, vistorias e emissão de pareceres.', icone: '📄' },
    { id: 'FISCAL', titulo: 'Fiscal Ambiental', desc: 'Emissão de ordens de serviço e lavratura de autos de infração.', icone: '🔍' },
    { id: 'CIDADAO', titulo: 'Portal do Cidadão', desc: 'Consulta pública de licenças e registro de denúncias anônimas.', icone: '🌐' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-4xl mx-auto w-full my-auto py-8">
        
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center font-black text-3xl text-white mx-auto shadow-xl mb-4">
            S
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">SisMA - Sistema de Meio Ambiente</h1>
          <p className="text-slate-400 text-sm mt-1">Plataforma Digital Municipal de Licenciamento & Fiscalização Ambiental</p>
        </div>

        {/* Alerta de Bloqueio se 0 dias */}
        {licenca.bloqueado && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 mb-6 text-red-300 text-sm flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-red-200 block">ACESSO TEMPORARIAMENTE RESTRITO (0 DIAS RESTANTES)</strong>
              Conforme as regras de segurança do SisMA, o acesso para Analistas e Fiscais está suspenso. Apenas o perfil Administrador (ADM) possui autorização para entrar e efetuar a renovação da chave de uso.
            </div>
          </div>
        )}

        {/* Grade de Perfis */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {perfis.map((p) => {
            const desabilitado = licenca.bloqueado && p.id !== 'ADM' && p.id !== 'CIDADAO';

            return (
              <button
                key={p.id}
                disabled={desabilitado}
                onClick={() => onLogin(p.id)}
                className={`p-5 rounded-2xl text-left border transition relative flex flex-col justify-between ${
                  desabilitado
                    ? 'bg-slate-800/40 border-slate-800 opacity-50 cursor-not-allowed'
                    : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/80 hover:border-emerald-500/50 cursor-pointer shadow-lg hover:shadow-emerald-950/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{p.icone}</span>
                    {desabilitado ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-red-400 bg-red-950/60 px-2.5 py-1 rounded-md border border-red-800/50">
                        <Lock className="w-3 h-3" /> Bloqueado (0d)
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900">
                        Acessar →
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">{p.titulo}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Rodapé da Licença na Tela de Login */}
        <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${licenca.bloqueado ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Validade da Licença de Uso:</div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>Chave: {licenca.chave}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-extrabold ${
                  licenca.bloqueado ? 'bg-red-900 text-red-200' : 'bg-emerald-900 text-emerald-200'
                }`}>
                  {licenca.diasRestantes} DIAS RESTANTES
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onAbrirSimulador}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition shadow-sm"
          >
            Abrir Simulador de Licença
          </button>
        </div>

      </div>

      <div className="text-center text-xs text-slate-500 py-2">
        SisMA v3.0.0 Oficial • Desenvolvido por Zentix Engenharia & Tecnologia © 2026
      </div>
    </div>
  );
};
