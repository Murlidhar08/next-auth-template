import { UserStatus } from "@/lib/generated/prisma/enums";

export interface AuthRedirectUser {
  banned?: boolean | null;
  banReason?: string | null;
  status?: UserStatus | string | null;
}

/**
 * Resolves the post-authentication destination route based on user account status.
 * Shared across Server Components and Client Components to keep access-control routing consistent
 * and easy to extend with new user statuses or onboarding steps.
 */
export function getAuthenticatedRedirectPath(user?: AuthRedirectUser | null): string {
  if (!user) return "/login";

  if (user.banned || user.status === UserStatus.banned) {
    const reason = user.banReason ? `?reason=${encodeURIComponent(user.banReason)}` : "";
    return `/banned${reason}`;
  }

  if (user.status === UserStatus.pendingapproval) {
    return "/pending-approval";
  }

  if (user.status === UserStatus.suspended) {
    return "/suspended";
  }

  return "/dashboard";
}
