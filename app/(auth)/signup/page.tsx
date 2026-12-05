import { getServerSession } from "@/lib/auth/auth";
import { getAuthenticatedRedirectPath } from "@/lib/auth/redirect";
import { redirect } from "next/navigation";
import { SignupForm } from "./components/signup-form";

export default async function SignupPage() {
  // Redirect already authenticated users on the server to prevent form flicker
  const session = await getServerSession();
  if (session?.user) {
    redirect(getAuthenticatedRedirectPath(session.user) as any);
  }

  return <SignupForm />;
}
