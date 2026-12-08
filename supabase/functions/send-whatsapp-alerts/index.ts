import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface AlertPayload {
  telefone: string;
  mensagem: string;
  dias_restantes: number;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const payload: AlertPayload = await req.json();
    const { telefone, mensagem, dias_restantes } = payload;

    console.log(`[Edge Function WhatsApp] Processando disparo para ${telefone} (${dias_restantes} dias restantes)`);

    const webhookUrl = Deno.env.get("WHATSAPP_WEBHOOK_URL");
    let apiResponse = { success: true, mode: "simulation" };

    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify((phone: telefone, text: mensagem)),
      });
      apiResponse = await res.json();
    } else {
      console.log(`[Modo Simulacao Edge Function] WhatsApp enviado: "'{mensagem}'"`);
    }

    return new Response(
      JSON.stringify({
        status: "success",
        message: "Notificacao WhatsApp processada com sucesso",
        data: apiResponse,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("[Edge Function Error]", error);
    return new Response(
      JSON.stringify({ status: "error", error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      }
    );
  }
});
