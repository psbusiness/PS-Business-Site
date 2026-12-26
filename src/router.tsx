import { createRouter, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { getGlobalStartContext } from "@tanstack/react-start";
import { homePath, langFromPath } from "@/i18n";
import { routeTree } from "./routeTree.gen";

const errorText = {
  pt: {
    title: "Algo deu errado",
    text: "Ocorreu um erro inesperado. Tente novamente.",
    retry: "Tentar de novo",
    home: "Voltar ao início",
  },
  es: {
    title: "Algo salió mal",
    text: "Ocurrió un error inesperado. Inténtelo de nuevo.",
    retry: "Intentar de nuevo",
    home: "Volver al inicio",
  },
  en: {
    title: "Something went wrong",
    text: "An unexpected error occurred. Please try again.",
    retry: "Try again",
    home: "Back to home",
  },
};

function DefaultErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const lang = langFromPath(router.state.location.pathname) ?? "pt";
  const copy = errorText[lang];
  const errorMessage = error instanceof Error ? error.message : "";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-destructive"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{copy.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{copy.text}</p>
        {import.meta.env.DEV && errorMessage && (
          <pre className="mt-4 max-h-40 overflow-auto rounded-md bg-muted p-3 text-left font-mono text-xs text-destructive">
            {errorMessage}
          </pre>
        )}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {copy.retry}
          </button>
          <a
            href={homePath(lang)}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {copy.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    // Marks the server's own inline scripts as allowed by the CSP (see src/start.ts).
    ssr: { nonce: getGlobalStartContext()?.nonce },
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent,
  });

  return router;
};
