# Architecture

- Extend the existing language context and dictionaries for translations; keep Portuguese as the default and preserve the selected language across navigation and reloads.
- Keep English legal content in the browser-safe i18n module using the existing LegalLayout; this preserves the same legal routes and presentation without duplicating layout logic.
- Each home section is one file in `src/components/home/`; `HomePage.tsx` only assembles them. Reuse `Reveal` and `SectionTag` instead of repeating their markup.
- Texts live in `src/i18n/pt.ts`, `es.ts` and `en.ts` with exactly the same keys (a test checks it).
- External scripts, fonts or connections only work if their origin is in the CSP, in `src/lib/security-headers.ts`.
