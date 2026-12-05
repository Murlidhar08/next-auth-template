import { redirect } from "next/navigation";

// Lib
import { getServerSession } from "@/lib/auth/auth";
import { getAuthenticatedRedirectPath } from "@/lib/auth/redirect";
import { envServer } from "@/lib/env.server";

// Components
import LoginForm from "./components/login-form";

interface LoginPageProps {
  searchParams: Promise<{
    add_account?: string;
    error?: string;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const isAddAccount = params.add_account === "1";

  // Redirect authenticated users on the server before rendering the login UI (prevents login screen flicker)
  if (!isAddAccount) {
    const session = await getServerSession();
    if (session?.user) {
      redirect(getAuthenticatedRedirectPath(session.user) as any);
    }
  }

  const providers = {
    google: !!(envServer.GOOGLE_CLIENT_ID && envServer.GOOGLE_CLIENT_SECRET),
    discord: !!(envServer.DISCORD_CLIENT_ID && envServer.DISCORD_CLIENT_SECRET),
    facebook: !!(envServer.FACEBOOK_CLIENT_ID && envServer.FACEBOOK_CLIENT_SECRET),
  };

  return (
    <LoginForm
      providers={providers}
      isAddAccount={isAddAccount}
      initialErrorCode={params.error}
    />
  );
}
