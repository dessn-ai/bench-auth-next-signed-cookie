import { redirect } from "next/navigation";
import { createClient } from "@/lib/db/server";
export default async function Projects() {
  const db = await createClient(); const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  return <main><h1>Projects</h1><p>{user.email}'s projects</p><ul><li>Atlas</li><li>Beacon</li></ul></main>;
}
