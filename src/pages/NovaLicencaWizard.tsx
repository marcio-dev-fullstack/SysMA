import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface Props {
  onVoltar: () => void;
  onConcluir: () => void;
}

export const NovaLicencaWizard: React.FC<Props> = ({ onVoltar, onConcluir }) => {
  const [etapa, setEtapa] = useState(1);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onVoltar} className="p-2 hover:bg-slate-200 rounded-lg text-slate-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Wizard de Nova Licença Ambiental</h1>
          <p className="text-slate-500 text-sm">Etapa {etapa} de 4: Cadastre as informações requeridas.</p>
        </div>
      </div>

      {/* Barra de Progresso */}
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${
              i <= etapa ? 'bg-emerald-600' : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Conteúdo da Etapa */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        {etapa === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">1. Dados do Requerente</h3>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Nome / Razão Social</label>
              <input type="text" placeholder="Ex: Cooperativa Agrícola Central" className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">CNPJ / CPF</label>
              <input type="text" placeholder="00.000.000/0001-00" className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
            </div>
          </div>
        )}

        {etapa === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">2. Localização Georreferenciada (WebGIS)</h3>
            <p className="text-xs text-slate-500">Informe as coordenadas da propriedade para validação com PostGIS.</p>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Latitude (-16.68)" className="p-2.5 bg-slate-50 border rounded-xl text-sm" />
              <input type="text" placeholder="Longitude (-49.25)" className="p-2.5 bg-slate-50 border rounded-xl text-sm" />
            </div>
          </div>
        )}

        {etapa === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">3. Atividade e Porte</h3>
            <select className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm">
              <option>Loteamento Urbano</option>
              <option>Posto de Gasolina</option>
              <option>Indústria Química</option>
            </select>
          </div>
        )}

        {etapa === 4 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">4. Upload de Documentos PDF</h3>
            <div className="p-8 border-2 border-dashed border-slate-300 rounded-xl text-center text-slate-400">
              Arraste os arquivos PDF da solicitação aqui.
            </div>
          </div>
        )}

        {/* Botões do Wizard */}
        <div className="pt-4 flex justify-between">
          <button
            disabled={etapa === 1}
            onClick={() => setEtapa((e) => e - 1)}
            className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-semibold rounded-xl disabled:opacity-40"
          >
            Anterior
          </button>

          {etapa < 4 ? (
            <button
              onClick={() => setEtapa((e) => e + 1)}
              className="flex items-center gap-1 px-4 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-xl"
            >
              Próximo <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onConcluir}
              className="flex items-center gap-1 px-4 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-xl"
            >
              Concluir e Enviar <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
