import React from 'react';
import { ArrowLeft, Download, CheckCircle, FileText } from 'lucide-react';
import { gerarCertificadoPDF } from '../services/pdfService';

interface Props {
  idProcesso: string;
  onVoltar: () => void;
}

export const DetalheProcesso: React.FC<Props> = ({ idProcesso, onVoltar }) => {
  const handleDownloadPDF = () => {
    const file = gerarCertificadoPDF(idProcesso, 'Loteamento Vale Verde');
    alert(`Certificado Digital gerado com sucesso: ${file}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onVoltar} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Voltar aos Processos
        </button>
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-sm"
        >
          <Download className="w-4 h-4" /> Emear Certificado PDF (QR Code)
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div className="border-b pb-4 flex justify-between items-start">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Processo Ambiental</span>
            <h1 className="text-2xl font-black text-slate-900">{idProcesso}</h1>
          </div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-lg text-xs">APROVADO</span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-400 block text-xs">Requerente</span>
            <span className="font-semibold text-slate-800">Loteamento Vale Verde LTDA</span>
          </div>
          <div>
            <span className="text-slate-400 block text-xs">CNPJ</span>
            <span className="font-semibold text-slate-800">12.345.678/0001-90</span>
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-600" /> Parecer Técnico do Analista
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Após análise das cartas topográficas e sobreposição WebGIS no PostGIS, foi constatado que o empreendimento cumpre integralmente os afastamentos de APP de curso d'água. Parecer DEFERIDO.
          </p>
        </div>
      </div>
    </div>
  );
};
