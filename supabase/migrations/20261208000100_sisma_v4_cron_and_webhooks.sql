CREATE OR REPLACE FUNCTION public.disparar_webhook_whatsapp_diario()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_dias integer;
  v_rec record;
BEGIN
  -- TODO: confirme como v_dias é obtido/calculado antes desta linha
  -- Exemplo: SELECT COALESCE(MIN(dias_restantes), 0) INTO v_dias FROM public.licenca_sistema;

  IF v_dias <= 5 THEN
    FOR v_rec IN
      SELECT nome, whatsapp, perfil
      FROM public.usuarios
      WHERE ativo = true
        AND whatsapp IS NOT NULL
        AND perfil IN ('ADMIN') -- TODO: confirme os restantes perfis permitidos
    LOOP
      -- TODO: insira aqui a lógica de envio/webhook para v_rec (ex.: net.http_post(...))
      NULL;
    END LOOP;
  END IF;

  UPDATE public.licenca_sistema
  SET
    dias_restantes = GREATEST(0, dias_restantes - 1),
    status = CASE
      WHEN dias_restantes - 1 <= 0 THEN 'EXPIRADA'
      WHEN dias_restantes - 1 <= 5 THEN 'ALERTA'
      ELSE 'ATIVA'
    END,
    updated_at = NOW();
END;
$$;

-- Garante que a extensão pg_cron está ativa (se já estiver instalada, não altera)
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Agenda a execução diária às 08:00 (ajuste o fuso horário do servidor/Supabase se necessário)
SELECT cron.schedule(
  'sisma-daily-alert',
  '0 8 * * *',
  $$SELECT public.disparar_webhook_whatsapp_diario();$$
);