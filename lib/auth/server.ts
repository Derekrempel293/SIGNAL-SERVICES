import { createNeonAuth } from "@neon/auth/next/server";

type NeonAuth = ReturnType<typeof createNeonAuth>;
type AuthMiddleware = ReturnType<NeonAuth["middleware"]>;
type AuthMiddlewareOptions = Parameters<NeonAuth["middleware"]>[0];

/**
 * Resolve Neon Auth only when a request is handled. This keeps runtime
 * secrets out of the build environment while exposing the same small
 * server-side interface used by pages and the Next.js proxy.
 */
function createAuth(): NeonAuth {
  const baseUrl = process.env.NEON_AUTH_BASE_URL;
  const secret = process.env.NEON_AUTH_COOKIE_SECRET;

  if (!baseUrl || !secret) {
    throw new Error(
      "Neon Auth is not configured. Set NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET in the Worker runtime secrets.",
    );
  }

  return createNeonAuth({
    baseUrl,
    cookies: { secret },
  });
}

export const auth = {
  getSession: () => createAuth().getSession(),
  middleware: (options: AuthMiddlewareOptions): AuthMiddleware => {
    const middleware = (...args: Parameters<AuthMiddleware>) =>
      createAuth().middleware(options)(...args);
    return middleware as AuthMiddleware;
  },
};

/**
 * Create Neon Auth handlers on demand rather than at module load.
 * Route modules can safely be evaluated during a build without runtime
 * credentials; credentials are required only when a request reaches a handler.
 */
export function getAuthHandlers() {
  return createAuth().handler();
}
