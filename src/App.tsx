import React, { useState } from 'react';
import { PerfilUsuario, EstadoLicenca } from './types';
import { getEstadoLicenca, podeAcessarPerfil } from './services/licencaService';
import { Navbar } from './components/Navbar';
import { LicenseAlertBanner } from './components/LicenseAlertBanner';
import { SimuladorLicenca } from './components/SimuladorLicenca';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Licenciamento } from './pages/Licenciamento';
import { NovaLicencaWizard } from './pages/NovaLicencaWizard';
import { DetalheProcesso } from './pages/DetalheProcesso';
import { Fiscalizacao } from './pages/Fiscalizacao';
import { NovoAutoInfracao } from './pages/NovoAutoInfracao';
import { Denuncias } from './pages/Denuncias';
import { ZoneamentoGIS } from './pages/ZoneamentoGIS';
import { GestaoUsuarios } from './pages/GestaoUsuarios';
import { EnquadramentoAtividades } from './pages/EnquadramentoAtividades';
import { ConsultaPublica } from './pages/ConsultaPublica';
import { Auditoria } from './pages/Auditoria';

export const App: React.FC = () => {
  const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
  const [licenca, setLicenca] = useState<EstadoLicenca>(getEstadoLicenca());
  const [simuladorAberto, setSimuladorAberto] = useState(false);
  const [pagina, setPagina] = useState('dashboard');
  const [processoSelecionado, setProcessoSelecionado] = useState<string>('PROC-2026-001');

  const handleLogin = (novoPerfil: PerfilUsuario) => {
    if (!podeAcessarPerfil(novoPerfil, licenca)) {
      alert("Acesso negado: A licença do sistema está expirada. Apenas Administradores podem entrar.");
      return;
    }
    setPerfil(novoPerfil);
    setPagina('dashboard');
  };

  const handleUpdateLicenca = (nova: EstadoLicenca) => {
    setLicenca(nova);
    if (perfil && !podeAcessarPerfil(perfil, nova)) {
      setPerfil(null);
    }
  };

  if (!perfil) {
    return (
      <>
        <Login
          onLogin={handleLogin}
          licenca={licenca}
          onAbrirSimulador={() => setSimuladorAberto(true)}
        />
        <SimuladorLicenca
          isOpen={simuladorAberto}
          onClose={() => setSimuladorAberto(false)}
          licenca={licenca}
          onUpdateLicenca={handleUpdateLicenca}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar
        perfilAtual={perfil}
        licenca={licenca}
        onTrocarPerfil={() => setPerfil(null)}
        onAbrirSimulador={() => setSimuladorAberto(true)}
        paginaAtual={pagina}
        onNavegar={setPagina}
      />

      <LicenseAlertBanner
        licenca={licenca}
        onAbrirSimulador={() => setSimuladorAberto(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {pagina === 'dashboard' && <Dashboard />}
        {pagina === 'licenciamento' && (
          <Licenciamento
            onNovoProcesso={() => setPagina('nova_licenca')}
            onVerDetalhe={(id) => {
              setProcessoSelecionado(id);
              setPagina('detalhe_processo');
            }}
          />
        )}
        {pagina === 'nova_licenca' && (
          <NovaLicencaWizard
            onVoltar={() => setPagina('licenciamento')}
            onConcluir={() => setPagina('licenciamento')}
          />
        )}
        {pagina === 'detalhe_processo' && (
          <DetalheProcesso
            idProcesso={processoSelecionado}
            onVoltar={() => setPagina('licenciamento')}
          />
        )}
        {pagina === 'fiscalizacao' && <Fiscalizacao />}
        {pagina === 'novo_auto' && <NovoAutoInfracao />}
        {pagina === 'denuncias' && <Denuncias />}
        {pagina === 'zoneamento' && <ZoneamentoGIS />}
        {pagina === 'usuarios' && <GestaoUsuarios />}
        {pagina === 'taxas' && <EnquadramentoAtividades />}
        {pagina === 'consulta' && <ConsultaPublica />}
        {pagina === 'auditoria' && <Auditoria />}
      </main>

      <SimuladorLicenca
        isOpen={simuladorAberto}
        onClose={() => setSimuladorAberto(false)}
        licenca={licenca}
        onUpdateLicenca={handleUpdateLicenca}
      />
    </div>
  );
};

export default App;
