import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { createRateLimiter } from "@/lib/rate-limit";

// Zod's faster mode needs eval, which the site's CSP blocks.
z.config({ jitless: true });

/**
 * Contact form → Google Forms ("Contato": Nome, E-mail, Mensagem).
 *
 * The post runs on the server, so the site can read Google's answer and only
 * tell the visitor "message sent" when Google actually stored the response.
 */
const GFORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSfZJ0NaUMT8YyRa46UmQChp3iIYDT8jnaa9PPEfiQoVD7z2UQ/formResponse";
const GFORM_ENTRY = {
  nome: "entry.1324216922",
  email: "entry.1947794513",
  mensagem: "entry.1159789124",
} as const;

export const contactSchema = z.object({
  nome: z.string().trim().min(2, "min").max(100, "max"),
  empresa: z.string().trim().max(120, "max").optional().or(z.literal("")),
  email: z.string().trim().email("email").max(255, "max"),
  assunto: z.string().trim().min(3, "min").max(150, "max"),
  msg: z.string().trim().min(10, "min").max(2000, "max"),
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "rejected" | "unreachable" | "limited" };

// 5 messages per visitor address every 10 minutes.
const allowSubmission = createRateLimiter({ max: 5, windowMs: 10 * 60_000 });

export const submitContact = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }): Promise<ContactResult> => {
    // Honeypot filled in: pretend success, store nothing.
    if (data.website) return { ok: true };

    const ip = getRequestIP({ xForwardedFor: true });
    if (ip && !allowSubmission(ip)) {
      console.warn("contact: submission limit reached");
      return { ok: false, reason: "limited" };
    }

    const composedMessage = [
      `Assunto: ${data.assunto}`,
      data.empresa ? `Empresa: ${data.empresa}` : null,
      "",
      data.msg,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const body = new URLSearchParams();
    body.append(GFORM_ENTRY.nome, data.nome);
    body.append(GFORM_ENTRY.email, data.email);
    body.append(GFORM_ENTRY.mensagem, composedMessage);

    try {
      const res = await fetch(GFORM_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        signal: AbortSignal.timeout(10_000),
      });
      // Google answers 200 when the response is recorded; 4xx when the form
      // is closed, requires sign-in, or a field id is wrong.
      if (res.ok) return { ok: true };
      // Status only: the visitor's data must never reach the logs.
      console.error(`contact: Google Forms answered ${res.status}`);
      return { ok: false, reason: "rejected" };
    } catch {
      console.error("contact: Google Forms unreachable");
      return { ok: false, reason: "unreachable" };
    }
  });
