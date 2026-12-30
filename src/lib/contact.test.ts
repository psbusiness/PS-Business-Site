import { describe, expect, it } from "vitest";
import { contactSchema, plainLine, wasRecorded } from "./contact";
import { createRateLimiter, visitorKey } from "./rate-limit";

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

describe("wasRecorded", () => {
  const answer = (url: string, ok = true) => ({ ok, url });
  const form = "https://docs.google.com/forms/d/e/abc";

  it("trusts only the answer of the form itself", () => {
    expect(wasRecorded(answer(`${form}/formResponse`))).toBe(true);
    expect(wasRecorded(answer(`${form}/formResponse`, false))).toBe(false);
  });

  it("does not take a sign-in page or a closed form as sent", () => {
    expect(wasRecorded(answer("https://accounts.google.com/ServiceLogin"))).toBe(false);
    expect(wasRecorded(answer(`${form}/closedform`))).toBe(false);
  });
});

describe("plainLine", () => {
  it("does not let the visitor write a spreadsheet formula", () => {
    for (const text of ["=IMPORTXML(1)", "+1", "-1", "@SUM(1)", "\n=1"]) {
      expect(plainLine(text)).toMatch(/^'/);
    }
  });

  it("keeps the text in one line and leaves normal names alone", () => {
    expect(plainLine("Parceria\nEmpresa: outra\u202e")).toBe("Parceria Empresa: outra");
    expect(plainLine("José D'Ávila Ñandutí")).toBe("José D'Ávila Ñandutí");
  });
});

describe("visitorKey", () => {
  it("counts a whole IPv6 network as one visitor", () => {
    const key = visitorKey("2001:db8:1:2::1");
    expect(visitorKey("2001:db8:1:2:aaaa::9")).toBe(key);
    expect(visitorKey("2001:0db8:0001:0002:0:0:0:7")).toBe(key);
    expect(visitorKey("2001:db8:1:3::1")).not.toBe(key);
    expect(visitorKey("::1")).not.toBe(key);
  });

  it("keeps IPv4 addresses apart", () => {
    expect(visitorKey("203.0.113.9")).toBe("203.0.113.9");
    expect(visitorKey("::ffff:203.0.113.9")).toBe("203.0.113.9");
  });
});
