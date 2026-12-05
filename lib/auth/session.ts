import "server-only";
export const SESSION_COOKIE = "app-session";
export interface Session { sessionId: string; userId: string; email: string; method: "password" | "otp" }
export interface CookieJar { get(name: string): { value: string } | undefined; set(name: string, value: string, options?: object): void }
let key: Promise<CryptoKey> | undefined;
function hmacKey(): Promise<CryptoKey> {
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!secret) throw new Error("AUTH_SESSION_SECRET is not set");
  key ??= crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  return key;
}
function fromBase64url(t: string) { return Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)) }
export async function verifyAccessToken(token: string): Promise<Session | null> {
  const parts = token.split("."); if (parts.length !== 3) return null;
  const [h, p, s] = parts;
  const valid = await crypto.subtle.verify("HMAC", await hmacKey(), fromBase64url(s), new TextEncoder().encode(`${h}.${p}`));
  if (!valid) return null;
  const claims = JSON.parse(new TextDecoder().decode(fromBase64url(p)));
  if (claims.exp <= Date.now() / 1000) return null;
  return { sessionId: claims.sid, userId: claims.sub, email: claims.email, method: claims.amr };
}
export async function readSession(jar: CookieJar): Promise<Session | null> {
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifyAccessToken(token);
}
