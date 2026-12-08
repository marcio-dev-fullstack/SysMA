import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*' } });
  }

  try {
    const payload = await req.json();
    const { telefone, mensagem, dias_restantes } = payload;
    console.log('[Edge Function Notificacoes] Disparo para ' + telefone + ' (' + dias_restantes + ' dias)');

    const targetUrl = Deno.env.get('NOTIF_SERVICE_URL');
    let apiResponse = { success: true, mode: 'simulation' };

    if (targetUrl) {
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: telefone, text: mensagem })
      });
      apiResponse = await res.json();
    }

    return new Response(
      JSON.stringify({ status: 'success', message: 'Notificacao processada', data: apiResponse }),
      { headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }, status: 200 }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ status: 'error', error: error.message }),
      { headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }, status: 400 }
    );
  }
});
