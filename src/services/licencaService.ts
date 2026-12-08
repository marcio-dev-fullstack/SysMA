import { EstadoLicenca } from '../types';

let currentDias = 90;
const KEY_LICENCE = 'SISMA-LICENCE-2026-KEY';

export function getEstadoLicenca(): EstadoLicenca {
  const bloqueado = currentDias <= 0;
  const alertaExibir = currentDias <= 5;

  let status: EstadoLicenca['status'] = 'ATIVA';
  if (currentDias <= 0) {
    status = 'EXPIRADA';
  } else if (currentDias <= 5) {
    status = 'ALERTA';
  }

  return {
    diasRestantes: currentDias,
    chave: KEY_LICENCE,
    status,
    alertaExibir,
    bloqueado,
  };
}

export function simularDiasLicenca(dias: number): EstadoLicenca {
  currentDias = dias;
  return getEstadoLicenca();
}

export function renovarLicenca(): EstadoLicenca {
  currentDias += 90;
  return getEstadoLicenca();
}

export function podeAcessarPerfil(perfil: string, estado: EstadoLicenca): boolean {
  if (perfil === 'ADM') return true;
  if (perfil === 'CIDADAO') return true;
  return !estado.bloqueado;
}
