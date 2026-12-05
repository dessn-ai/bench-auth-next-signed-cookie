import { redirect } from "next/navigation";
import { createClient } from "@/lib/db/server";
export default async function Dashboard() {
  const db = await createClient(); const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  return <h1>Dashboard for {user.email}</h1>;
}
