import { NextResponse, type NextRequest } from "next/server";
import { sessionAuth } from "@/lib/auth/session-auth";
export async function updateSession(request: NextRequest) {
  const response = NextResponse.next({ request });
  const auth = sessionAuth({ get: (name) => request.cookies.get(name), set: (name, value, options) => { response.cookies.set(name, value, options) } });
  const { data: { user } } = await auth.getUser();
  if (!user && !request.nextUrl.pathname.startsWith("/login") && request.nextUrl.pathname !== "/") {
    const url = request.nextUrl.clone(); url.pathname = "/login"; return NextResponse.redirect(url);
  }
  return response;
}
