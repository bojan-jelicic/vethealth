import { contactSchema, createMail, SMTP } from "./delivery.ts";

function assert(condition: boolean) { if (!condition) throw new Error("Assertion failed"); }
const contact = { name: "Test provjera", email: "test@example.com", subject: "Test kontakt forme", message: "Prvi pasus poruke.\n\nDrugi pasus poruke." };

Deno.test("SMTP koristi server sa slike i SSL port 465", () => {
  assert(SMTP.host === "mail.vethealth.ba" && SMTP.port === 465 && SMTP.secure === true);
});
Deno.test("Upit ide samo na veterinar@vethealth.ba, nikad na adresu posjetioca", () => {
  const mail = createMail(contact, "test-id");
  assert(mail.to === "veterinar@vethealth.ba" && mail.from.address === "veterinar@vethealth.ba");
});
Deno.test("Odgovori upućuju na adresu posjetioca", () => {
  assert(createMail(contact, "test-id").replyTo.address === "test@example.com");
});
Deno.test("Poruka ima najviše 500 karaktera", () => {
  assert(contactSchema.safeParse({ ...contact, message: "a".repeat(500) }).success);
  assert(!contactSchema.safeParse({ ...contact, message: "a".repeat(501) }).success);
});
Deno.test("SMTP zaglavlja ne prihvataju dodatne redove", () => {
  assert(!contactSchema.safeParse({ ...contact, subject: "Test\r\nBcc: other@example.com" }).success);
});
Deno.test("Popunjeno skriveno polje odbija upit", () => {
  assert(!contactSchema.safeParse({ ...contact, website: "spam.example" }).success);
});