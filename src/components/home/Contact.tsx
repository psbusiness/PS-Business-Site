import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { z } from "zod";
import { contactSchema, submitContact } from "@/lib/contact";
import { useT } from "@/i18n";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

type FieldName = keyof z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<FieldName, string>>;

const CONTACT_EMAIL = "contato@psbusiness.com.br";

// What the visitor typed, kept only in this tab's memory: changing the language opens
// another page (/es, /en) and would otherwise empty the form.
let draft: Record<string, string> = {};

const formValues = (form: HTMLFormElement) =>
  Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

export function Contact() {
  const { t } = useT();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const goToError = useRef(false);
  // Until React takes over, the browser itself would submit the form: the message would be
  // lost and, without method="post", the visitor's data would end up in the page address.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  useEffect(() => {
    for (const [name, value] of Object.entries(draft)) {
      const field = formRef.current?.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
        field.value = value;
    }
  }, []);

  // Takes the visitor to the first wrong field. It runs after the messages are on the page:
  // Safari cancels a smooth scroll when the page changes in the middle of it.
  useEffect(() => {
    const first = Array.from(formRef.current?.elements ?? []).find(
      (el) => errors[(el as HTMLInputElement).name as FieldName],
    ) as HTMLElement | undefined;
    if (!goToError.current || !first) return;
    goToError.current = false;
    first?.focus({ preventScroll: true });
    first?.scrollIntoView({ block: "center" });
  }, [errors]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || sent) return;
    setSubmitting(true);
    setSubmitError(null);
    const form = e.currentTarget;
    const result = contactSchema.safeParse(formValues(form));
    if (!result.success) {
      const next: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (!next[key]) next[key] = issue.message;
      }
      goToError.current = true;
      setErrors(next);
      setSubmitting(false);
      return;
    }
    if (result.data.website) {
      setSent(true);
      setSubmitting(false);
      return;
    }
    setErrors({});

    // AbortSignal.timeout() does not exist on older iPhones.
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 15_000);
    try {
      // The server gives up on Google after 10 s; without a limit here, a stalled connection
      // would leave the visitor at "sending" forever.
      const res = await submitContact({ data: result.data, signal: abort.signal });
      // A page from someone else (hotel Wi-Fi login) arrives as a raw Response, whose `ok` is
      // also true: only our own answer counts.
      if (res instanceof Response) throw new Error("unexpected answer");
      if (!res.ok) {
        setSubmitError(t(res.reason === "limited" ? "contact.err.limit" : "contact.err.send"));
        return;
      }
      try {
        window.gtag?.("event", "generate_lead", {
          event_category: "contact",
          event_label: "contact_form",
        });
      } catch {
        // ignore
      }
      draft = {};
      setSent(true);
    } catch {
      setSubmitError(t("contact.err.send"));
    } finally {
      clearTimeout(timer);
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contato"
      className="bg-cream text-foreground py-28 lg:py-36 -scroll-mt-4"
      aria-labelledby="contato-heading"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal margin="-80px" className="max-w-3xl">
          <SectionTag className="mb-8" lineClassName="bg-gold/50" textClassName="text-gold-soft">
            {t("tag.contact")}
          </SectionTag>
          <h2
            id="contato-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-balance"
          >
            {t("contact.titleA")}{" "}
            <span className="italic text-gold-soft">{t("contact.titleB")}</span>.
          </h2>
          <p className="mt-8 max-w-xl text-lg text-foreground/75 leading-relaxed">
            {t("contact.lead")}
          </p>
        </Reveal>

        <div className="mt-16 max-w-2xl">
          <form
            ref={formRef}
            method="post"
            onSubmit={onSubmit}
            onChange={(e) => {
              draft = formValues(e.currentTarget);
              const { name } = e.target as unknown as HTMLInputElement;
              if (errors[name as FieldName]) setErrors({ ...errors, [name]: undefined });
            }}
            noValidate
            className="space-y-6"
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field
                label={t("contact.f.name")}
                id="nome"
                required
                maxLength={100}
                autoComplete="name"
                error={errors.nome}
                onDark
              />
              <Field
                label={t("contact.f.company")}
                id="empresa"
                maxLength={120}
                autoComplete="organization"
                error={errors.empresa}
                onDark
              />
            </div>
            <Field
              label={t("contact.f.email")}
              id="email"
              type="email"
              required
              maxLength={255}
              autoComplete="email"
              error={errors.email}
              onDark
            />
            <Field
              label={t("contact.f.subject")}
              id="assunto"
              required
              maxLength={150}
              error={errors.assunto}
              onDark
            />
            <div>
              <label
                htmlFor="msg"
                className="block text-xs uppercase tracking-[0.3em] text-foreground/70 mb-3"
              >
                {t("contact.f.msg")} <span className="text-gold-soft">*</span>
              </label>
              <textarea
                id="msg"
                name="msg"
                rows={5}
                required
                maxLength={2000}
                aria-invalid={!!errors.msg}
                aria-describedby={errors.msg ? "msg-error" : undefined}
                className="w-full bg-transparent border-b border-white/20 focus:border-gold-soft outline-none py-3 text-base resize-none transition-colors duration-300 placeholder:text-foreground/50"
              />
              {errors.msg && (
                <p id="msg-error" className="mt-2 text-xs text-destructive">
                  {t("contact.err.msg")}
                </p>
              )}
            </div>
            <p className="text-xs text-foreground/60 leading-relaxed">
              {t("contact.privacy.a")}{" "}
              <Link
                to="/privacidade"
                className="underline underline-offset-4 hover:text-foreground"
              >
                {t("contact.privacy.link")}
              </Link>
              .
            </p>
            <button
              type="submit"
              disabled={!ready || sent || submitting}
              aria-busy={submitting}
              className="inline-flex items-center gap-3 bg-gold-gradient text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.2em] hover:shadow-gold transition-all duration-500 disabled:opacity-50"
            >
              {sent
                ? t("contact.f.sent")
                : submitting
                  ? t("contact.f.sending")
                  : `${t("contact.f.send")} →`}
            </button>
            <div aria-live="polite" className="min-h-[1.25rem] space-y-3">
              {submitError && (
                <p role="alert" className="text-xs text-destructive">
                  {submitError}
                </p>
              )}
              {sent && (
                <p className="text-sm text-foreground/70">
                  {t("contact.sent.note")}{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-gold-soft underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      formRef.current?.reset();
                    }}
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {t("contact.f.again")}
                  </button>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  type = "text",
  required,
  maxLength,
  autoComplete = "off",
  error,
  onDark,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  /** Same limit as contactSchema: what fits in the field is accepted. */
  maxLength: number;
  autoComplete?: string;
  error?: string;
  onDark?: boolean;
}) {
  const { t } = useT();
  const errKey = error ? `contact.err.${id}` : "";
  return (
    <div>
      <label
        htmlFor={id}
        className={`block text-xs uppercase tracking-[0.3em] mb-3 ${onDark ? "text-foreground/70" : "text-muted-foreground"}`}
      >
        {label} {required && <span className="text-gold-soft">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full bg-transparent border-b ${onDark ? "border-white/20" : "border-border"} focus:border-gold-soft outline-none py-3 text-base transition-colors duration-300`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-destructive">
          {t(errKey) || t("contact.err.generic")}
        </p>
      )}
    </div>
  );
}
