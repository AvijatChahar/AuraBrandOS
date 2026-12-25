import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export default {
  fetch: async (req: Request, env: unknown, ctx: unknown) => {
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    return withSupabase({ auth: ["publishable", "secret"] }, async (authedReq) => {
      try {
        const { email, brandName } = await authedReq.json();
        if (!email || typeof email !== "string") {
          return jsonResponse({ error: "A valid email address is required." }, 400);
        }

        const resendApiKey = Deno.env.get("RESEND_API_KEY");
        if (!resendApiKey) {
          return jsonResponse({
            sent: false,
            reason: "RESEND_API_KEY secret is not configured yet.",
          });
        }

        const fromEmail =
          Deno.env.get("RESEND_FROM_EMAIL") ?? "AuraBrandOS <onboarding@resend.dev>";
        const greeting = brandName ? `Hi ${brandName},` : "Hi there,";

        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            subject: "You're on the AuraBrandOS wishlist",
            html: `
              <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
                <p>${greeting}</p>
                <p>Thanks for connecting with <strong>AuraBrandOS</strong>. You're officially on our early-access wishlist.</p>
                <p>We'll reach out as soon as your workspace invite is ready.</p>
                <p>— The AuraBrandOS Team</p>
              </div>
            `,
          }),
        });

        const resendData = await resendRes.json();
        if (!resendRes.ok) {
          return jsonResponse(
            { sent: false, error: resendData?.message ?? "Failed to send email." },
            502
          );
        }

        return jsonResponse({ sent: true, id: resendData.id });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unexpected error";
        return jsonResponse({ error: message }, 500);
      }
    })(req, env, ctx);
  },
};
