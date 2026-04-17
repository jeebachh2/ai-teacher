import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Loader2, LogIn, LogOut, Menu } from "lucide-react";
import { UserRole } from "../backend.d";
import type { UserProfile } from "../types";

interface HeaderProps {
  onMenuClick: () => void;
  profile: UserProfile | null | undefined;
}

function getRoleBadgeVariant(profile: UserProfile) {
  if (profile.role === UserRole.admin) return "destructive";
  if (profile.role === UserRole.instructor) return "secondary";
  return "outline";
}

function getRoleLabel(profile: UserProfile): string {
  if (profile.role === UserRole.admin) return "Admin";
  if (profile.role === UserRole.instructor) return "Instructor";
  return "Student";
}

export function Header({ onMenuClick, profile }: HeaderProps) {
  const { isAuthenticated, isInitializing, isLoggingIn, login, logout } =
    useAuth();

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 h-14 bg-card border-b border-border shadow-sm"
      data-ocid="header.panel"
    >
      {/* Left: hamburger + page context */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-md hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Open sidebar menu"
          data-ocid="header.menu_button"
        >
          <Menu className="h-5 w-5 text-muted-foreground" />
        </button>

        <div className="flex items-center gap-2">
          <span className="font-display text-base font-semibold text-foreground hidden md:block">
            LearnAI
          </span>
          {profile && (
            <Badge
              variant={getRoleBadgeVariant(profile)}
              className="hidden md:inline-flex text-xs"
            >
              {getRoleLabel(profile)}
            </Badge>
          )}
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {isAuthenticated && profile && (
          <>
            {/* AI query counter */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="text-xs font-medium text-secondary">
                AI: {Number(profile.aiQueriesThisWeek)} used
              </span>
            </div>

            <button
              type="button"
              className="p-2 rounded-md hover:bg-muted transition-colors relative"
              aria-label="Notifications"
              data-ocid="header.notifications_button"
            >
              <Bell className="h-4 w-4 text-muted-foreground" />
            </button>
          </>
        )}

        {/* Auth button */}
        {isAuthenticated ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="gap-2 text-muted-foreground hover:text-foreground"
            data-ocid="header.logout_button"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={login}
            disabled={isInitializing || isLoggingIn}
            className="gap-2"
            data-ocid="header.login_button"
          >
            {isInitializing || isLoggingIn ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogIn className="h-4 w-4" />
            )}
            <span>{isInitializing ? "Loading…" : "Sign in"}</span>
          </Button>
        )}
      </div>
    </header>
  );
}
