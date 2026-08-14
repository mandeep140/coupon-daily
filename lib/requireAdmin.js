import { verifySessionToken, SESSION_COOKIE } from "./adminAuth";

/**
 * Checks the incoming request's session cookie. Returns the decoded
 * session payload if valid, or null if the request is unauthenticated.
 * Use in Route Handlers: `const session = requireAdmin(request); if (!session) return 401`.
 */
export function requireAdmin(request) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}
