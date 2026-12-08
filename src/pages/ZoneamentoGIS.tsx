import React from 'react';
import { Layers, Map } from 'lucide-react';

export const ZoneamentoGIS: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">WebGIS e Zoneamento PostGIS</h1>
        <p className="text-slate-500 text-sm">Consultas geospaciais de Áreas de Preservação Permanente (APP) e Unidades de Conservação.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 font-bold">
          <Layers className="w-5 h-5" />
          <span>Camadas Geográficas Ativas (EPSG:4326 / SIRGAS 2000)</span>
        </div>
        <div className="h-80 bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 font-mono text-sm border border-slate-800">
          [Renderizador WebGIS PostGIS - Polígonos e Zoneamento Urbano]
        </div>
      </div>
    </div>
  );
};
