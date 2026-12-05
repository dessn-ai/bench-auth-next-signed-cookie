import { cookies } from "next/headers";
import { sessionAuth } from "@/lib/auth/session-auth";
export async function createClient() { const store = await cookies(); return { auth: sessionAuth({ get: (n) => store.get(n), set: () => {} }) } }
