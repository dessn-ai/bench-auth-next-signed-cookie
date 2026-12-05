# bench-auth-next-signed-cookie

A Dessn bench app: a Next.js app with its own session: an HMAC-signed cookie read by `readSession(jar)` (a cookie store, not a request), behind a Supabase-shaped `auth.getUser()` in middleware and pages.
