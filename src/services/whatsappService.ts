export function dispararNotificacaoWhatsApp(dias: number, telefones: string[]) {
  if (dias > 5) return;
  
  const mensagem = dias === 0
    ? `[SisMA ALERTA DE SEGURANÇA] A licença de uso do sistema EXPIROU hoje (0 dias). O acesso de Analistas e Fiscais foi suspenso. Contate o Administrador para renovação.`
    : `[SisMA ALERTA DE LICENÇA] Restam apenas ${dias} dia(s) para o vencimento da chave de uso do SisMA. Providencie a renovação.`;

  console.log(`[WhatsApp API Disparador] Enviando para ${telefones.length} destinatários: "${mensagem}"`);
}
