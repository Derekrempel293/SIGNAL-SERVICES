import { getAuthHandlers } from "@/lib/auth/server";

type AuthHandlers = ReturnType<typeof getAuthHandlers>;
type AuthHandlerArgs = Parameters<AuthHandlers["GET"]>;

export const GET = (...args: AuthHandlerArgs) => getAuthHandlers().GET(...args);
export const POST = (...args: Parameters<AuthHandlers["POST"]>) =>
  getAuthHandlers().POST(...args);
export const PUT = (...args: Parameters<AuthHandlers["PUT"]>) =>
  getAuthHandlers().PUT(...args);
export const PATCH = (...args: Parameters<AuthHandlers["PATCH"]>) =>
  getAuthHandlers().PATCH(...args);
export const DELETE = (...args: Parameters<AuthHandlers["DELETE"]>) =>
  getAuthHandlers().DELETE(...args);
