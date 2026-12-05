import { getServerSession } from "@/lib/auth/auth";
import { getAuthenticatedRedirectPath } from "@/lib/auth/redirect";
import { cookies } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import TwoFactorClient from "./components/two-factor-client";

export default async function TwoFactorPage() {
  const session = await getServerSession();

  // Check for pending 2FA challenge cookie on the server
  const cookieStore = await cookies();
  const has2faCookie = cookieStore.getAll().some((c) => /two_factor/.test(c.name));

  // If no 2FA pending challenge cookie exists, route based on session state
  if (!has2faCookie) {
    if (session?.user) {
      redirect(getAuthenticatedRedirectPath(session.user) as any);
    }
    redirect("/login", RedirectType.replace);
  }

  return <TwoFactorClient />;
}
