export type PerfilUsuario = 'ADM' | 'ANALISTA' | 'FISCAL' | 'CIDADAO';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: PerfilUsuario;
  whatsapp?: string;
  ativo: boolean;
}

export type StatusLicencaOp = 'ATIVA' | 'ALERTA' | 'EXPIRADA';

export interface EstadoLicenca {
  diasRestantes: number;
  chave: string;
  status: StatusLicencaOp;
  alertaExibir: boolean;
  bloqueado: boolean;
}

export type StatusProcesso = 'EM_ANALISE' | 'APROVADO' | 'INDEFERIDO' | 'NOTIFICADO';

export interface ProcessoLicenciamento {
  id: string;
  numeroProcesso: string;
  requerente: string;
  cnpjCpf: string;
  atividade: string;
  porte: 'Pequeno' | 'Médio' | 'Grande' | 'Excepcional';
  pmp: 'Baixo' | 'Médio' | 'Alto';
  status: StatusProcesso;
  dataSolicitacao: string;
  latitude?: number;
  longitude?: number;
}

export interface AutoInfracao {
  id: string;
  numeroAuto: string;
  infrator: string;
  localizacao: string;
  infracao: string;
  valorMulta: number;
  dataEmissao: string;
  status: 'Pendente' | 'Pago' | 'Recorrido';
}

export interface Denuncia {
  id: string;
  protocolo: string;
  tipoInfraction: string;
  descricao: string;
  bairro: string;
  dataRegistro: string;
  status: 'Recebida' | 'Em Vistoria' | 'Concluída';
}

export interface RegistroAuditoria {
  id: string;
  dataHora: string;
  usuario: string;
  perfil: PerfilUsuario;
  acao: string;
  modulo: string;
  ip: string;
}
