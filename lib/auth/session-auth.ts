import "server-only";
import { readSession, type CookieJar, type Session } from "@/lib/auth/session";
export function userFor(session: Session) { return { id: session.userId, email: session.email, app_metadata: { provider: session.method } } }
export function sessionAuth(jar: CookieJar) {
  let current: Promise<Session | null> | undefined;
  const session = async (): Promise<Session | null | "unavailable"> => { try { return await (current ??= readSession(jar)) } catch { return "unavailable" } };
  return {
    async getUser() {
      const found = await session();
      if (found === "unavailable") return { data: { user: null }, error: new Error("unavailable") };
      if (!found) return { data: { user: null }, error: null };
      return { data: { user: userFor(found) }, error: null };
    },
  };
}
