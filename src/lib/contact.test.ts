import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";
import { createRateLimiter } from "./rate-limit";

const valid = {
  nome: "Maria Silva",
  empresa: "",
  email: "maria@exemplo.com",
  assunto: "Parceria",
  msg: "Gostaria de conversar sobre uma parceria.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts a complete message, with or without company", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, empresa: "Exemplo SA" }).success).toBe(true);
  });

  it.each([
    ["nome", "a"],
    ["nome", "   "],
    ["email", "maria@"],
    ["assunto", "oi"],
    ["msg", "curta"],
    ["msg", "x".repeat(2001)],
  ])("rejects invalid %s", (field, value) => {
    const result = contactSchema.safeParse({ ...valid, [field]: value });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path[0]).toBe(field);
  });
});

describe("createRateLimiter", () => {
  it("blocks after the limit and frees the visitor when the window ends", () => {
    const allow = createRateLimiter({ max: 2, windowMs: 1000 });
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 10)).toBe(true);
    expect(allow("a", 20)).toBe(false);
    expect(allow("b", 20)).toBe(true);
    expect(allow("a", 1011)).toBe(true);
  });
});
