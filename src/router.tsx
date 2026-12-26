import { createRouter } from "@tanstack/react-router";
import { getGlobalStartContext } from "@tanstack/react-start";
import { ErrorScreen } from "@/components/ErrorScreen";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    // Marks the server's own inline scripts as allowed by the CSP (see src/start.ts).
    ssr: { nonce: getGlobalStartContext()?.nonce },
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ErrorScreen,
  });

  return router;
};
