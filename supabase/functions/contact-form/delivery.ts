import { z } from "npm:zod@3.25.76";

// Configuration is fixed on the server: visitors cannot select a recipient.
export const SMTP = {
  host: "mail.vethealth.ba",
  port: 465,
  secure: true,
  address: "veterinar@vethealth.ba",
} as const;

const singleLine = (min: number, max: number) => z.string().trim().min(min).max(max).refine(value => !/[\r\n]/.test(value));
export const contactSchema = z.object({
  name: singleLine(2, 100),
  email: z.string().trim().email().max(255).refine(value => !/[\r\n]/.test(value)),
  phone: z.string().trim().max(20).regex(/^[0-9+\-\s()]*$/).optional(),
  subject: singleLine(5, 100),
  message: z.string().trim().min(10).max(500),
  website: z.string().max(0).optional(),
});

export type Contact = z.infer<typeof contactSchema>;

export function createMail(contact: Contact, id: string) {
  return {
    from: { name: "VetHealth — kontakt forma", address: SMTP.address },
    to: SMTP.address,
    replyTo: { name: contact.name, address: contact.email },
    subject: `Upit sa sajta: ${contact.subject}`,
    messageId: `<kontakt-${id}@vethealth.ba>`,
    // Plain text preserves paragraphs and cannot execute user-supplied HTML.
    text: [
      "NOVI UPIT SA SAJTA VETHEALTH",
      "",
      `Ime i prezime: ${contact.name}`,
      `Email: ${contact.email}`,
      `Telefon: ${contact.phone || "Nije naveden"}`,
      `Predmet: ${contact.subject}`,
      "",
      "Poruka:",
      contact.message,
      "",
      `Oznaka upita: ${id}`,
    ].join("\n"),
  };
}