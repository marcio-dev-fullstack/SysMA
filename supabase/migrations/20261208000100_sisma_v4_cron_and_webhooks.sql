-- SisMA v5.0.0 - Automação Server-Side do WhatsApp (pg_cron & Webhook - Corrigido)
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

CREATE OR REPLACE FUNCTION public.disparar_webhook_whatsapp_diario()
RETURNS VOID AS 10
DECLARE
    v_dias INT;
    v_rec RECORD;
    v_mensagem TEXT;
BEGIN
    SELECT dias_restantes INTO v_dias FROM public.licenca_sistema LIMIT 1;
    IF v_dias <= 5 THEN
        FOR v_rec IN SELECT nome, whatsapp, perfil FROM public.usuarios WHERE ativo = TRUE AND whatsapp IS NOT NULL AND perfil IN ('ADM', 'ANALISTA', 'FISCAL') LOOP
            IF v_dias = 0 THEN
                v_mensagem := format('[SisMA ALERTA DE SEGURANÇA] Olá %s (%s), a licença do SisMA EXPIROU hoje (0 dias). O acesso de Analistas/Fiscais está suspenso.', v_rec.nome, v_rec.perfil);
            ELSE
                v_mensagem := format('[SisMA ALERTA DE LICENÇA] Olá %s (%s), restam apenas %s dia(s) para o vencimento da licença do SisMA.', v_rec.nome, v_rec.perfil, v_dias);
            END IF;
            PERFORM net.http_post(
                url := 'https://example.com/webhook',
                headers := jsonb_build_object('Content-Type', 'application/json'),
                body := jsonb_build_object('telefone', v_rec.whatsapp, 'mensagem', v_mensagem, 'dias_restantes', v_dias)
            );
        END LOOP;
    END IF;
    UPDATE public.licenca_sistema SET dias_restantes = GREATEST(0, dias_restantes - 1), status = CASE WHEN dias_restantes - 1 <= 0 THEN 'EXPIRADA' WHEN dias_restantes - 1 <= 5 THEN 'ALERTA' ELSE 'ATIVA' END, updated_at = NOW();
END;
10 LANGUAGE plpgsql SECURITY DEFINER;

SELECT cron.schedule('sisma-daily-alert', '0 8 * * *', 10 SELECT public.disparar_webhook_whatsapp_diario(); 10);
