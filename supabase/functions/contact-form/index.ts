import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import nodemailer from "npm:nodemailer@6.10.1";
import { contactSchema, createMail, SMTP } from "./delivery.ts";

const respond = (status: number, body: object) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, "Content-Type": "application/json" },
});

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond(405, { error: "Metoda nije dozvoljena." });

  try {
    const raw = await req.text();
    if (raw.length > 10_000) return respond(413, { error: "Upit je prevelik." });
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return respond(400, { error: "Neispravan format upita." }); }
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) return respond(400, { error: "Provjerite unesene podatke i dužinu poruke (10–500 karaktera)." });

    const password = Deno.env.get("SMTP_PASSWORD");
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!password || !url || !key) return respond(503, { error: "Slanje trenutno nije dostupno. Kontaktirajte nas telefonom ili emailom." });
    const db = createClient(url, key);
    const contact = parsed.data;
    const { data: submission, error: saveError } = await db.from("contact_submissions").insert({
      name: contact.name, email: contact.email, phone: contact.phone || null,
      subject: contact.subject, message: contact.message, status: "pending",
    }).select("id").single();
    if (saveError || !submission) return respond(500, { error: "Upit nije sačuvan. Pokušajte ponovo." });

    const transport = nodemailer.createTransport({
      host: SMTP.host, port: SMTP.port, secure: SMTP.secure,
      auth: { user: SMTP.address, pass: password },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
      pool: false, logger: false, debug: false,
    });
    try {
      const result = await transport.sendMail(createMail(contact, submission.id));
      if (!result.accepted?.includes(SMTP.address)) throw new Error("Recipient not accepted");
    } catch {
      // Do not log credentials, email content, or transport errors that may contain them.
      console.error("contact-form: SMTP slanje nije potvrđeno", { submissionId: submission.id });
      return respond(502, { error: "Upit je sačuvan, ali slanje emaila nije potvrđeno. Kontaktirajte nas telefonom ili emailom." });
    } finally {
      transport.close();
    }

    const { error: statusError } = await db.from("contact_submissions").update({ status: "sent" }).eq("id", submission.id);
    if (statusError) console.error("contact-form: status nije ažuriran", { submissionId: submission.id });
    console.log("contact-form: SMTP server prihvatio poruku", { submissionId: submission.id });
    return respond(200, { success: true, submissionId: submission.id });
  } catch {
    return respond(500, { error: "Došlo je do greške. Pokušajte ponovo ili nas kontaktirajte telefonom." });
  }
});