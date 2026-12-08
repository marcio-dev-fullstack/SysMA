import React from 'react';
import { FileText, CheckCircle, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const kpis = [
    { label: 'Licenças Concedidas', val: '1,248', change: '+12% este mês', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Processos em Análise', val: '84', change: '15 urgentes', icon: FileText, color: 'text-blue-600 bg-blue-50' },
    { label: 'Vistorias Agendadas', val: '32', change: 'Próximos 7 dias', icon: MapPin, color: 'text-amber-600 bg-amber-50' },
    { label: 'Autos de Infração', val: '14', change: 'Multas em tramitação', icon: AlertTriangle, color: 'text-red-600 bg-red-50' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Painel Geral de Gestão Ambiental</h1>
        <p className="text-slate-500 text-sm">Indicadores municipais em tempo real e monitoramento espacial.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => {
          const Icon = k.icon;
          return (
            <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-medium text-slate-500 block mb-1">{k.label}</span>
                <span className="text-2xl font-black text-slate-900 block">{k.val}</span>
                <span className="text-[11px] font-semibold text-slate-400 mt-1 block">{k.change}</span>
              </div>
              <div className={`p-3 rounded-xl ${k.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Painel de Geoprocessamento WebGIS Simulativo */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          Mapa de Sobreposição de Zoneamento Ambiental (WebGIS PostGIS)
        </h3>
        <div className="h-64 bg-slate-100 rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
          <MapPin className="w-10 h-10 text-emerald-500 mb-2 animate-bounce" />
          <span className="text-sm font-semibold text-slate-700">Camadas de APP e Unidades de Conservação Carregadas</span>
          <span className="text-xs text-slate-500 max-w-md mt-1">
            Motor de consulta geográfica conectado com extensões PostGIS ativas no banco de dados Supabase.
          </span>
        </div>
      </div>
    </div>
  );
};
