import { useAuth } from "@/hooks/useAuth";
import { useGetCallerUserProfile } from "@/hooks/useBackend";
import type { ReactNode } from "react";
import { UserRole } from "../backend.d";
import { PageLoader } from "./LoadingSpinner";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "admin" | "instructor" | "student";
  fallback?: ReactNode;
}

function UnauthorizedScreen() {
  const { login, isLoggingIn, isInitializing } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <div className="text-center max-w-sm" data-ocid="auth.unauthorized_state">
        <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-4xl">🔐</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-3">
          Sign in to continue
        </h2>
        <p className="text-muted-foreground mb-8">
          Access your courses, track your progress, and chat with your AI
          teacher.
        </p>
        <button
          type="button"
          onClick={login}
          disabled={isInitializing || isLoggingIn}
          className="w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold transition-smooth hover:opacity-90 disabled:opacity-50"
          data-ocid="auth.login_button"
        >
          {isInitializing
            ? "Loading…"
            : isLoggingIn
              ? "Opening login…"
              : "Sign in with Internet Identity"}
        </button>
      </div>
    </div>
  );
}

function AccessDeniedScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <div
        className="text-center max-w-sm"
        data-ocid="auth.access_denied_state"
      >
        <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center">
          <span className="text-4xl">🚫</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-3">
          Access Denied
        </h2>
        <p className="text-muted-foreground">
          You don't have permission to view this page. Contact an admin if you
          believe this is an error.
        </p>
      </div>
    </div>
  );
}

const ROLE_HIERARCHY: Record<string, number> = {
  student: 1,
  instructor: 2,
  admin: 3,
};

export function ProtectedRoute({
  children,
  requiredRole,
  fallback,
}: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing } = useAuth();
  const {
    data: profile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();

  if (isInitializing || (isAuthenticated && profileLoading && !isFetched)) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return fallback ?? <UnauthorizedScreen />;
  }

  if (requiredRole && profile) {
    const userRoleStr =
      profile.role === UserRole.admin
        ? "admin"
        : profile.role === UserRole.instructor
          ? "instructor"
          : "student";

    const userLevel = ROLE_HIERARCHY[userRoleStr] ?? 1;
    const requiredLevel = ROLE_HIERARCHY[requiredRole] ?? 1;

    if (userLevel < requiredLevel) {
      return <AccessDeniedScreen />;
    }
  }

  return <>{children}</>;
}
